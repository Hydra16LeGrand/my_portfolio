"use client";

import { MessageSquareText, Send, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { ASSISTANT_LIMITS, type AssistantMessage } from "@/lib/assistant";

// Assistant du portfolio : un bouton fixe ouvre une fenêtre de questions sur le profil.
// Les réponses arrivent au fil de l'eau depuis /api/assistant (Claude Haiku 5.5).

const SUGGESTIONS = [
    "Quelle expérience sur Azure ?",
    "Quels projets d'IA générative ?",
    "Quelle expérience de direction d'équipe ?",
    "Comment entrer en contact ?",
];

// Erreurs passagères : un message sous la conversation, la saisie reste possible.
const ERRORS: Record<string, string> = {
    rate_limited: "Vous avez posé beaucoup de questions d'un coup. Réessayez dans quelques minutes.",
    busy: "L'assistant reçoit beaucoup de questions. Réessayez dans quelques minutes.",
    too_long: `Votre question dépasse ${ASSISTANT_LIMITS.question} caractères.`,
    network: "Connexion impossible. Vérifiez votre réseau, puis réessayez.",
    default: "Une erreur est survenue. Réessayez dans un instant.",
};

// Erreurs qui signifient que l'API ne passe pas : la fenêtre annonce que l'assistant
// n'est pas disponible et désactive la saisie.
const UNAVAILABLE_ERRORS = new Set(["not_configured", "unavailable"]);

class AssistantError extends Error {
    constructor(readonly kind: string) {
        super(kind);
    }
}

// Liens et adresses e-mail cliquables dans les réponses (texte simple, sans HTML).
const LINK_PATTERN = /(https?:\/\/[^\s<>()"]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function withLinks(text: string): ReactNode[] {
    return text.split(LINK_PATTERN).map((part, index) => {
        if (index % 2 === 0) return part;
        const [, target = part, trailing = ""] = part.match(/^(.*?)([.,;:!?»]*)$/) ?? [];
        const isEmail = !target.startsWith("http");
        return (
            <span key={index}>
                <a
                    href={isEmail ? `mailto:${target}` : target}
                    {...(isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="link [overflow-wrap:anywhere]"
                >
                    {target}
                </a>
                {trailing}
            </span>
        );
    });
}

export default function Assistant() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<AssistantMessage[]>([]);
    const [input, setInput] = useState("");
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // Faux au départ : la fenêtre reste utilisable pendant la vérification.
    const [unavailable, setUnavailable] = useState(false);

    const launcherRef = useRef<HTMLButtonElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const noticeLinkRef = useRef<HTMLAnchorElement>(null);
    const abortRef = useRef<AbortController | null>(null);
    const wasOpen = useRef(false);
    const restoreFocus = useRef(true);

    const titleId = useId();
    const descriptionId = useId();
    const inputId = useId();

    // À l'ouverture, le curseur va dans le champ, ou sur le lien de contact si l'assistant
    // est indisponible (le champ est alors désactivé) ; à la fermeture, il revient sur le bouton.
    useEffect(() => {
        if (open) {
            (unavailable ? noticeLinkRef.current : inputRef.current)?.focus();
        } else if (wasOpen.current && restoreFocus.current) {
            launcherRef.current?.focus();
        }
        wasOpen.current = open;
    }, [open, unavailable]);

    // À chaque ouverture, la fenêtre demande au serveur si l'API passe.
    useEffect(() => {
        if (!open) return;
        const controller = new AbortController();
        fetch("/api/assistant", { cache: "no-store", signal: controller.signal })
            .then((response) => (response.ok ? response.json() : { available: false }))
            .then((data: { available?: unknown }) => setUnavailable(data.available !== true))
            .catch(() => {
                if (!controller.signal.aborted) setUnavailable(true);
            });
        return () => controller.abort();
    }, [open]);

    // La conversation défile jusqu'au dernier message.
    useEffect(() => {
        const list = listRef.current;
        if (list) list.scrollTop = list.scrollHeight;
    }, [messages, error, open, unavailable]);

    // Le champ grandit avec le texte (jusqu'à 8 rem) et reprend sa taille une fois vidé.
    useEffect(() => {
        const field = inputRef.current;
        if (!field) return;
        field.style.height = "auto";
        field.style.height = `${Math.min(field.scrollHeight, 128)}px`;
    }, [input, open]);

    useEffect(() => () => abortRef.current?.abort(), []);

    function close(returnFocus = true) {
        restoreFocus.current = returnFocus;
        setOpen(false);
    }

    async function ask(question: string) {
        const text = question.trim();
        if (!text || pending || unavailable) return;
        if (text.length > ASSISTANT_LIMITS.question) {
            setError(ERRORS.too_long);
            return;
        }

        const before = messages;
        const history: AssistantMessage[] = [...before, { role: "user", content: text }];
        setError(null);
        setInput("");
        setMessages([...history, { role: "assistant", content: "" }]);
        setPending(true);

        const controller = new AbortController();
        abortRef.current = controller;
        try {
            // Seuls les derniers échanges partent, réponses tronquées à la limite acceptée.
            const recent = history.slice(-ASSISTANT_LIMITS.messages).map((message) => ({
                role: message.role,
                content: message.role === "assistant" ? message.content.slice(0, ASSISTANT_LIMITS.answer) : message.content,
            }));
            const response = await fetch("/api/assistant", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: recent }),
                signal: controller.signal,
            });
            if (!response.ok || !response.body) {
                const data = (await response.json().catch(() => ({}))) as { error?: unknown };
                throw new AssistantError(typeof data.error === "string" ? data.error : "default");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let answer = "";
            for (;;) {
                const { value, done } = await reader.read();
                if (done) break;
                answer += decoder.decode(value, { stream: true });
                setMessages([...history, { role: "assistant", content: answer }]);
            }
            answer = (answer + decoder.decode()).trim();
            if (!answer) throw new AssistantError("default");
            setMessages([...history, { role: "assistant", content: answer }]);
        } catch (caught) {
            if (controller.signal.aborted) return;
            // La question revient dans le champ pour pouvoir la renvoyer.
            setMessages(before);
            setInput(text);
            const kind = caught instanceof AssistantError ? caught.kind : "network";
            if (UNAVAILABLE_ERRORS.has(kind)) {
                setUnavailable(true);
            } else {
                setError(ERRORS[kind] ?? ERRORS.default);
            }
        } finally {
            if (abortRef.current === controller) abortRef.current = null;
            setPending(false);
        }
    }

    function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void ask(input);
    }

    // Entrée envoie, Maj + Entrée passe à la ligne.
    function onInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            void ask(input);
        }
    }

    if (!open) {
        return (
            <button
                ref={launcherRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                className="btn btn-primary fixed right-4 bottom-4 z-40 rounded-full shadow-[4px_4px_0_var(--terra)] sm:right-6 sm:bottom-6"
            >
                <MessageSquareText aria-hidden="true" className="size-[18px]" />
                <span className="sm:hidden">Une question ?</span>
                <span className="hidden sm:inline">Une question sur mon profil ?</span>
            </button>
        );
    }

    return (
        <div
            role="dialog"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            data-lenis-prevent
            onKeyDown={(event) => {
                if (event.key === "Escape") close();
            }}
            className="fixed inset-x-3 top-20 bottom-3 z-40 flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[6px_6px_0_var(--terra)] sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-6 sm:h-[34rem] sm:max-h-[calc(100dvh-8rem)] sm:w-[25rem]"
        >
            <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
                <div>
                    <h2 id={titleId} className="font-display text-xl font-semibold">
                        Questions sur mon profil
                    </h2>
                    <p id={descriptionId} className="mt-0.5 text-sm text-ink-soft">
                        Un assistant IA répond à partir du contenu de ce site.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => close()}
                    aria-label="Fermer l'assistant"
                    className="-mr-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-sand hover:text-ink"
                >
                    <X aria-hidden="true" className="size-5" />
                </button>
            </div>

            <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                {messages.length === 0 && !unavailable ? (
                    <div className="mb-4">
                        <p className="text-ink-soft">
                            Posez votre question sur le parcours, les projets ou les compétences d&apos;Amara. Par
                            exemple :
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {SUGGESTIONS.map((suggestion) => (
                                <li key={suggestion}>
                                    <button
                                        type="button"
                                        onClick={() => void ask(suggestion)}
                                        className="rounded-full border border-line bg-paper px-3 py-1.5 text-left text-sm transition-colors hover:border-ink"
                                    >
                                        {suggestion}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}

                <ol aria-live="polite" aria-busy={pending} className="space-y-4">
                    {messages.map((message, index) =>
                        message.role === "user" ? (
                            <li key={index} className="ml-8 rounded-xl rounded-br-sm bg-sand px-4 py-2.5">
                                <span className="sr-only">Vous : </span>
                                <span className="whitespace-pre-line">{message.content}</span>
                            </li>
                        ) : (
                            <li key={index} className="mr-2">
                                <span className="eyebrow mb-1 block text-[0.7rem] text-lagoon">Assistant</span>
                                {message.content ? (
                                    <p className="whitespace-pre-line">{withLinks(message.content)}</p>
                                ) : (
                                    <p className="text-ink-soft motion-safe:animate-pulse">L&apos;assistant écrit…</p>
                                )}
                            </li>
                        ),
                    )}
                </ol>

                {error ? (
                    <p role="alert" className="mt-4 rounded-lg border border-terra/40 bg-terra/5 px-3 py-2.5 text-sm">
                        {error}{" "}
                        <a href="#contact" onClick={() => close(false)} className="link">
                            Écrire via le formulaire de contact
                        </a>
                    </p>
                ) : null}

                {unavailable ? (
                    <p role="alert" className="mt-4 rounded-lg border border-terra/40 bg-terra/5 px-3 py-2.5 text-sm first:mt-0">
                        L&apos;assistant n&apos;est pas disponible pour le moment. Vous pouvez écrire directement à
                        Amara.{" "}
                        <a ref={noticeLinkRef} href="#contact" onClick={() => close(false)} className="link">
                            Écrire via le formulaire de contact
                        </a>
                    </p>
                ) : null}
            </div>

            <form onSubmit={onSubmit} className="border-t border-line px-4 py-3">
                <label htmlFor={inputId} className="sr-only">
                    Votre question
                </label>
                <div className="flex items-end gap-2">
                    <textarea
                        id={inputId}
                        ref={inputRef}
                        rows={1}
                        value={input}
                        maxLength={ASSISTANT_LIMITS.question}
                        onChange={(event) => setInput(event.target.value)}
                        onKeyDown={onInputKeyDown}
                        disabled={unavailable}
                        placeholder={unavailable ? "Assistant indisponible" : "Votre question…"}
                        className="field max-h-32 min-h-11 flex-1 resize-none disabled:cursor-not-allowed disabled:opacity-60"
                    />
                    <button
                        type="submit"
                        disabled={pending || unavailable || !input.trim()}
                        aria-label="Envoyer la question"
                        className="btn btn-primary size-11 min-h-0 shrink-0 rounded-full p-0 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Send aria-hidden="true" className="size-4" />
                    </button>
                </div>
                <p className="mt-2 text-xs text-muted">
                    Les questions sont traitées par l&apos;IA Claude d&apos;Anthropic. N&apos;y mettez pas
                    d&apos;informations personnelles.
                </p>
            </form>
        </div>
    );
}
