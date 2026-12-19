# ARM GROUP
### Site institutionnel officiel

**ALLIANCE • RÉSEAU • MOBILITÉ**

**BUILDING TOMORROW.**

Version : 1.1  
Statut : Développement en cours  
Organisation : ARM GROUP  
Implantation initiale : Bénin  
Périmètre : Bénin • Afrique • International

### Documentation associée

- `docs/a-completer.md` — points bloquants nécessitant une validation humaine
- `docs/exploitation.md` — environnements, variables, déploiement, surveillance, sauvegardes
- `docs/plan-de-mesure.md` — objectifs, KPI et instrumentation GA4 / Search Console
- `docs/ARM_GROUP_Plan_Action_IA.md` — plan d'action priorisé par rôle

---

## 1. PRÉSENTATION DU PROJET

ARM GROUP est un groupe entrepreneurial multisectoriel qui développe trois activités complémentaires dans des secteurs économiques stratégiques.

Le présent projet consiste à concevoir et développer le site institutionnel officiel du groupe.

Le site doit présenter son identité, son organisation, ses activités, sa vision entrepreneuriale et ses opportunités de collaboration.

Il doit également constituer une plateforme numérique évolutive, permettant d'accompagner le développement du groupe et de ses différentes activités.

### Les trois entités

| Entité | Secteur | Positionnement |
|---|---|---|
| ARM EXPRESS | Livraison et logistique | Marketplace de livraison |
| ARM HARVEST | Agriculture | Négoce et valorisation agricole |
| ARM ESTATE | Immobilier | Immobilier et développement |

---

## 2. OBJECTIFS

Le site doit permettre de :

- Présenter ARM GROUP comme une organisation entrepreneuriale structurée.
- Renforcer sa crédibilité institutionnelle.
- Présenter les trois activités.
- Développer les relations avec les partenaires.
- Faciliter les prises de contact commerciales et institutionnelles.
- Présenter les actualités du groupe.
- Accompagner les lancements et évolutions des activités.
- Développer la visibilité numérique du groupe.

Publics cibles :

- Partenaires stratégiques.
- Investisseurs potentiels.
- Entreprises.
- Institutions.
- Fournisseurs.
- Clients.
- Collaborateurs potentiels.

---

## 3. IDENTITÉ VISUELLE

### 3.1. Identité institutionnelle

ARM GROUP est la marque mère.

Signature principale :

**ALLIANCE • RÉSEAU • MOBILITÉ**

Signature secondaire :

**BUILDING TOMORROW.**

### 3.2. Palette institutionnelle

| Couleur | Code HEX | Utilisation |
|---|---|---|
| Bleu nuit | `#101C35` | Fonds principaux |
| Bleu profond | `#172B4D` | Surfaces secondaires |
| Or | `#C5A15A` | Accents et CTA |
| Blanc | `#FFFFFF` | Fonds et textes |
| Gris clair | `#F4F6FA` | Sections secondaires |

### 3.3. Identités commerciales

**ARM EXPRESS**
- Noir.
- Orange.
- Blanc.
- Signature : PLUS PROCHE DE VOUS, PLUS RAPIDEMENT.

**ARM HARVEST**
- Vert forêt : `#173D32`.
- Or récolte : `#C5A15A`.
- Blanc cassé : `#F5F3EB`.
- Signature : DE LA RÉCOLTE À LA VALEUR.

**ARM ESTATE**
- Bleu nuit : `#101C35`.
- Or champagne : `#C5A15A`.
- Ivoire : `#F7F5EF`.
- Signature : CONCEVOIR AUJOURD'HUI. BÂTIR DEMAIN.

### 3.4. Typographies

- Manrope : titres et grandes accroches.
- Inter : paragraphes, navigation et contenus secondaires.

### 3.5. Règles graphiques impératives

- Ne jamais redessiner le logo original ARM EXPRESS.
- Ne jamais déformer les proportions des logos.
- Respecter les identités commerciales des trois activités.
- Maintenir l'unité visuelle institutionnelle.
- Utiliser des couleurs numériques nettes et franches.
- Privilégier les photographies professionnelles réalistes.
- Ne pas utiliser de textures crayonnées ou d'effets de peinture.
- Ne pas intégrer les textes et boutons directement dans les photographies.
- Respecter les maquettes validées.

---

## 4. ARCHITECTURE DU SITE

### Pages principales

