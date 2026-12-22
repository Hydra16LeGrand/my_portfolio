# Portfolio — Amara Baradji

Portfolio d'**Amara Baradji**, architecte IA à Abidjan : agents IA, traitement de
documents, RAG et architecture Azure.

## Stack

| Technologie | Usage |
| --- | --- |
| Next.js 16 (App Router) | site et route d'envoi du formulaire |
| React 19 · TypeScript | composants |
| Tailwind CSS 4 | styles, à partir des jetons de la charte |
| next-themes | thème clair (par défaut) et sombre |
| Lenis | défilement fluide à la souris |
| Nodemailer | envoi du formulaire de contact via Gmail |
| Lucide | icônes |

## Structure

```
src/
├── app/
│   ├── layout.tsx            polices, métadonnées, fournisseurs
│   ├── page.tsx              ordre des sections
│   ├── globals.css           jetons de couleur et motifs de la charte
│   ├── icon.svg              icône du site
│   └── api/contact/route.ts  envoi du formulaire vers Gmail
├── content/                  TOUT LE TEXTE DU SITE (à modifier ici)
│   ├── site.ts               identité, liens, chiffres clés, façon de travailler
│   ├── projects.ts           études de cas et autres réalisations
│   ├── experience.ts         parcours
│   ├── skills.ts             compétences (Azure en premier)
│   └── certifications.ts     certifications et formation
├── components/               une section par fichier
└── lib/contact.ts            validation du formulaire (navigateur et serveur)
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

## Déploiement

Vercel déploie automatiquement chaque push sur `main`.

## Licence

© 2026 Amara Baradji. Tous droits réservés.
