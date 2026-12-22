// Projets : deux études de cas, puis les autres réalisations.
// Les études de cas sont des projets client : on décrit leur fonctionnement, sans nom de produit,
// de client ou de système interne, sans capture et sans lien vers le code.

export type FlowStep = {
    title: string;
    detail: string;
    human?: boolean;
};

export type Highlight = {
    value: string;
    label: string;
};

export type CaseStudy = {
    id: string;
    status: string;
    name: string;
    tagline: string;
    summary: string;
    role: string;
    featuresTitle: string;
    features: string[];
    highlights: Highlight[];
    flow: FlowStep[];
    flowNote: string;
    stack: string[];
};

export const caseStudies: CaseStudy[] = [
    {
        id: "plateforme-documents",
        status: "En production",
        name: "Plateforme de traitement de documents",
        tagline: "Transformer des documents en données fiables",
        summary:
            "Une plateforme web qui reçoit des documents (PDF, scans), en extrait automatiquement les données, les fait vérifier par une personne, puis les transmet aux systèmes de l'entreprise. Elle traite par exemple des factures, des factures normalisées électroniques (FNE) et d'autres documents métier.",
        featuresTitle: "Ce qu'elle fait",
        role: "J'ai conçu l'architecture complète du produit : découpage en modules, modèle de données, gestion des accès, intégration avec l'écosystème Microsoft. Je l'ai fait évoluer de bout en bout, du premier prototype à la mise en production.",
        features: [
            "Elle lit un document et en extrait les champs utiles, selon des modèles configurables par type de document.",
            "Elle rapproche les valeurs extraites des listes de référence de l'entreprise : correspondance exacte, approchée ou par le sens. Quand elle hésite, elle demande à l'utilisateur et retient sa réponse pour la prochaine fois.",
            "Elle offre un écran de revue où l'on compare les données au document, avec des contrôles automatiques (sommes, produits) qui alertent sans bloquer.",
            "Elle suit des ensembles de documents dans des dossiers, avec un circuit de traitement et un historique complet.",
            "Elle envoie le résultat où il faut : téléchargement, flux automatisé ou dépôt dans SharePoint, chaque envoi étant tracé.",
            "Elle gère finement les droits : chacun ne voit et ne fait que ce qui lui est autorisé (lecture, opération, gestion).",
        ],
        highlights: [
            {
                value: "1\u00a0jour",
                label: "environ pour intégrer un nouveau cas d'usage, une fois le besoin compris",
            },
            {
                value: "0,1\u00a0s",
                label: "de chargement de la file de travail, contre 4,8\u00a0s avant optimisation",
            },
            {
                value: "8,6\u00a0doc/s",
                label: "factures électroniques lues par seconde et par processus, en traitement par lot",
            },
            {
                value: "Audit",
                label: "de sécurité mené avant les tests d'intrusion, correctifs appliqués",
            },
        ],
        flow: [
            { title: "Réception", detail: "PDF, scans, dossier entier ou appel API" },
            { title: "Extraction", detail: "champs et tableaux selon le type de document" },
            { title: "Rapprochement", detail: "avec les listes de référence de l'entreprise" },
            { title: "Revue humaine", detail: "contrôles automatiques, correction, validation", human: true },
            { title: "Envoi", detail: "Excel, JSON, flux automatisé, SharePoint" },
        ],
        flowNote: "Chaque étape est tracée : durée, coût estimé et corrections apportées.",
        stack: [
            "React",
            "TypeScript",
            "Python",
            "FastAPI",
            "PostgreSQL",
            "Azure",
            "Azure OpenAI",
            "Content Understanding",
            "Microsoft Entra",
            "SharePoint",
            "Power Automate",
        ],
    },
    {
        id: "orchestrateur-agents",
        status: "En cours",
        name: "Orchestrateur d'agents IA",
        tagline: "Faire collaborer des agents d'IA et les systèmes existants",
        summary:
            "Il coordonne plusieurs agents d'IA et les outils déjà en place dans l'entreprise, étape par étape, et fait intervenir un humain quand l'IA n'est pas assez sûre d'elle.",
        featuresTitle: "Ce qu'il fait",
        role: "J'ai conçu son architecture : le modèle de «\u00a0systèmes\u00a0» réutilisables, la composition des agents en étapes, le moteur d'exécution et la communication avec la plateforme de documents. Je l'ai pensé pour que de nouveaux agents se créent sans écrire de code.",
        features: [
            "Il décrit chaque système externe une seule fois (connexion, entrées, sorties) et le réutilise dans plusieurs agents.",
            "Il permet de construire un agent depuis un studio à formulaires, en assemblant des étapes et des sous-étapes.",
            "Il exécute les agents et montre en direct ce qui se passe, avec des indicateurs par étape et une reprise à l'endroit où ça a bloqué.",
            "Il envoie vers un humain les cas incertains (escalade), lisibles aussi sur téléphone, puis reprend le traitement.",
            "Il dialogue par signaux avec la plateforme de documents, ce qui permet de brancher sa revue humaine sur n'importe quel agent.",
        ],
        highlights: [
            {
                value: "Sans code",
                label: "un nouvel agent s'assemble depuis le studio, à partir des systèmes déjà décrits",
            },
            {
                value: "Reprise",
                label: "le traitement repart à l'étape qui a bloqué, sans tout relancer",
            },
        ],
        flow: [
            { title: "Systèmes", detail: "décrits une seule fois : connexion, entrées, sorties" },
            { title: "Studio", detail: "l'agent est assemblé en étapes et sous-étapes" },
            { title: "Exécution", detail: "suivie en direct, indicateurs par étape" },
            { title: "Escalade", detail: "les cas incertains vont à une personne, même sur téléphone", human: true },
            { title: "Reprise", detail: "le traitement repart là où il s'était arrêté" },
        ],
        flowNote: "La plateforme de documents y est branchée par signaux : sa revue humaine sert à n'importe quel agent.",
        stack: ["Python", "FastAPI", "PostgreSQL", "React", "Azure Logic Apps", "Microsoft Entra", "SharePoint"],
    },
];

