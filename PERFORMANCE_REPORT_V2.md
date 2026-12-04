# PERFORMANCE_REPORT_V2

Mesures **de laboratoire** issues de `npm run build` (Vite 6). Aucune donnée réelle d'utilisateurs (RUM) ;
**Lighthouse n'a pas été exécuté** : aucun score LCP / INP / CLS n'est annoncé.

## JavaScript (gzip)

| Bloc | V1 | V2 | Chargement |
| --- | --- | --- | --- |
| `react` (React, React DOM, Router) | 54,2 kB | 54,2 kB | initial |
| `index` (app, i18n ×3, accueil) | 55,5 kB | 64,0 kB | initial |
| **Total initial** | **≈ 110 kB** | **≈ 118 kB** | |
| `charts` (Recharts) | 112,9 kB | 112,9 kB | à la demande (démo, …) |
| `ProductViewer` (Three.js + scène) | — | 132,2 kB | à la demande, quand la visionneuse entre dans l'écran, après `requestIdleCallback` |

CSS : 20,7 → 21,8 kB gzip.

## Images

| Photo | 800 px | 1600 px |
| --- | --- | --- |
| cow-portrait | 27 kB | 83 kB |
| cow-front | 39 kB | 105 kB |
| cow-grazing | 30 kB | 87 kB |
| algeria-tikjda | 107 kB | 506 kB |
| solar-field | 26 kB | 40 kB |

WebP, `srcset` 800w/1600w, `loading="lazy"` sauf en-têtes de page. Point d'amélioration : `algeria-tikjda-1600` (506 kB) — baisser la qualité ou proposer AVIF.

## 3D

- Aucun fichier GLB : modèle procédural (≈ 0 kB d'asset, seul le code Three.js est téléchargé).
- Ratio de pixels limité à 1,75 ; rendu suspendu hors écran (IntersectionObserver) et onglet masqué ; ressources WebGL libérées au démontage ; rotation automatique désactivée avec `prefers-reduced-motion`.
- Affiche SVG légère affichée immédiatement : le texte du héros et la navigation ne dépendent pas de la 3D.

## Polices

Auto-hébergées (`@fontsource`), sous-ensembles latin + arabe, aucun appel à un service tiers.
