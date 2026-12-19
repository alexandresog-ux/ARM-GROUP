# Plan d'action de correction — ARM GROUP

Audit réalisé par l'**Équipe IA d'excellence** (11 rôles) le 15 décembre 2026, puis validation et exécution.

**Statut global : P0, P1, P2, P3 exécutés. P4.1 à P4.4 exécutés (bascule des pages institutionnelles, tableau de bord éditorial, leads + export CSV). P5 exécuté sur P5.1, P5.3, P5.4, P5.5 et P5.6 ; rate limit persistant (Netlify Blobs) et audit de dépendances traités. Reste P5.2 (bloqué : logo officiel à fournir).**

Chaque item indique le rôle responsable et l'état d'avancement.

---

## P0 — À corriger maintenant

| # | Élément | Responsable | Statut |
|---|---------|-------------|--------|
| P0.1a | JSON-LD : `Dakar/SN` → `Bénin` (`addressCountry: 'BJ'`) | Expert Métier / Développeur | ✅ Fait — `src/lib/structured-data.ts` |
| P0.1b | Téléphone `+229 00 00 00 00` → retiré tant que non validé (masqué dans footer et mentions légales) | Expert Métier | ✅ Fait — `src/data/content.ts` (à renseigner : `docs/a-completer.md` §1) |
| P0.1c | Fallback email : en production sans `RESEND_API_KEY` → erreur 503 explicite au lieu d'un faux 200 | Architecte / Développeur | ✅ Fait — `src/lib/forms.ts` |
| P0.1d | Rate limit persistant (Redis / Upstash) | Architecte Solution | ✅ Fait — Netlify Blobs (`src/lib/rate-limit.ts`), `docs/exploitation.md` §7 |
| P0.2a | Liens ARM EXPRESS `href="#"` → variables d'environnement + état « à venir » honnête | Développeur | ✅ Fait — `src/app/activites/arm-express/page.tsx` |
| P0.2b | QR code : textuel en attendant l'image officielle | Expert Métier | ✅ Fait (mention explicite) |
| P0.2c | Réseaux sociaux `href="#"` → masqués tant que `NEXT_PUBLIC_*_URL` non renseignées | Développeur | ✅ Fait — `src/components/Footer.tsx` |
| P0.2d | Mentions légales : hébergeur renseigné (Netlify) ; forme juridique et directeur de publication laissés en attente (non inventés) | Expert Métier | ✅ Fait — reste à valider (§1) |
| P0.3 | README : routes, variables d'environnement, statut du projet alignés sur la réalité | Auteur / PM | ✅ Fait |
| P0.4 | Commit / merge de la branche `feat/p1-6-actualites-filtres` | Développeur | ⏳ **À faire par l'utilisateur** (voir § « Reste à faire ») |

---

## P1 — Important