| Route | Description |
|---|---|
| `/` | Accueil |
| `/a-propos` | Présentation institutionnelle |
| `/activites` | Présentation des trois activités |
| `/notre-vision` | Vision, mission et engagements |
| `/actualites` | Actualités du groupe (recherche, filtres, pagination) |
| `/contact` | Contact et partenariats |
| `/devenir-partenaire` | Formulaire de partenariat |

### Pages des activités

- `/activites/arm-express`
- `/activites/arm-harvest`
- `/activites/arm-estate`

### Pages complémentaires

- `/actualites/[slug]`
- `/mentions-legales`
- `/confidentialite`
- `/studio` (Sanity Studio, réservé aux éditeurs)

---

## 5. DESCRIPTION DES FONCTIONNALITÉS

### 5.1. Navigation

- Header institutionnel.
- Navigation principale.
- Menu déroulant des activités.
- Bouton Devenir partenaire.
- Header sticky.
- Menu mobile.
- Transitions fluides.

### 5.2. Accueil

- Hero institutionnel.
- Présentation du groupe.
- Trois cartes d'activités.
- Présentation des engagements.
- Bannière de vision.
- Appels à l'action.
- Footer institutionnel.

### 5.3. ARM EXPRESS

- Présentation de la marketplace.
- Présentation des services de livraison.
- Avantages du service.
- Présentation du fonctionnement.
- Présentation de l'application Android.
- Téléchargement de l'application.
- Liens configurables vers Google Play et APK.

Les liens de téléchargement devront être renseignés après validation des ressources officielles.

### 5.4. ARM HARVEST

- Négoce de céréales.
- Transformation agricole.
- Valorisation des déchets agricoles.
- Développement durable.
- Partenariats agricoles.

### 5.5. ARM ESTATE

- Développement immobilier.
- Projets résidentiels.
- Immobilier commercial.
- Terrains et opportunités immobilières.
- Partenariats et accompagnement.

### 5.6. Actualités

- Gestion des articles.
- Catégories.
- Images de couverture.
- Dates de publication.
- Pages individuelles.
- Métadonnées SEO.
- Pagination.

### 5.7. Contact

Formulaire comprenant :

- Nom et prénom.
- Organisation.
- Email.
- Téléphone facultatif.
- Objet.
- Activité concernée.
- Message.
- Consentement relatif aux données personnelles.

Protection anti-spam, validation serveur et confirmation d'envoi réelle.

Chaque demande acceptée est notifiée par email (`CONTACT_TO_EMAIL`) **et** enregistrée comme document `lead` dans le dataset Sanity privé `SANITY_LEADS_DATASET` (jamais dans `production`, qui est public). Export CSV pour le CRM : `GET /api/leads/export` protégé par `LEADS_EXPORT_SECRET` — voir `docs/exploitation.md` §6.

### 5.8. Administration

Interface éditoriale Sanity permettant de modifier :

- Les contenus institutionnels.
- Les actualités.
- Les images.
- Les présentations des activités.
- Les coordonnées.
- Les informations de contact.

CMS privilégié : Sanity.

**Statut :** les schémas `article`, `page` et `settings` sont en place. Six pages institutionnelles (`confidentialite`, `mentions-legales`, `notre-vision`, `a-propos`, `activites`, `devenir-partenaire`) sont rendues par `src/components/PageRenderer.tsx` depuis Sanity, avec **repli automatique sur le contenu en dur** si le document est absent du CMS. Initialiser les documents avec `npm run seed:pages` (dry-run par défaut, `--apply` pour écrire).

**Tableau de bord éditorial** (`sanity/structure.ts`, branche de gauche du Studio) :

- **Articles** → *Tous les articles*, puis les vues **Brouillons** (sans `publishedAt`), **Programmés** (`publishedAt` futur, exclus du front) et **Publiés** ; ensuite une vue par catégorie (source unique `src/lib/sanity/categories.ts` via `ARTICLE_CATEGORIES`).
- Tri par date de publication décroissante sur toutes les vues d'articles.
- Le statut (Brouillon / Programmé / Publié) est affiché dans la liste des articles (`sanity/schemaTypes/article.ts`).
- **Pages institutionnelles** : liste des documents `page`.
- **Paramètres du site** : document unique `settings`.

---

## 6. STACK TECHNIQUE

### Frontend

- Next.js avec App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Framer Motion ou Motion.
- Lucide React.

### Backend et données

- Route Handlers Next.js.
- Sanity CMS.
- Zod.
- API sécurisées.
- Validation des formulaires côté serveur.

### Outils

- Git.
- GitHub.
- npm.
- VS Code ou OpenCode.
- Vercel ou Netlify.

