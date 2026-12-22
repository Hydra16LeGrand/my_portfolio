"use client";

import { useRef, useState } from "react";
import { Send } from "lucide-react";
import { validateContact, type ContactErrors, type ContactField, type ContactInput } from "@/lib/contact";

type Status =
    | { kind: "idle" }
    | { kind: "sending" }
    | { kind: "sent" }
    | { kind: "mail-app" }
    | { kind: "error"; message: string };

const FIELDS: ContactField[] = ["name", "email", "message"];

// Ouvre la messagerie du visiteur avec le message déjà rempli.
function openMailApp(to: string, data: ContactInput) {
    const subject = `Portfolio : message de ${data.name}`;
    const body = `${data.message.slice(0, 1800)}\n\n${data.name} (${data.email})`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ email }: { email: string }) {
    const formRef = useRef<HTMLFormElement>(null);
    const [errors, setErrors] = useState<ContactErrors>({});
    const [status, setStatus] = useState<Status>({ kind: "idle" });

    const focusFirstError = (found: ContactErrors) => {
        const first = FIELDS.find((field) => found[field]);
        if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    };

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const values = Object.fromEntries(new FormData(form));
        const check = validateContact(values);
        if (!check.ok) {
            setErrors(check.errors);
            focusFirstError(check.errors);
            return;
        }

        setErrors({});
        setStatus({ kind: "sending" });
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(check.data),
            });
            if (response.ok) {
                form.reset();
                setStatus({ kind: "sent" });
                return;
            }
            const payload = (await response.json().catch(() => ({}))) as { fields?: ContactErrors };
            if (response.status === 400 && payload.fields) {
                setErrors(payload.fields);
                focusFirstError(payload.fields);
                setStatus({ kind: "idle" });
                return;
            }
            if (response.status === 503 || response.status === 404) {
                openMailApp(email, check.data);
                setStatus({ kind: "mail-app" });
                return;
            }
            if (response.status === 429) {
                setStatus({
                    kind: "error",
                    message: "Plusieurs messages viennent d'être envoyés. Réessayez dans quelques minutes, ou écrivez-moi directement.",
                });
                return;
            }
            setStatus({ kind: "error", message: "Le message n'a pas pu partir." });
        } catch {
            setStatus({ kind: "error", message: "La connexion a échoué." });
        }
    };

    const fieldProps = (field: ContactField) => ({
        id: `contact-${field}`,
        name: field,
        "aria-invalid": errors[field] ? true : undefined,
        "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
        className: "field",
    });

    const fieldError = (field: ContactField) =>
        errors[field] ? (
            <p id={`contact-${field}-error`} className="mt-1.5 text-sm font-medium text-terra">
                {errors[field]}
            </p>
        ) : null;

    return (
        <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">
                        Nom
                    </label>
                    <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={100} placeholder="Votre nom" />
                    {fieldError("name")}
                </div>
                <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold">
                        Email
                    </label>
                    <input
                        {...fieldProps("email")}
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        maxLength={254}
                        placeholder="vous@entreprise.com"
                    />
                    {fieldError("email")}
                </div>
            </div>
            <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
                    Message
                </label>
                <textarea
                    {...fieldProps("message")}
                    rows={5}
                    maxLength={5000}
                    placeholder="Votre projet, le poste ou votre question…"
                    className="field resize-y"
                />
                {fieldError("message")}
            </div>

            {/* Champ piège pour les robots, invisible pour les visiteurs */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="contact-website">Ne pas remplir ce champ</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary disabled:opacity-60">
                    <Send aria-hidden="true" className="size-4" />
                    {status.kind === "sending" ? "Envoi…" : "Envoyer le message"}
                </button>
                <p role="status" className="text-sm">
                    {status.kind === "sent" ? (
                        <span className="font-medium text-lagoon">Merci, votre message est bien parti. Je vous réponds vite.</span>
                    ) : null}
                    {status.kind === "mail-app" ? (
                        <span className="text-ink-soft">Votre messagerie s&apos;ouvre avec le message prêt à partir.</span>
                    ) : null}
                    {status.kind === "error" ? (
                        <span className="font-medium text-terra">
                            {status.message} Écrivez-moi à{" "}
                            <a className="link" href={`mailto:${email}`}>
                                {email}
                            </a>
                            .
                        </span>
                    ) : null}
                </p>
            </div>
        </form>
    );
}
