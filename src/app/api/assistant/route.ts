import Anthropic from "@anthropic-ai/sdk";
import { validateConversation } from "@/lib/assistant";
import { isAssistantConfigured } from "@/lib/assistant-config";
import { ASSISTANT_SYSTEM_PROMPT } from "@/lib/assistant-profile";

// Répond aux questions des visiteurs sur le profil, avec Claude Haiku 5.5.
//   POST : une question, réponse en flux de texte.
//   GET  : l'assistant peut-il répondre ? La fenêtre le demande à chaque ouverture.
// Réglage (Vercel > Settings > Environment Variables) :
//   ANTHROPIC_API_KEY  clé d'API créée sur la console Anthropic
// Sans clé, la route répond 503 et le bouton de l'assistant n'est pas affiché.
// Le crédit prépayé du compte plafonne la dépense : sans recharge automatique,
// l'assistant s'arrête quand il est épuisé. Les questions ne sont pas journalisées.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MODEL = "claude-haiku-5-5";
// Réponses courtes demandées par le prompt ; ce plafond borne aussi le coût d'une question.
const MAX_TOKENS = 2000;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_QUESTIONS_PER_WINDOW = 15;
// Par instance du serveur : un garde-fou contre les rafales, pas un compteur exact.
const MAX_QUESTIONS_PER_DAY = 300;

const REFUSAL_TEXT =
    "Je ne peux pas répondre à cette question. Je peux en revanche vous parler du parcours, des projets ou des compétences d'Amara.";
const INTERRUPTED_TEXT =
    "(La réponse a été interrompue. Réessayez, ou écrivez à Amara via le formulaire de contact.)";

const recentByClient = new Map<string, number[]>();
let currentDay = "";
let questionsToday = 0;

// Limite simple par adresse IP, en mémoire, comme pour le formulaire de contact.
function isRateLimited(client: string): boolean {
    const now = Date.now();
    const recent = (recentByClient.get(client) ?? []).filter((time) => now - time < WINDOW_MS);
    const limited = recent.length >= MAX_QUESTIONS_PER_WINDOW;
    if (!limited) recent.push(now);
    recentByClient.set(client, recent);

    if (recentByClient.size > 500) {
        for (const [key, times] of recentByClient) {
            if (times.every((time) => now - time >= WINDOW_MS)) recentByClient.delete(key);
        }
    }
    return limited;
}

function isOverDailyLimit(): boolean {
    const today = new Date().toISOString().slice(0, 10);
    if (today !== currentDay) {
        currentDay = today;
        questionsToday = 0;
    }
    if (questionsToday >= MAX_QUESTIONS_PER_DAY) return true;
    questionsToday += 1;
    return false;
}

// Seule la page du site peut appeler la route depuis un navigateur.
function isCrossSite(request: Request): boolean {
    const origin = request.headers.get("origin");
    if (!origin) return false;
    try {
        return new URL(origin).host !== request.headers.get("host");
    } catch {
        return true;
    }
}

// Disponibilité de l'API. Le résultat est gardé en mémoire : 5 minutes s'il est bon,
// 1 minute sinon, pour remarquer vite un retour à la normale (crédit rechargé,
// nouvelle clé). Les vraies questions le tiennent aussi à jour, sans appel en plus.
const AVAILABLE_TTL_MS = 5 * 60 * 1000;
const UNAVAILABLE_TTL_MS = 60 * 1000;

let lastStatus: { available: boolean; at: number } | null = null;
let pendingCheck: Promise<boolean> | null = null;

function rememberStatus(available: boolean) {
    lastStatus = { available, at: Date.now() };
}

// Le plus petit appel possible (une dizaine de tokens, coût négligeable) : il vérifie
// à la fois la clé, le crédit restant et l'accès au modèle.
async function checkApi(): Promise<boolean> {
    try {
        await new Anthropic().messages.create(
            {
                model: MODEL,
                max_tokens: 1,
                thinking: { type: "disabled" },
                messages: [{ role: "user", content: "ping" }],
            },
            { maxRetries: 0, timeout: 8000 },
        );
        return true;
    } catch (error) {
        // Trop de requêtes : l'API répond, l'assistant est seulement occupé.
        if (error instanceof Anthropic.RateLimitError) return true;
        // Le message d'erreur du SDK commence déjà par le code HTTP ; il ne contient jamais la clé.
        console.error("assistant : l'API ne répond pas :", error instanceof Error ? error.message : String(error));
        return false;
    }
}

