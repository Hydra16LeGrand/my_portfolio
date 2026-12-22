// Certifications et formation. Les PDF sont dans public/certifications.

export type Credential = {
    title: string;
    issuer: string;
    date?: string;
    pdf?: string;
};

export const inProgress: Credential[] = [
    { title: "Azure Administrator Associate · AZ-104", issuer: "Microsoft" },
    { title: "Azure Solutions Architect Expert · AZ-305", issuer: "Microsoft" },
];

export const education: Credential[] = [
    { title: "MBA Supply Chain & Logistique", issuer: "BEM", date: "en préparation" },
    {
        title: "Licence MIAGE (informatique et gestion)",
        issuer: "Université Polytechnique de Bingerville",
        date: "2021",
    },
];

export const certificates: Credential[] = [
    {
        title: "LangChain & LangGraph, avancé",
        issuer: "LinkedIn Learning",
        date: "mai 2026",
    },
    {
        title: "Introduction to Model Context Protocol",
        issuer: "Anthropic",
        date: "mars 2026",
        pdf: "/certifications/certificate-MCP.pdf",
    },
    {
        title: "Odoo 19 Functional Certification",
        issuer: "Odoo S.A.",
        date: "février 2026",
        pdf: "/certifications/certif-odoo.pdf",
    },
    {
        title: "Les fondements du data engineering",
        issuer: "LinkedIn Learning",
        date: "août 2025",
        pdf: "/certifications/certif-data-engineering.pdf",
    },
    {
        title: "Booster ses capacités d'innovation avec l'IA",
        issuer: "LinkedIn Learning",
        date: "août 2025",
        pdf: "/certifications/certif-innovation-ia.pdf",
    },
    {
        title: "Les prompts engineering avancés",
        issuer: "LinkedIn Learning",
        date: "août 2025",
        pdf: "/certifications/certif-prompt-engineering.pdf",
    },
    {
        title: "Preparing for the Future of Work with AI Agents",
        issuer: "LinkedIn Learning",
        date: "août 2025",
        pdf: "/certifications/certif-ai-agents.pdf",
    },
    {
        title: "Bases du calcul haute performance",
        issuer: "UVCI · CNCCI · DATA354",
        pdf: "/certifications/certif-hpc.pdf",
    },
];
