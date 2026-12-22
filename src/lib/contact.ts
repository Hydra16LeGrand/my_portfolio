// Validation du formulaire de contact, partagée entre le navigateur et la route /api/contact.

export type ContactField = "name" | "email" | "message";

export type ContactInput = {
    name: string;
    email: string;
    message: string;
    /** Champ piège invisible : un humain le laisse vide, un robot le remplit. */
    website: string;
};

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValidation =
    | { ok: true; data: ContactInput }
    | { ok: false; errors: ContactErrors };

export const CONTACT_LIMITS = {
    name: 100,
    email: 254,
    messageMin: 10,
    messageMax: 5000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asText(value: unknown): string {
    return typeof value === "string" ? value : "";
}

export function validateContact(raw: unknown): ContactValidation {
    const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
    const data: ContactInput = {
        // Pas de retour à la ligne dans le nom : il finit dans l'objet du mail.
        name: asText(source.name).replace(/[\r\n\t]+/g, " ").trim(),
        email: asText(source.email).trim(),
        message: asText(source.message).trim(),
        website: asText(source.website).trim(),
    };

    const errors: ContactErrors = {};
    if (!data.name) {
        errors.name = "Indiquez votre nom.";
    } else if (data.name.length > CONTACT_LIMITS.name) {
        errors.name = "Ce nom est trop long.";
    }
    if (data.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(data.email)) {
        errors.email = "Cette adresse email ne semble pas valide.";
    }
    if (data.message.length < CONTACT_LIMITS.messageMin) {
        errors.message = "Votre message est un peu court.";
    } else if (data.message.length > CONTACT_LIMITS.messageMax) {
        errors.message = "Votre message dépasse 5 000 caractères.";
    }

    return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}
