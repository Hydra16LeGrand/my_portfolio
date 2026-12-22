// Assistant du portfolio : règles partagées entre le navigateur et la route /api/assistant.

export type AssistantRole = "user" | "assistant";

export type AssistantMessage = {
    role: AssistantRole;
    content: string;
};

export const ASSISTANT_LIMITS = {
    /** Longueur maximale d'une question. */
    question: 500,
    /** Longueur maximale d'une réponse renvoyée par le navigateur dans l'historique. */
    answer: 4000,
    /** Nombre maximal de messages envoyés à chaque question (impair : l'historique commence par une question). */
    messages: 9,
};

export type ConversationValidation =
    | { ok: true; messages: AssistantMessage[] }
    | { ok: false; error: "invalid" | "too_long" };

/**
 * Vérifie l'historique envoyé par le navigateur : questions et réponses alternées,
 * qui commencent et finissent par une question, sans texte vide ni trop long.
 */
export function validateConversation(raw: unknown): ConversationValidation {
    const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
    const list = source.messages;
    if (!Array.isArray(list) || list.length === 0 || list.length > ASSISTANT_LIMITS.messages) {
        return { ok: false, error: "invalid" };
    }

    const messages: AssistantMessage[] = [];
    for (const [index, item] of list.entries()) {
        const entry = (typeof item === "object" && item !== null ? item : {}) as Record<string, unknown>;
        const role: AssistantRole = index % 2 === 0 ? "user" : "assistant";
        const content = typeof entry.content === "string" ? entry.content.trim() : "";
        if (entry.role !== role || !content) {
            return { ok: false, error: "invalid" };
        }
        const max = role === "user" ? ASSISTANT_LIMITS.question : ASSISTANT_LIMITS.answer;
        if (content.length > max) {
            return { ok: false, error: "too_long" };
        }
        messages.push({ role, content });
    }

    if (messages[messages.length - 1].role !== "user") {
        return { ok: false, error: "invalid" };
    }
    return { ok: true, messages };
}