Les versions des dépendances devront être vérifiées et stabilisées lors de l'initialisation.

---

## 7. ARCHITECTURE DES DOSSIERS

Architecture (restructuration P5.1) :

```text
ARM-GROUP/
│
├── public/
│   └── assets/
│       ├── images/
│       │   ├── arm-group/
│       │   ├── arm-express/
│       │   ├── arm-harvest/
│       │   └── arm-estate/
│       │
│       ├── logos/
│       │   ├── arm-group/
│       │   ├── arm-express/
│       │   ├── arm-harvest/
│       │   └── arm-estate/
│       │
│       └── icons/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── a-propos/
│   │   ├── nos-activites/
│   │   ├── notre-vision/
│   │   ├── actualites/
│   │   ├── contact/
│   │   ├── activites/
│   │   │   ├── arm-express/
│   │   │   ├── arm-harvest/
│   │   │   └── arm-estate/
│   │   ├── mentions-legales/
│   │   └── politique-de-confidentialite/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── sections/
│   │   ├── cards/
│   │   ├── buttons/
│   │   ├── forms/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── activities/
│   │   ├── news/
│   │   ├── contact/
│   │   └── partnerships/
│   │
│   ├── data/
│   │
│   ├── lib/
│   │
│   ├── types/
│   │
│   └── styles/
│
├── sanity/
│
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
├── README.md
└── ...
```

Le code applicatif vit sous `src/` (`app/`, `components/`, `lib/`, `data/`, `features/`, `types/`) ; l'alias `@/*` pointe vers `./src/*`. `sanity/`, `scripts/`, `tests/`, `tests-ct/`, `playwright/` et `public/` restent à la racine. Les dossiers `features/`, `data/` et `types/` accueillent le contenu extrait de `lib/` au fil des évolutions.

---

## 8. BIBLIOTHÈQUE PHOTOGRAPHIQUE

Les ressources photographiques doivent être organisées par activité.

Fichiers identifiés :

```text
arm-group-hero.webp
arm-express-card.webp
arm-harvest-card.webp
arm-estate-card.webp
arm-group-vision-banner.webp
```

Emplacement cible :

```text
public/assets/images/
```

Organisation :

- `arm-group/`
- `arm-express/`
- `arm-harvest/`
- `arm-estate/`

Règles :

- Respecter les noms de fichiers.
- Ne pas dupliquer inutilement les images.
- Utiliser Next.js Image.
- Adapter le cadrage à chaque écran.
- Optimiser les formats et dimensions.
- Préserver la qualité photographique.
- Ne jamais remplacer une image validée sans autorisation.

---

## 9. DESIGN ET EXPÉRIENCE UTILISATEUR

Le site doit être conçu selon une approche Desktop First avec adaptation responsive rigoureuse.

### Desktop
- Navigation horizontale.
- Grilles de cartes.
- Hero panoramique.
- Sections structurées.

### Tablette
- Grilles adaptées.
- Espacements optimisés.
- Navigation adaptée.

### Mobile
- Menu hamburger.
- Hero réorganisé.
- Cartes empilées.
- Boutons accessibles.
- Typographie lisible.
- Images adaptées au format mobile.

### Scrolling

Prévoir :

- Navigation sticky.
- Défilement naturel.
- Apparition progressive des sections.
- Transitions discrètes.
- Animations de survol.
- Défilement vers les sections.
- Respect de `prefers-reduced-motion`.

La fluidité ne doit jamais compromettre les performances.

### Design system

**Tokens** (`tailwind.config.ts`) :

- Couleurs : `nuit`, `profond`, `or`, `orLumineux`, `bleuLumineux`, `grisTexte`, `grisFonce`, `grisClair`, `blanc`, plus les identités `harvest.*` et `estate.*`.
- Typographies : `font-titres` (Manrope), `font-corps` (Inter).
- Rayons : `rounded-btn` (8 px), `rounded-card` (12 px).
- Animations : `fade-up`, `fade-in` ; `prefers-reduced-motion` neutralise animations et transitions (`src/app/globals.css`).

**Classes utilitaires** (`src/app/globals.css`) : `container-max` (largeur max + padding), `section-padding` (respiration des sections), `text-gradient`, et les variantes de bouton `btn-primary`, `btn-secondary`, `btn-dark`, `btn-text`.

**Composants** (`src/components/`) :