| # | Élément | Responsable | Statut |
|---|---------|-------------|--------|
| P1.1 | Compression des images (heroes 2,4 Mo) — 6,22 Mo économisés, script `npm run optimize:images` | Développeur / UX | ✅ Fait — `scripts/optimize-images.mjs` |
| P1.2 | Passer les heroes en `next/image` (aujourd'hui `bg-[url()]`) | Développeur / UX | ✅ Fait en P5.6 — `src/components/HeroImage.tsx` |
| P1.6 | Filtres/pagination actualités : formulaire GET + `searchParams` + pagination + état vide + `noindex` des pages filtrées | Product Manager / Développeur | ✅ Fait — `src/app/actualites/page.tsx` |

---

## P2 — À faire rapidement

| # | Élément | Responsable | Statut |
|---|---------|-------------|--------|
| P2.1 | Listes de champs dupliquées (`validation.ts` ↔ `InquiryForm.tsx`) → import unique | Développeur | ✅ Fait — `src/components/InquiryForm.tsx` |
| P2.2 | Supprimer les doublons `IMAGES/*.webp` | Développeur | ✅ Fait (maquettes PNG conservées) |
| P2.3 | Dépendances `@fontsource/*` inutilisées | Développeur | ✅ Fait (`npm uninstall`) |
| P2.4 | `src/app/error.tsx` + `src/app/global-error.tsx` | Développeur | ✅ Fait |
| P2.5 | Favicon provisoire `src/app/icon.svg` (à remplacer par le logo officiel) | UX/UI | ✅ Fait (provisoire) |
| P2.6 | ESLint qui tombait en OOM : ignores ajoutés (`.netlify`, `.agents`, `IMAGES`, `public`) | Développeur | ✅ Fait — `eslint.config.mjs` |

---

## P3 — Optimisation et qualité

| # | Élément | Responsable | Statut |
|---|---------|-------------|--------|
| P3.1 | Analytics GA4 : `src/components/Analytics.tsx` (activation via `NEXT_PUBLIC_GA_ID`) | Growth Marketer | ✅ Fait — **RGPD : activer après bandeau de consentement** |
| P3.2 | Search Console : `metadata.verification` via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Growth Marketer | ✅ Fait (variable à renseigner) |
| P3.3 | Variables ARM EXPRESS dans `.env.example` | Développeur | ✅ Fait |
| P3.4 | Headers de sécurité (`next.config.js`) : X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, HSTS | Architecte / Cybersécurité | ✅ Fait — **CSP : reportée** (risque de casser les scripts inline, à faire avec nonces) |
| P3.5 | `/api/health` | Architecte | ✅ Fait |
| P3.6 | Docs : `docs/a-completer.md`, `docs/exploitation.md`, `docs/plan-de-mesure.md` | PM / Chercheur | ✅ Fait |
| P3.7 | `build.log` obsolète | Développeur | ✅ Supprimé (déjà gitignoré) |
| P3.8 | CI : cache npm | Architecte | ✅ Déjà en place (`ci.yml`) |
| P3.9 | Rate limiting persistant (reprise de P0.1d) | Architecte | ✅ Fait — Netlify Blobs (`src/lib/rate-limit.ts`) |

---

## P4 — CMS Sanity (exécuté)

| # | Élément | Responsable | Statut |
|---|---------|-------------|--------|
| P4.1 | Schémas Sanity `page` et `settings` (contenus institutionnels + coordonnées éditables) | AI Engineer / Développeur | ✅ Fait — PR #15 (`sanity/schemaTypes/`, `src/lib/sanity/{fetch,pages,queries}.ts`, `src/types/sanity.ts`) |
| P4.2 | Bascule des pages institutionnelles de l'en dur vers Sanity | Product Manager / Développeur | ✅ Fait (Lots 1+2) — `src/components/PageRenderer.tsx`, 6 pages avec fallback, `npm run seed:pages` |
| P4.3 | Tableau de bord éditorial (catégories, brouillons) | Product Manager | ✅ Fait — `sanity/structure.ts` (vues Brouillons / Programmés / Publiés + catégories, tri `publishedAt desc`), statut en liste (`sanity/schemaTypes/article.ts`), filtres exclus du front (`src/lib/sanity/queries.ts`), tests `tests/sanity-structure.test.ts` |
| P4.4 | Notification email des leads + export CRM | AI Engineer / Commercial B2B | ✅ Fait — `src/lib/leads.ts` (`submitLead` vers dataset privé), `src/app/api/leads/export/route.ts` (CSV, secret), tests `tests/leads*.test.ts` ; configuration à poser (`docs/a-completer.md` §9) |

---

## P5 — Architecture long terme (P5.1, P5.3, P5.4, P5.5, P5.6 exécutés)

| # | Élément | Responsable | Statut |
|---|---------|-------------|--------|
| P5.1 | Restructuration `src/`, `features/`, `data/`, `types/` | Architecte Solution | ✅ Fait — `src/{app,components,lib}` + `src/data/content.ts` + `src/features/actualites/` + `src/types/sanity.ts` ; alias `@/*` → `./src/*` (tsconfig, vitest, Playwright), Tailwind `content` et imports `sanity/`/`scripts/` ajustés |
| P5.2 | Composant `Logo` officiel + dossier `public/assets/` par entité | UX/UI | ⏳ Nécessite le fichier logo |
| P5.3 | Design system complet (boutons, cards, grilles) | UX/UI | ✅ Fait — composants `Card` et `NewsCard`, variante `dark` de `Button`, CSS mort retiré, section « Design system » du README ; tokens Harvest/Estate déjà dans `tailwind.config.ts` |
| P5.4 | Harnais Playwright + tests de composants | Développeur / Qualité | ✅ Fait — `playwright.config.ts`, `playwright/index.html`, 3 specs / 10 tests dans `tests-ct/`, script `npm run test:ct`, job CI `component-tests` |
| P5.5 | CSP avec nonces | Cybersécurité | ✅ Fait — `middleware.ts` (nonce + `strict-dynamic`, Report-Only via `CSP_REPORT_ONLY`), test `tests/security-headers.test.ts` |
| P5.6 | Passer heroes en `next/image` (reprise P1.2) | Développeur | ✅ Fait — `src/components/HeroImage.tsx` (next/image + `priority`), un seul LCP prioritaire par page |

---

## Reste à faire (action humaine)

1. **Fournir le logo officiel** (fichier vectoriel) pour débloquer **P5.2** : composant `Logo`, dossier `public/assets/` par entité et favicon définitif.
2. Renseigner les éléments de `docs/a-completer.md` (téléphone, mentions légales, liens Android, emails ReSend, GA4, Search Console).
3. Exécuter `npm audit` et traiter les vulnérabilités signalées.

### Vérifications (dernière session)

- `npm run lint` ✅
- `npm run typecheck` ✅
- `npm test` ✅ — 137 tests, 17 fichiers
- `npm run test:ct` ✅ — 11 tests de composants Playwright
- `npm run build` ✅ — 0 erreur, 28 pages générées
