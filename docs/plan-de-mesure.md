# Plan de mesure — ARM GROUP

Objectifs, indicateurs et instrumentation du site institutionnel.

---

## 1. Objectifs mesurables (90 jours après lancement)

| Objectif | Indicateur | Cible |
|---|---|---|
| Notoriété institutionnelle | Sessions / mois | croissance mensuelle ≥ 20 % |
| Considération (activités) | Pages `/activites/*` : sessions + temps moyen | ≥ 2 min sur les pages activité |
| Leads partenaires | Soumissions `/api/partenaire` réussies | ≥ 5 / mois |
| Leads contact | Soumissions `/api/contact` réussies | ≥ 15 / mois |
| Visibilité SEO | Pages indexées + clics Search Console | 100 % des pages indexées, 1er mois : 50 clics |
| Qualité technique | Core Web Vitals (LCP/INP/CLS) | LCP < 2,5 s sur mobile |
| Contenu | Visites `/actualites` + articles lus | ≥ 30 % des sessions |

---

## 2. Événements à tracker (GA4)

| Événement | Déclencheur | Paramètres |
|---|---|---|
| `generate_lead` | formulaire contact/partenaire accepté (200) | `form_type` = contact \| partenariat |
| `form_error` | formulaire refusé (4xx/5xx) | `error_type` |
| `download_app` | clic sur Google Play / APK | `source` = hero \| section |
| `search_actualites` | soumission du formulaire de filtre | `query_length`, `category` |
| `click_article` | clic « Lire la suite » | `category` |
| `outbound_click` | clic lien externe (réseaux, Netlify…) | `url` |

Implémentation : `src/components/Analytics.tsx` charge GA4 si `NEXT_PUBLIC_GA_ID` est défini.

> ⚠️ RGPD : n'activer `NEXT_PUBLIC_GA_ID` qu'après mise en place d'un bandeau de consentement (voir `docs/a-completer.md` §7).

---

## 3. Sources de vérité

| Donnée | Outil | Accès |
|---|---|---|
| Trafic | Google Analytics 4 | compte ARM GROUP |
| Référencement | Google Search Console | domaine vérifié (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) |
| Performance | PageSpeed Insights / CrUX | public |
| Leads | boîte `CONTACT_TO_EMAIL` (ReSend) + dataset Sanity privé `SANITY_LEADS_DATASET` | boîte partagée + export CSV (`docs/exploitation.md` §6) |
| Disponibilité | `/api/health` + moniteur externe | BetterStack / UptimeRobot |
| CMS | Sanity Studio (`/studio`) | équipe éditoriale |

---

## 4. Rythme de revue

| Fréquence | Revue | Décisions |
|---|---|---|
| Hebdomadaire | Search Console + GA4 (acquisition) | contenu, mots-clés |
| Mensuelle | conversion (formulaires) + performance | CTA, formulaires, pages activité |
| Trimestrielle | objectifs §1 | arbitrages budget, priorités P4/P5 |

---

## 5. Tableau de bord minimal (à construire)

1. GA4 : tableau de bord « ARM GROUP — Acquisition » (sessions, sources, pages).
2. GA4 : tableau « Leads » (événements `generate_lead` par type).
3. Search Console : rapports « Performances » et « Couverture ».
4. Export mensuel des leads : `GET /api/leads/export` (CSV, secret `LEADS_EXPORT_SECRET`) archivé dans le dossier direction.
