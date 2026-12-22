// Compétences. Azure est mis en avant ; le reste est regroupé par domaine.
// Ne lister que ce qui a réellement été pratiqué.

export type SkillGroup = {
    title: string;
    items: string[];
};

export const azureGroups: SkillGroup[] = [
    {
        title: "IA",
        items: ["Azure AI Foundry", "Azure OpenAI", "Content Understanding", "Document Intelligence"],
    },
    {
        title: "Applications et données",
        items: [
            "App Service et WebJobs",
            "Static Web Apps",
            "Blob Storage",
            "Azure Database for PostgreSQL",
            "Logic Apps",
        ],
    },
    {
        title: "Identité et sécurité",
        items: [
            "Microsoft Entra ID (OIDC, MSAL)",
            "App registrations multi-tenant",
            "Identités managées",
            "RBAC au moindre privilège",
            "Key Vault",
        ],
    },
    {
        title: "Exploitation",
        items: [
            "Application Insights",
            "Log Analytics et alertes",
            "Suivi des coûts et des quotas",
            "Déploiements scriptés (Azure CLI)",
            "Conception réseau (VNet)",
        ],
    },
];

export const skillGroups: SkillGroup[] = [
    {
        title: "IA générative et agents",
        items: [
            "LLM",
            "RAG",
            "Recherche hybride et reranking",
            "Agents IA",
            "LangGraph",
            "LangChain",
            "LlamaIndex",
            "MCP",
            "n8n",
            "Text-to-SQL",
            "Évaluation sur jeux de test",
            "Langfuse",
            "vLLM",
            "LiteLLM",
            "Ollama",
        ],
    },
    {
        title: "Entraînement et calcul haute performance",
        items: [
            "Fine-tuning LoRA et QLoRA",
            "Pré-entraînement continu",
            "Entraînement de tokenizer",
            "Hugging Face (Transformers, PEFT, TRL)",
            "PyTorch",
            "Supercalculateur national du CNCCI",
        ],
    },
    {
        title: "Microsoft 365 et Power Platform",
        items: ["SharePoint", "Power Automate", "Power Apps", "Power BI"],
    },
    {
        title: "Données",
        items: [
            "SQL",
            "PostgreSQL",
            "pgvector",
            "Modélisation de données",
            "ETL",
            "Contrôles qualité",
            "Référentiels",
            "Constitution de corpus (scraping, OCR)",
        ],
    },
    {
        title: "Ingénierie logicielle",
        items: [
            "Python",
            "FastAPI",
            "Django",
            "SQLAlchemy",
            "Alembic",
            "Celery et Redis",
            "React",
            "React Native et Expo",
            "TypeScript",
            "Tests automatisés",
            "Architecture modulaire",
            "ADR",
            "Docker",
            "Git et GitHub Actions",
        ],
    },
    {
        title: "Pilotage",
        items: [
            "Recueil des besoins",
            "Priorisation des cas d'usage",
            "Prototypage",
            "Validation humaine",
            "Traçabilité",
            "Documentation",
            "Formations et ateliers",
            "Direction d'équipe",
        ],
    },
];

export const languages = [
    { name: "Français", level: "langue maternelle" },
    { name: "Anglais", level: "intermédiaire" },
];