| Composant | Rôle |
|---|---|
| `Button` | CTA unique — variantes `primary`, `secondary`, `dark`, `text` ; rendu `<a>` si `href`, flèche via `arrow` |
| `Card` | Base de carte — `rounded-card`, bordure `or/10`, fond blanc, élément sémantique configurable (`as`) |
| `NewsCard` | Carte d’article (image, catégorie, date, extrait, lien « Lire la suite »), utilisée par `/actualites` |
| `ActivityCard` | Carte d’activité (image, tagline, accent) |
| `Reveal`, `StaggerGroup`, `StaggerItem` | Apparitions au scroll (Framer Motion) |

**Grilles** : `container-max` + `grid md:grid-cols-3 gap-6` pour les cartes, `section-padding` pour l’espacement vertical. Les CTA passent toujours par `Button` — jamais de classes `px-6 py-3 rounded-btn` en dur dans les pages.

---

## 10. SEO ET PERFORMANCE

Objectifs :

- Métadonnées individuelles par page.
- Titres et descriptions SEO.
- Sitemap XML.
- Robots.txt.
- Open Graph.
- URLs propres.
- Images optimisées.
- Chargement différé.
- Accessibilité WCAG 2.2 AA comme objectif.
- Optimisation Core Web Vitals.

---

## 11. SÉCURITÉ