export const lessons = [
    "Concevoir une architecture modulaire et durable",
    "Gérer les accès et la sécurité",
    "Intégrer l'écosystème Microsoft",
    "Mettre l'humain au bon endroit dans un processus d'IA",
    "Optimiser les performances",
    "Documenter et déployer",
    "Piloter des assistants de code en relisant leur travail",
];

export type SideProject = {
    year: string;
    name: string;
    kind: string;
    description: string;
    highlights?: Highlight[];
    stack: string[];
    links: { label: string; href: string }[];
    badge?: string;
};

// Sélection affichée d'emblée, du plus récent au plus ancien.
export const sideProjects: SideProject[] = [
    {
        year: "2026",
        name: "RAGPlatform",
        kind: "Projet personnel · démo en ligne",
        description:
            "Des assistants IA qui répondent à partir des documents d'une organisation, citent leurs sources et se partagent par un simple lien. Chaque réglage de la recherche est évalué sur un jeu de 40 questions.",
        highlights: [
            { value: "37/40", label: "bonnes sources retrouvées avec reranking, contre 32 sans" },
            { value: "2,9\u00a0s", label: "de temps de recherche (p95), contre 9,6\u00a0s avant optimisation" },
            { value: "1\u00a0900+", label: "tests automatisés" },
        ],
        stack: ["FastAPI", "PostgreSQL", "pgvector", "Recherche hybride", "Reranking", "Celery", "React", "Langfuse"],
        links: [
            { label: "Essayer la démo", href: "https://rag.aihub.ci" },
            { label: "Code du moteur", href: "https://github.com/Hydra16LeGrand/ragengine" },
        ],
    },
    {
        year: "2026",
        name: "Free Inference",
        kind: "Plateforme d'inférence auto-hébergée",
        description:
            "Une alternative locale à une API d'IA payante : passerelle avec clés, budgets et utilisateurs, modèle servi sur GPU, OCR, transcription vocale et embeddings, supervision complète.",
        stack: ["vLLM", "LiteLLM", "Open WebUI", "Prometheus", "Grafana", "Docker"],
        links: [{ label: "Code", href: "https://github.com/Hydra16LeGrand/free-inference" }],
    },
    {
        year: "2025",
        name: "Modèle de traduction dioula ↔ français",
        kind: "Recherche · fine-tuning",
        description:
            "J'ai adapté Llama 3.1 8B à la traduction entre le dioula et le français. Le premier essai a fait oublier le français au modèle (catastrophic forgetting), le deuxième a souffert de données mal nettoyées. La version finale combine un tokenizer réentraîné, un pré-entraînement continu bilingue et un fine-tuning QLoRA sur des paires de phrases nettoyées. Une interface web permet de l'essayer, avec des réponses en streaming.",
        highlights: [
            { value: "74\u00a0000", label: "paires de phrases nettoyées pour le fine-tuning" },
            { value: "≈\u00a080\u00a0%", label: "des tokens prédits correctement en fin de fine-tuning, contre 60\u00a0% à l'itération précédente" },
            { value: "70\u00a0h", label: "d'entraînement GPU pour la version finale" },
        ],
        stack: ["Llama 3.1 8B", "PyTorch", "Hugging Face", "PEFT", "QLoRA", "Streamlit"],
        links: [],
    },
    {
        year: "2024",
        name: "Serveur MCP et assistant text-to-SQL",
        kind: "Progistack · agents IA",
        badge: "Dès la sortie de MCP",
        description:
            "Fin 2024, dès la sortie du protocole MCP, j'ai conçu mon propre serveur MCP au-dessus d'une base PostgreSQL. Un chat orchestré avec n8n s'y connecte : son client MCP traduit les questions en requêtes SQL, puis répond à partir des données.",
        stack: ["MCP", "PostgreSQL", "n8n", "Text-to-SQL"],
        links: [],
    },
    {
        year: "2024",
        name: "Pipeline de données et KPI de production",
        kind: "Progistack · data",
        description:
            "Un pipeline ETL qui reprend plus de 30 ans de données d'un leader de la cosmétique et reste alimenté en continu par la production. Le système envoie régulièrement au client des KPI sur les tendances de production et de vente : il peut ainsi anticiper quel produit fabriquer, et à quelle période.",
        highlights: [
            { value: "+30\u00a0ans", label: "de données de production et de vente reprises" },
            { value: "En continu", label: "le pipeline est alimenté par les données de la production" },
        ],
        stack: ["ETL", "KPI", "Analyse de tendances"],
        links: [],
    },
    {
        year: "2023",
        name: "mon-prof",
        kind: "Assistant de cours en ligne",
        badge: "Mon premier produit IA",
        description:
            "Un assistant de cours pour les étudiants de l'INPHB, construit sur l'API d'OpenAI quelques mois après la sortie de ChatGPT. Un prompt système cadrait ses réponses sur les cours. Plus de 100 étudiants l'ont utilisé. Je l'ai arrêté à cause du coût de l'API à l'époque : depuis, je mesure le coût de chaque appel dès la conception.",
        stack: ["API OpenAI", "Prompt système"],
        links: [],
    },
];