async function isApiAvailable(): Promise<boolean> {
    if (!isAssistantConfigured()) return false;
    if (lastStatus) {
        const ttl = lastStatus.available ? AVAILABLE_TTL_MS : UNAVAILABLE_TTL_MS;
        if (Date.now() - lastStatus.at < ttl) return lastStatus.available;
    }
    // Les demandes simultanées partagent une seule vérification.
    pendingCheck ??= checkApi()
        .then((available) => {
            rememberStatus(available);
            return available;
        })
        .finally(() => {
            pendingCheck = null;
        });
    return pendingCheck;
}

function errorResponse(error: unknown): Response {
    if (error instanceof Anthropic.RateLimitError) {
        return Response.json({ error: "busy" }, { status: 429 });
    }
    // Toute autre erreur rend l'assistant indisponible jusqu'à la prochaine vérification.
    rememberStatus(false);
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
        console.error("assistant : identifiants refusés par l'API");
        return Response.json({ error: "not_configured" }, { status: 503 });
    }
    if (error instanceof Anthropic.APIError) {
        // Par exemple un crédit épuisé (400), une surcharge passagère (529) ou une coupure réseau.
        console.error("assistant : erreur de l'API :", error.message);
        return Response.json({ error: "unavailable" }, { status: 503 });
    }
    console.error("assistant : appel impossible", error instanceof Error ? error.message : error);
    return Response.json({ error: "unavailable" }, { status: 502 });
}

// La fenêtre demande à chaque ouverture si l'assistant peut répondre.
export async function GET() {
    return Response.json({ available: await isApiAvailable() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
    if (isCrossSite(request)) {
        return Response.json({ error: "forbidden" }, { status: 403 });
    }

    let payload: unknown;
    try {
        payload = await request.json();
    } catch {
        return Response.json({ error: "invalid_json" }, { status: 400 });
    }

    const result = validateConversation(payload);
    if (!result.ok) {
        return Response.json({ error: result.error }, { status: 400 });
    }

    if (!isAssistantConfigured()) {
        return Response.json({ error: "not_configured" }, { status: 503 });
    }

    const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnu";
    if (isRateLimited(client)) {
        return Response.json({ error: "rate_limited" }, { status: 429 });
    }
    if (isOverDailyLimit()) {
        return Response.json({ error: "busy" }, { status: 429 });
    }

    let stream: ReturnType<Anthropic["messages"]["stream"]>;
    let events: AsyncIterator<Anthropic.MessageStreamEvent>;
    try {
        stream = new Anthropic().messages.stream({
            model: MODEL,
            max_tokens: MAX_TOKENS,
            // Le profil ne change pas d'une question à l'autre : il est mis en cache.
            system: [{ type: "text", text: ASSISTANT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
            // Questions simples : peu de réflexion, réponse plus rapide.
            output_config: { effort: "low" },
            messages: result.messages,
        });
        events = stream[Symbol.asyncIterator]();
        // On attend le premier événement avant de répondre : une clé refusée ou un
        // crédit épuisé donnent ainsi un vrai code d'erreur, pas une réponse vide.
        await events.next();
        rememberStatus(true);
    } catch (error) {
        return errorResponse(error);
    }

    const encoder = new TextEncoder();
    let wroteText = false;
    const answer = new ReadableStream<Uint8Array>({
        // Chaque appel doit envoyer du texte ou fermer le flux : un appel qui se termine
        // sans rien envoyer n'est pas relancé, et la réponse resterait bloquée.
        // On saute donc les événements sans texte (début de message, réflexion, fin de bloc).
        async pull(controller) {
            try {
                for (;;) {
                    const { value, done } = await events.next();
                    if (done) {
                        const final = await stream.finalMessage();
                        if (final.stop_reason === "refusal") {
                            controller.enqueue(encoder.encode(`${wroteText ? "\n\n" : ""}${REFUSAL_TEXT}`));
                        } else if (final.stop_reason === "max_tokens") {
                            controller.enqueue(encoder.encode("…"));
                        }
                        controller.close();
                        return;
                    }
                    if (value.type === "content_block_delta" && value.delta.type === "text_delta" && value.delta.text) {
                        wroteText = true;
                        controller.enqueue(encoder.encode(value.delta.text));
                        return;
                    }
                }
            } catch (error) {
                console.error("assistant : réponse interrompue", error instanceof Error ? error.message : error);
                controller.enqueue(encoder.encode(`${wroteText ? "\n\n" : ""}${INTERRUPTED_TEXT}`));
                controller.close();
            }
        },
        cancel() {
            stream.abort();
        },
    });

    return new Response(answer, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
        },
    });
}