- Validation des données.
- Protection anti-spam (honeypot + validation Zod côté serveur).
- Rate limiting persistant : 5 demandes / 10 min / IP et type, sur Netlify Blobs (`src/lib/rate-limit.ts`).
- En-têtes HTTP : HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (`next.config.js`).
- Content-Security-Policy avec nonce et `strict-dynamic` (`middleware.ts`), bascule Report-Only via `CSP_REPORT_ONLY`.
- Variables d'environnement.
- Secrets non exposés au frontend.
- Validation serveur.
- Protection des API (rate limit + secret d'export CSV).
- HTTPS en production.
- Gestion des erreurs.
- Sauvegardes adaptées.

Ne jamais placer de clés secrètes dans le dépôt Git. État de `npm audit` : `docs/exploitation.md` §4.

---

## 12. VARIABLES D'ENVIRONNEMENT

Créer un fichier `.env.example` documentant les variables nécessaires.

Exemple de variables à prévoir :

```env
NEXT_PUBLIC_SITE_URL=

NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SANITY_API_VERSION=
SANITY_API_READ_TOKEN=
SANITY_API_WRITE_TOKEN=
SANITY_REVALIDATE_SECRET=
SANITY_LEADS_DATASET=
LEADS_EXPORT_SECRET=

RESEND_API_KEY=
CONTACT_TO_EMAIL=
FORM_FROM_EMAIL=

NEXT_PUBLIC_ARM_EXPRESS_ANDROID_URL=
NEXT_PUBLIC_ARM_EXPRESS_APK_URL=

NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_X_URL=
NEXT_PUBLIC_INSTAGRAM_URL=

NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

Référence complète commentée : `.env.example` et `docs/exploitation.md`.

Les variables devront être adaptées aux services effectivement configurés.

Le fichier `.env.local` ne doit jamais être versionné.

---

## 13. INSTALLATION ET DÉMARRAGE

### Prérequis

- Node.js LTS compatible avec la version de Next.js choisie.
- npm.
- Git.
- OpenCode ou un éditeur compatible.

### Installation

Après initialisation du projet :

```bash
npm install
```

### Développement

```bash
npm run dev
```

Adresse locale :

```text
http://localhost:3000
```

### Vérifications

```bash
npm run lint
npm run typecheck
npm test
npm run test:ct
npm run build
```

### Qualité et intégration continue

- `npm run lint` : analyse ESLint stricte.
- `npm run typecheck` : vérification TypeScript sans émission.
- `npm test` : tests Vitest des schémas Zod et des routes API.
- `npm run test:watch` : tests en mode interactif.
- `npm run test:ct` : tests de composants Playwright (`tests-ct/`, montés via `playwright/index.html` + Vite). Nécessite un Chromium installé une fois : `npx playwright install chromium`.
- `npm run build` : build de production.
- `npm run optimize:images` : recompression des images lourdes de `public/images`.
- `npm run seed:pages` : seed des 6 pages institutionnelles vers Sanity (dry-run ; `--apply` pour écrire, nécessite `SANITY_API_WRITE_TOKEN`).
- `npm run migrate:articles` : migration des articles existants vers Sanity.

Le workflow GitHub Actions (`.github/workflows/ci.yml`) exécute lint, typecheck, tests et build dans le job `quality`, puis les tests de composants Playwright dans le job `component-tests`, sur chaque push vers `main` et chaque pull request. Dependabot surveille les dépendances npm et les actions GitHub chaque semaine.

Pour ajouter un test unitaire, créer un fichier `tests/*.test.ts` puis lancer `npm test`. Pour ajouter un test de composant, créer un fichier `tests-ct/*.spec.tsx` puis lancer `npm run test:ct`.

> Note : `@playwright/test` et `@playwright/experimental-ct-react` doivent rester sur **la même version** (actuellement 1.62.1). Une désynchronisation charge deux noyaux Playwright différents et fait hanguer le runner au build Vite.

---

## 14. MÉTHODOLOGIE DE DÉVELOPPEMENT

Le développement doit suivre huit phases :

1. Initialisation et architecture.
2. Mise en place du design system.
3. Intégration de l'accueil.
4. Développement des trois pages commerciales.
5. Développement des pages institutionnelles.
6. Intégration du CMS et des fonctionnalités backend.
7. Tests et optimisation.
8. Déploiement et maintenance.

### Règles de validation

- Une maquette validée doit être respectée.
- Un écran développé doit être testé.
- Une fonctionnalité annoncée doit être opérationnelle.
- Les liens doivent être vérifiés.
- Les images doivent être contrôlées.
- Les erreurs console doivent être corrigées.
- Aucun contenu commercial non vérifié ne doit être publié.

---

## 15. ENVIRONNEMENTS

Prévoir trois environnements :

| Environnement | Usage |
|---|---|
| Development | Développement local |
| Preview | Vérification avant publication |
| Production | Site officiel public |

Le versionnement du code doit être assuré avec Git.

Les modifications doivent être validées avant leur intégration dans la branche de production.

---

## 16. ÉTAT DU PROJET

**Statut : développement en cours (P1 → P4 livrés, P5 — sécurité — engagé).**

| Élément | État |
|---|---|
| Identité institutionnelle | Validée |
| Architecture fonctionnelle | Définie |
| Trois activités | Définies |
| Maquettes graphiques | Validées |
| Bibliothèque photographique | Intégrée et optimisée |
| Architecture technique | Initialisée (Next.js 15, App Router, TypeScript strict) ; code sous `src/` (alias `@/*`) |
| Design system | Développé (tokens, typographies, composants de base) |
| Frontend | 13 pages implémentées |
| Backend | API contact / partenariat / revalidate / health / export CSV des leads |
| CMS | Sanity : schémas `article`, `page`, `settings` ; 6 pages institutionnelles basculées (repli sur l'en dur) ; tableau de bord éditorial dans `/studio` |
| Leads | Notification email + stockage dataset privé + export CSV (`docs/exploitation.md` §6) |
| Sécurité | En-têtes HTTP, CSP à nonces, rate limit sur Netlify Blobs (`docs/exploitation.md` §7) |
| Tests | 17 fichiers Vitest — 137 tests + 11 tests de composants Playwright `tests-ct/` (lint, typecheck, tests, build, tests de composants en CI) |
| Déploiement | Netlify configuré (`netlify.toml`), CI GitHub Actions active |
| Points restants | `docs/a-completer.md` |

---

## 17. CONSIGNES AUX AGENTS IA ET DÉVELOPPEURS

Tout intervenant sur le projet doit respecter les règles suivantes :

1. Lire ce README avant toute intervention.
2. Respecter le cahier des charges officiel ARM GROUP V2.0.
3. Examiner les maquettes validées avant de développer les écrans.
4. Ne jamais inventer de fonctionnalités commerciales.
5. Ne jamais modifier les logos originaux.
6. Préserver la cohérence graphique entre les marques.
7. Privilégier les composants réutilisables.
8. Écrire du TypeScript propre et maintenable.
9. Éviter les dépendances inutiles.
10. Tester chaque fonctionnalité.
11. Documenter les changements importants.
12. Ne jamais écraser ou supprimer des ressources sans autorisation.

Toute modification majeure de l'architecture doit être justifiée et documentée.

---

# 18. OBJECTIF FINAL

Construire une plateforme institutionnelle numérique professionnelle, élégante, rapide, sécurisée et évolutive.

ARM GROUP doit disposer d'un site qui exprime clairement :

- L'unité du groupe.
- La complémentarité des trois activités.
- Son ambition entrepreneuriale.
- Son engagement envers les partenariats.
- Sa volonté de développement économique.

**ARM GROUP**

**ALLIANCE • RÉSEAU • MOBILITÉ**

**BUILDING TOMORROW.**

---

*Document de référence technique du projet ARM GROUP. Toute évolution importante doit préserver la cohérence de l'identité institutionnelle et des maquettes validées.*
