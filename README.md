# HeliobiotracK (HBT) — International AgriTech Digital Experience

Site officiel trilingue (FR / EN / AR) de **HeliobiotracK (HBT)** — première version fonctionnelle.
React 18 · TypeScript · Vite 6 · Tailwind CSS 4 · Recharts · Lucide · React Router.

> ⚠️ Version de démonstration : les données du tableau de bord sont **simulées**, le formulaire de contact
> **n'envoie rien**, et plusieurs informations sont marquées **« à vérifier avant publication »**
> (voir [CONTENT_REVIEW.md](CONTENT_REVIEW.md)).

## V2.0 — Solar Intelligence

Palette claire, photos réelles sous licence libre, visionneuse 3D interactive (Three.js, modèle **conceptuel**),
menu mobile accessible, tableau de bord avec vue tableau et export CSV simulé, CSP, données structurées.
Voir [AUDIT_V2.md](AUDIT_V2.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [TEST_REPORT_V2.md](TEST_REPORT_V2.md),
[PERFORMANCE_REPORT_V2.md](PERFORMANCE_REPORT_V2.md).

Photos : sources dans `assets-src/photos/` → `node scripts/optimize-images.mjs` → `public/images/photos/` (crédits : `public/images/photos/CREDITS.md`).

## Démarrage rapide (Windows)

Prérequis : [Node.js LTS](https://nodejs.org) (version 20 ou plus récente).

```powershell
npm install        # installe les dépendances (une seule fois)
npm run dev        # lance le site sur http://localhost:5173
```

Ouvrez ensuite http://localhost:5173 dans votre navigateur.
**Pour arrêter proprement** : revenez dans la fenêtre PowerShell et appuyez sur `Ctrl + C`, puis confirmez avec `O` (ou `Y`).

Autres commandes :

```powershell
npm run build      # vérifie TypeScript puis génère la version finale dans dist/
npm run preview    # prévisualise la version finale sur http://localhost:4173
npm test           # tests unitaires (simulateur économique, formule THI)
```

## Pages

| Route | Contenu |
| --- | --- |
| `/fr` `/en` `/ar` | Accueil immersif (vache connectée, chiffres clés, « De l'animal à la décision ») |
| `/about` | Notre histoire, mission, vision, valeurs |
| `/climate` | Le défi climatique, THI, références |
| `/solution` | Les 4 étapes, approche solaire, maturité, durabilité / ODD, architecture future |
| `/demo` | **HBT Live Experience** : 4 scénarios, troupeau, comparaison, « Une journée avec HBT » |
| `/validation` | Validation terrain, galerie scientifique (emplacements) |
| `/benchmark` | **HBT Global Benchmark** (comparateur filtrable) |
| `/profiles` | Parcours par profil (éleveur, vétérinaire, investisseur, distributeur, chercheur) |
| `/simulator` | Simulateur économique |
| `/business` | Modèle économique et offres envisagées |
| `/team` | Équipe fondatrice |
| `/research` | Recherche, bibliothèque filtrable, actualités |
| `/roadmap` | Feuille de route interactive |
| `/investors` | Espace investisseurs et partenaires |
| `/faq` | FAQ avec recherche + assistant local « HBT Guide » (sur toutes les pages) |
| `/contact` | Formulaire dynamique (mode démonstration) |
| `/privacy`, `/legal` | Politique de confidentialité, mentions légales (provisoires) |

## Arborescence

```
src/
  App.tsx, main.tsx          routes et point d'entrée
  config/site.ts             réglages éditoriaux (logo, domaine, masquage des infos non confirmées)
  locales/fr|en|ar/          TOUS les textes du site (FR = référence, EN/AR vérifiés par TypeScript)
  data/content.ts            chiffres clés, équipe, feuille de route, références scientifiques
  data/benchmark.ts          données du comparateur international
  features/dashboard/        HBT Live Experience + moteur de simulation
  features/benchmark/        tableau comparatif interactif
  features/guide/            HBT Guide (assistant local, sans API)
  components/                composants réutilisables (logo, illustration, UI)
  layouts/                   en-tête, menu, pied de page
  pages/                     une page par rubrique
  utils/                     formule THI, calculs économiques (+ tests)
  styles/index.css           palette HBT, typographie, animations
public/                      favicon, logos, image de partage, robots.txt, sitemap.xml
docs/                        guides (édition, maintenance, déploiement)
```

## Documents

- [CONTENT_REVIEW.md](CONTENT_REVIEW.md) — liste des informations à confirmer avant publication
- [BENCHMARK_SOURCES.md](BENCHMARK_SOURCES.md) — sources et état de la recherche concurrentielle
- [TEST_REPORT.md](TEST_REPORT.md) — tests réellement exécutés / non exécutés
- [docs/GUIDE_EDITION.md](docs/GUIDE_EDITION.md) — modifier textes, images et chiffres sans être informaticien
- [docs/MAINTENANCE.md](docs/MAINTENANCE.md) — guide de maintenance
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — déploiement Vercel et Cloudflare Pages

## Confidentialité

Aucun traceur, aucun service analytique, aucune police chargée depuis un service externe (polices auto-hébergées),
aucune clé API, aucun secret. Aucun schéma, composant, algorithme ou caractéristique confidentielle du dispositif
n'est présent dans ce dépôt.