// Projets affichés avec le bouton « Voir plus », du plus récent au plus ancien.
export const moreProjects: SideProject[] = [
    {
        year: "2026",
        name: "Hub des bases de données clients",
        kind: "Ingénierie logicielle",
        description:
            "Un hub qui regroupe en un seul endroit les bases de données de tous les clients de l'intégrateur pour lequel je travaillais. Les droits passent par des rôles (RBAC), au moindre privilège : chacun n'accède qu'à ce dont il a besoin, et chaque connexion est tracée. Des connecteurs relient ces bases aux systèmes qui les exploitent : connexion OAuth 2.0 à usage unique, synchronisation des utilisateurs, contrôle des sessions, sauvegardes à distance avec anonymisation.",
        stack: ["Python", "PostgreSQL", "RBAC", "OAuth 2.0", "XML-RPC", "Odoo"],
        links: [
            { label: "Code du hub", href: "https://github.com/Hydra16LeGrand/odoo_db_remote_management" },
            { label: "Module sessions", href: "https://github.com/Hydra16LeGrand/odoo_hub_session_control" },
            { label: "Module sauvegardes", href: "https://github.com/Hydra16LeGrand/odoo_remote_backup" },
        ],
    },
    {
        year: "2026",
        name: "Agent d'analyse électorale",
        kind: "Text-to-SQL et RAG",
        description:
            "Un chatbot qui interroge les résultats des élections locales ivoiriennes : SQL pour les questions chiffrées, RAG pour les résumés, graphiques automatiques. Les requêtes passent par des garde-fous : pas de suppression, limite automatique, liste de tables autorisées.",
        stack: ["Python", "PostgreSQL", "LlamaIndex", "Streamlit"],
        links: [{ label: "Code", href: "https://github.com/Hydra16LeGrand/elections-ai-agent" }],
    },
    {
        // Concept volontairement non décrit avant le lancement.
        year: "2026",
        name: "Application mobile grand public",
        kind: "Projet personnel · en cours",
        description:
            "Une application iOS et Android pour le marché ivoirien, en cours de développement. Le concept reste confidentiel jusqu'au lancement. Côté technique : comptes utilisateurs, base de données Supabase, géolocalisation et cartes.",
        stack: ["React Native", "Expo", "TypeScript", "Supabase"],
        links: [],
    },
    {
        year: "2025",
        name: "Corpus juridique ivoirien",
        kind: "Recherche · données",
        description:
            "Un corpus de documents juridiques ivoiriens, collectés puis nettoyés pour entraîner un modèle spécialisé : jurisprudence OHADA et de la Cour suprême, Journal officiel numérisé par OCR, doctrine. Des scrapers dédiés, un contrôle qualité et une analyse de couverture accompagnent les données.",
        highlights: [
            { value: "3\u00a0723", label: "documents collectés et nettoyés" },
            { value: "1,9\u00a0Go", label: "de jurisprudence, de textes officiels et de doctrine" },
        ],
        stack: ["Python", "Scraping", "OCR (Tesseract)", "Nettoyage de données"],
        links: [],
    },
    {
        year: "2021",
        name: "Marketplace e-commerce",
        kind: "Mes débuts · développement web",
        description:
            "Une place de marché qui met en relation des fournisseurs et des clients : une boutique par fournisseur, recherche par catégorie, panier et commandes, livraisons confiées à des livreurs, avis des clients.",
        stack: ["Python", "Django", "Bootstrap"],
        links: [],
    },
];
