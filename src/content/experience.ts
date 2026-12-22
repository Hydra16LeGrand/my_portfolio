// Parcours professionnel, du plus récent au plus ancien.
// Mêmes dates et mêmes faits que le CV.

export type Job = {
    period: string;
    title: string;
    company?: string;
    current?: boolean;
    points: string[];
    tags?: string[];
};

export const jobs: Job[] = [
    {
        period: "juin 2026 – aujourd'hui",
        title: "Consultant IA · Architecte de solutions IA",
        company: "Ascens Services · Abidjan",
        current: true,
        points: [
            "Recueille et qualifie les besoins des métiers, puis mène les projets du prototype à la mise en service.",
            "Conçoit deux plateformes : l'une transforme des documents en données fiables, l'autre fait collaborer des agents IA avec les outils déjà en place.",
            "Industrialise la lecture des factures électroniques (FNE) : 8,6 documents par seconde et par processus, à la place d'un script manuel.",
            "Conçoit, déploie et administre l'architecture Azure : connexion Entra ID, droits au moindre privilège, supervision, alertes, suivi des usages et des coûts.",
            "Rédige la documentation, les guides et les présentations qui aident les équipes à adopter les solutions.",
        ],
        tags: ["Azure", "Agents IA", "Traitement de documents", "FastAPI", "React"],
    },
    {
        period: "mars 2026 – juin 2026",
        title: "Consultant IA freelance (temps partiel)",
        points: [
            "Plateforme d'IA auto-hébergée (texte, OCR, voix) : vLLM, LiteLLM, LangGraph, Open WebUI, avec supervision Prometheus et Grafana.",
        ],
        tags: ["vLLM", "LiteLLM", "LangGraph"],
    },
    {
        period: "juin 2022 – mars 2026",
        title: "Ingénieur logiciel → Data & AI Engineer",
        company: "Progistack · Abidjan · référent technique principal",
        points: [
            "Dirige une équipe de 6 développeurs : organisation du travail, revues de code, montée en compétences, standards et arbitrages techniques.",
            "Traduit les processus métier en logiciel dans l'ERP : achats, stocks, ventes, production et comptabilité, sur des projets industriels multi-sites.",
            "Mène les projets data dès 2022 : migration et nettoyage des données des systèmes sources, pipelines ETL, optimisation PostgreSQL, intégrations API, tableaux de bord Power BI.",
            "Construit en 2024 un pipeline ETL sur plus de 30 ans de données d'un leader de la cosmétique, alimenté en continu : des KPI réguliers aident le client à anticiper sa production.",
            "Porte la stratégie IA de l'entreprise : choix des cas d'usage, preuves de concept, agents IA connectés à l'ERP, formations et ateliers.",
            "Conçoit fin 2024, dès la sortie du protocole MCP, un serveur MCP sur PostgreSQL, relié à un chat n8n qui interroge les données en text-to-SQL.",
        ],
        tags: ["Python", "PostgreSQL", "ERP (Odoo)", "ETL", "Power BI", "MCP", "n8n", "Direction d'équipe"],
    },
    {
        period: "2020 – juin 2022",
        title: "Développeur web freelance",
        points: [
            "Sites e-commerce et applications web pour des clients locaux, du besoin à la mise en ligne.",
        ],
        tags: ["Django", "Flask", "Firebase", "DigitalOcean"],
    },
];
