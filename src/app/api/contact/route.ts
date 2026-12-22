import nodemailer from "nodemailer";
import { validateContact } from "@/lib/contact";

// Envoie le message du formulaire sur la boîte Gmail, via le SMTP de Gmail.
// Réglages (Vercel > Settings > Environment Variables) :
//   GMAIL_USER          adresse Gmail qui envoie le message
//   GMAIL_APP_PASSWORD  mot de passe d'application Google (16 caractères)
//   CONTACT_TO          facultatif : destinataire, GMAIL_USER par défaut
// Sans ces réglages, la route répond 503 et le formulaire ouvre la messagerie du visiteur.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_MESSAGES_PER_WINDOW = 5;
const recentByClient = new Map<string, number[]>();

// Limite simple par adresse IP, en mémoire : elle ne survit pas au redémarrage
// d'une instance, mais elle freine un envoi en rafale.
function isRateLimited(client: string): boolean {
    const now = Date.now();
    const recent = (recentByClient.get(client) ?? []).filter((time) => now - time < WINDOW_MS);
    const limited = recent.length >= MAX_MESSAGES_PER_WINDOW;
    if (!limited) recent.push(now);
    recentByClient.set(client, recent);

    if (recentByClient.size > 500) {
        for (const [key, times] of recentByClient) {
            if (times.every((time) => now - time >= WINDOW_MS)) recentByClient.delete(key);
        }
    }
    return limited;
}

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: "invalid_json" }, { status: 400 });
    }

    const result = validateContact(body);
    if (!result.ok) {
        return Response.json({ error: "invalid", fields: result.errors }, { status: 400 });
    }

    const { name, email, message, website } = result.data;
    // Champ piège rempli : on répond comme si tout allait bien, sans rien envoyer.
    if (website) {
        return Response.json({ ok: true });
    }

    const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnu";
    if (isRateLimited(client)) {
        return Response.json({ error: "rate_limited" }, { status: 429 });
    }

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) {
        return Response.json({ error: "not_configured" }, { status: 503 });
    }

    try {
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: { user, pass },
        });
        await transporter.sendMail({
            from: { name: "Portfolio Amara Baradji", address: user },
            to: process.env.CONTACT_TO || user,
            replyTo: { name, address: email },
            subject: `Portfolio : message de ${name}`,
            text: `${message}\n\n--\n${name} <${email}>\nEnvoyé depuis le formulaire du portfolio.`,
        });
        return Response.json({ ok: true });
    } catch (error) {
        console.error("contact : envoi impossible", error instanceof Error ? error.message : error);
        return Response.json({ error: "send_failed" }, { status: 502 });
    }
}
