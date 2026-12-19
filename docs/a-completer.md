# À compléter — points bloquants humains

 Liste des éléments qui **ne peuvent pas** être produits par l'équipe IA et qui exigent une décision ou une information de la direction ARM GROUP.

 Dernière mise à jour : 18 décembre 2026.

---

## 1. Identité et contact

| # | Élément | Où c'est branché | Statut |
|---|---------|------------------|--------|
| 1 | Numéro de téléphone officiel | `src/data/content.ts` → `siteSettings.phone` (actuellement `''`, masqué automatiquement dans le footer et les mentions légales) | À renseigner |
| 2 | Forme juridique de l'éditeur | `src/app/mentions-legales/page.tsx` | À renseigner |
| 3 | Directeur de la publication (nom + fonction) | `src/app/mentions-legales/page.tsx` | À renseigner |
| 4 | Comptes réseaux sociaux (LinkedIn, X, Instagram) | variables `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_X_URL`, `NEXT_PUBLIC_INSTAGRAM_URL` — les icônes sont masquées tant que les variables sont vides | À renseigner |
| 5 | Emails du groupe (`contact@`, `partenariat@`) | `src/data/content.ts` — à confirmer qu'ils existent réellement | À confirmer |

## 2. ARM EXPRESS

| # | Élément | Où c'est branché | Statut |
|---|---------|------------------|--------|
| 6 | URL Google Play | `NEXT_PUBLIC_ARM_EXPRESS_ANDROID_URL` | À renseigner après publication de l'app |
| 7 | URL de l'APK | `NEXT_PUBLIC_ARM_EXPRESS_APK_URL` | À renseigner |
| 8 | QR code de téléchargement | `src/app/activites/arm-express/page.tsx` — aujourd'hui un texte de remplacement | À fournir (image) |
| 9 | Photo officielle de l'application | la section « application » utilise une photo Unsplash générique (`src/app/activites/arm-express/page.tsx`) | À remplacer par une capture officielle |

## 3. Email transactionnel (ReSend)

| # | Élément | Détail | Statut |
|---|---------|--------|--------|
| 10 | `RESEND_API_KEY` | clé ReSend à créer sur resend.com | À créer |
| 11 | `CONTACT_TO_EMAIL` | boîte de réception réelle des demandes | À renseigner |
| 12 | `FORM_FROM_EMAIL` | expéditeur validé (domaine vérifié dans ReSend) | À renseigner |
| 13 | Domaine vérifié dans ReSend | sans cela, les emails partent depuis `onboarding@resend.dev` | À faire |

> Tant que ces variables sont absentes **en production**, le formulaire de contact renvoie une erreur 503 explicite (plus de faux succès). En développement, les demandes sont journalisées en console.

## 4. Mesure et référencement

| # | Élément | Variable | Statut |
|---|---------|----------|--------|
| 14 | Compteur Google Analytics 4 | `NEXT_PUBLIC_GA_ID` | À créer |
| 15 | Vérification Google Search Console | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | À créer |
| 16 | Soumission du sitemap | `https://<site>/sitemap.xml` dans Search Console | À faire après mise en ligne |
| 17 | URL publique du site | `NEXT_PUBLIC_SITE_URL` | À confirmer (domaine final) |

## 5. CMS Sanity

| # | Élément | Détail | Statut |
|---|---------|--------|--------|
| 18 | Schémas `page` et `settings` | prévus au §5.8 du cahier des charges (contenus institutionnels et coordonnées éditables) — schémas `article`, `page` et `settings` implémentés (`sanity/schemaTypes/`) | ✅ Fait (schémas) — requêtes et lecteurs livrés (`src/lib/sanity/pages.ts`) |
| 19 | Édition des pages institutionnelles | 6 pages basculées vers Sanity (`confidentialite`, `mentions-legales`, `notre-vision`, `a-propos`, `activites`, `devenir-partenaire`) via `src/components/PageRenderer.tsx` avec **fallback sur le contenu en dur** si le document est absent ; seed `npm run seed:pages` (dry-run par défaut, `--apply` pour écrire) | ✅ Fait — à appliquer avec `SANITY_API_WRITE_TOKEN` |
| 20 | Compteurs de migration d'articles | `npm run migrate:articles` — à exécuter une fois avec `SANITY_API_WRITE_TOKEN` si pas déjà fait | À vérifier |

## 6. Architecture et structure (écart au README §7)

| # | Élément | Statut |
|---|--------|--------|
| 21 | Déplacer le code sous `src/` et créer `features/`, `data/`, `types/` | Reporté — refonte lourde, à planifier (phase P5) |
| 22 | Composant `Logo` officiel (fichier image) | Le logo est aujourd'hui du texte stylé (`Header`, `Footer`). Fournir le fichier logo original |
| 23 | Dossier `public/assets/{images,logos,icons}` par entité | Reporté — les images sont dans `public/images` (structure plate) |
| 24 | Favicon : `src/app/icon.svg` est un mark provisoire | Remplacer par le logo officiel |

## 7. Sécurité et robustesse

| # | Élément | Statut |
|---|--------|--------|
| 25 | Rate limiting persistant | ✅ Fait — `src/lib/rate-limit.ts` sur Netlify Blobs (store `rate-limit`, cohérence forte, repli mémoire en dev) ; à vérifier en production (6ᵉ requête en `429`) |
| 26 | Content-Security-Policy | ✅ Fait — CSP avec nonce + `strict-dynamic` dans `middleware.ts` (depuis P3), bascule Report-Only via `CSP_REPORT_ONLY` ; test `tests/security-headers.test.ts` |
| 27 | `npm audit` | 26 vulnérations (19 modérées, 7 hautes) : corrigeables **uniquement** par `sanity` 4→7 et `next-sanity` 11→13 (majeures) → décision à valider (`docs/exploitation.md` §4) |
| 28 | Tests E2E (Playwright) | Non installés — à ajouter pour les parcours contact et actualités |
| 29 | Tests des composants (Header, InquiryForm) | Non couverts |

## 8. Conformité

| # | Élément | Statut |
|---|--------|--------|
| 30 | Mentions légales complètes | En attente des points 1 à 3 |
| 31 | Consentement cookies / bandeau GA4 | À mettre en place **avant** d'activer `NEXT_PUBLIC_GA_ID` (RGPD) |
| 32 | Registre des traitements / DPO | À définir si le groupe est soumis au texte béninois sur les données personnelles |

---

## 9. Leads et export CRM

| # | Élément | Détail | Statut |
|---|--------|--------|--------|
| 33 | Dataset privé des leads | `npx sanity dataset create leads --visibility private` — **ne jamais** écrire les leads dans `production` (dataset public) | À faire |
| 34 | `SANITY_API_WRITE_TOKEN` | token de projet avec portée d'écriture, posé dans Netlify | À renseigner |
| 35 | `SANITY_LEADS_DATASET` | valeur `leads` dans Netlify | À renseigner |
| 36 | `LEADS_EXPORT_SECRET` | secret long aléatoire pour `GET /api/leads/export` | À générer |
| 37 | Export CSV mensuel | voir `docs/exploitation.md` §6 — import dans le CRM choisi | À planifier |

> Tant que les points 33 à 36 sont absents, les demandes sont **bien envoyées par email** mais **non stockées** (avertissement `[leads] Stockage désactivé…` dans les logs).

---

*Référence : plan d'action complet dans `docs/ARM_GROUP_Plan_Action_IA.md`.*
