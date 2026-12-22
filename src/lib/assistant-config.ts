// L'assistant est actif quand des identifiants pour l'API Anthropic sont configurés.
// ASSISTANT_ENABLED=1 sert aux essais en local avec une connexion `ant auth login`, sans clé.
// La page est générée au build : après avoir ajouté la clé sur Vercel, il faut redéployer.
export function isAssistantConfigured(): boolean {
    return (
        Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN) ||
        process.env.ASSISTANT_ENABLED === "1"
    );
}
