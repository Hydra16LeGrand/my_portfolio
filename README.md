# Portfolio — Amara Baradji

Portfolio d'**Amara Baradji**, architecte IA à Abidjan : agents IA, traitement de
documents, RAG et architecture Azure.

## Stack

| Technologie | Usage |
| --- | --- |
| Next.js 16 (App Router) | site, route du formulaire et route de l'assistant |
| React 19 · TypeScript | composants |
| Tailwind CSS 4 | styles, à partir des jetons de la charte |
| next-themes | thème clair (par défaut) et sombre |
| Lenis | défilement fluide à la souris |
| Nodemailer | envoi du formulaire de contact via Gmail |
| SDK Anthropic | assistant du portfolio (Claude Haiku 5.5) |
| Lucide | icônes |

## Structure

```
src/
├── app/
│   ├── layout.tsx            polices, métadonnées, fournisseurs
│   ├── page.tsx              ordre des sections
│   ├── globals.css           jetons de couleur et motifs de la charte
│   ├── icon.svg              icône du site
│   ├── api/contact/route.ts  envoi du formulaire vers Gmail
│   └── api/assistant/route.ts réponses de l'assistant
├── content/                  TOUT LE TEXTE DU SITE (à modifier ici)
│   ├── site.ts               identité, liens, chiffres clés, façon de travailler
│   ├── projects.ts           études de cas et autres réalisations
│   ├── experience.ts         parcours
│   ├── skills.ts             compétences (Azure en premier)
│   └── certifications.ts     certifications et formation
├── components/               une section par fichier
└── lib/
    ├── contact.ts            validation du formulaire (navigateur et serveur)
    ├── assistant.ts          règles de la conversation (navigateur et serveur)
    └── assistant-profile.ts  ce que sait l'assistant : le contenu de src/content, et ses consignes
```

La charte graphique est décrite dans [CHARTE_GRAPHIQUE.md](CHARTE_GRAPHIQUE.md).

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Formulaire de contact

Le formulaire envoie le message sur la boîte Gmail, via le SMTP de Gmail. Réglages
dans Vercel (Settings > Environment Variables), voir [.env.example](.env.example) :

1. Activer la validation en deux étapes sur le compte Google.
2. Créer un mot de passe d'application sur https://myaccount.google.com/apppasswords.
3. Ajouter `GMAIL_USER` (l'adresse Gmail) et `GMAIL_APP_PASSWORD` (les 16 caractères).
4. Redéployer, puis envoyer un message de test depuis le site.

Tant que ces réglages manquent, la route répond 503 et le formulaire ouvre la
messagerie du visiteur avec le message déjà rempli : aucun message n'est perdu.

Protections : validation des champs, champ piège pour les robots, limite de
5 messages par adresse IP toutes les 10 minutes.

## Assistant du portfolio

Un bouton « Une question sur mon profil ? » ouvre une fenêtre de discussion. Claude
Haiku 5.5 répond à partir du contenu du site (`src/content`) et de consignes
strictes : ne rien inventer, ne jamais nommer de client, renvoyer vers le formulaire
de contact quand l'information manque.

### Mise en service

Sur la console Anthropic (https://platform.claude.com) :

1. Créer un espace de travail dédié, par exemple « Portfolio »
   (https://platform.claude.com/settings/workspaces).
2. Lui fixer un plafond de dépense mensuel, par exemple 5 $, avec une alerte e-mail
   (https://platform.claude.com/spending/spend-limits, rubrique « Workspace limits »).
3. Acheter quelques dollars de crédit, sans recharge automatique.
4. Créer une clé limitée à cet espace (« Scope » : Portfolio), avec une date
   d'expiration (https://platform.claude.com/keys/api-keys). La console prévient par
   e-mail avant l'échéance.

Sur Vercel (Settings > Environment Variables) :

5. Ajouter `ANTHROPIC_API_KEY` pour l'environnement **Production uniquement**, en
   cochant l'option qui rend la valeur illisible après enregistrement (« Sensitive »).
6. Redéployer : le bouton n'apparaît qu'une fois la clé présente au build.

### Sécurité de la clé

- La clé n'est lue que sur le serveur, par la route `/api/assistant`, et n'est jamais
  envoyée au navigateur. Ne jamais la préfixer par `NEXT_PUBLIC_` : Next.js
  peut alors l'intégrer au code envoyé aux visiteurs.
- Elle n'existe que dans Vercel : jamais dans le code, un commit, un message ou une
  conversation. Git ignore les fichiers `.env*` (sauf `.env.example`), et GitHub
  bloque les pushs qui contiennent une clé Anthropic.
- En cas de doute : désactiver la clé sur la console, en créer une nouvelle, la
  remplacer dans Vercel, puis redéployer.

Coût indicatif : moins de 0,1 centime de dollar par question ; 5 $ couvrent plusieurs
milliers de questions.

Protections : 15 questions par adresse IP toutes les 10 minutes, 300 par jour et par
instance, questions limitées à 500 caractères, réponses plafonnées, appels refusés
depuis un autre site. Les questions ne sont pas journalisées.

## Déploiement

Vercel déploie automatiquement chaque push sur `main`.

## Licence

© 2026 Amara Baradji. Tous droits réservés.
