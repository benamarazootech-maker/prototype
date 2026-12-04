# TEST_REPORT_V2 — HeliobiotracK V2.0

Date : 2026-12-04 · Branche : `feature/hbt-v2-premium-redesign`
Environnement : Windows 10 · Node.js 26.14.0 · navigateur intégré **Chromium uniquement** (tailles d'écran **émulées**, pas d'appareils réels).

## Réussis

| Test | Méthode | Résultat |
| --- | --- | --- |
| TypeScript strict (y compris complétude FR/EN/AR des nouvelles clés) | `tsc --noEmit` | ✅ 0 erreur |
| Tests unitaires existants (économie, THI, simulation) | `npm test` | ✅ 11/11 |
| Build de production | `npm run build` | ✅ |
| 57 pages (19 routes × 3 langues) : titre H1 présent, aucun débordement horizontal à **320 × 568** | script navigateur | ✅ 57/57 (après correction) |
| Aucun débordement à 390, 768, 1024, 1366 px (34 pages FR+AR chacune), 1920 et 2560 px (pages clés) | script navigateur | ✅ |
| Visionneuse 3D : rendu WebGL, vue produit, vue animal, 6 points d'intérêt, ouverture d'une fiche | navigateur | ✅ |
| Repli sans WebGL (`getContext` neutralisé) : image fixe + message, texte et navigation intacts | navigateur | ✅ |
| Arabe : `dir="rtl"`, héros et menu mobile inversés | navigateur | ✅ |
| Menu mobile : ouverture, `aria-modal`, verrouillage du défilement, focus initial, Échap, fermeture après navigation | navigateur | ✅ (après correction) |
| axe-core 4.10 (règles WCAG 2.0/2.1/2.2 A et AA) sur 18 pages FR/EN/AR | axe injecté | ✅ 0 violation (après corrections) |
| Erreurs console | navigateur | ✅ aucune (hors avertissement corrigé, voir ci-dessous) |

## Erreurs trouvées et corrigées

1. **Débordement de 45 px sur toutes les pages à 320 px** : sélecteur de langue + logo + menu trop larges → sélecteur déplacé dans le panneau mobile sous 640 px.
2. **Panneau mobile tronqué** : `backdrop-filter` de l'en-tête créait un bloc conteneur pour `position: fixed` → rendu via portail dans `body`.
3. **Contraste** : Deep Emerald `#087F5B` sur Soft Mint / Glacier = 4,42:1 (< 4,5) → jeton texte `vital-700` assombri à `#06704F` ; texte `slate-400` sur blanc (2,6:1) remplacé.
4. **Avertissement React** `fetchPriority` (React 18) → attribut `fetchpriority` en minuscules.
5. **Proportions 3D** : sangle surdimensionnée, tête de la silhouette bovine mal orientée → corrigées.
6. **Production — CSP** : la directive `font-src 'self'` bloquait les petites polices que Vite intègre en `data:` (erreurs console sur le site déployé) → `font-src 'self' data:`.

## Vérifié en production (https://heliobiotrack-a-391c.vercel.app)

- Déploiement Vercel `READY` (commit V2), accueil FR rendu, 4 photos chargées, visionneuse 3D chargée à la demande (canvas WebGL actif).

## Non exécutés

| Test | Raison |
| --- | --- |
| Firefox, WebKit, appareils réels | non disponibles dans l'environnement |
| Playwright / tests E2E automatisés versionnés, régression visuelle | non mis en place dans cette itération |
| Lighthouse / Core Web Vitals | non mesurés — **aucun score n'est annoncé** |
| Zoom navigateur 200 %, orientation paysage | non testés |
| Lecteur d'écran (NVDA, VoiceOver) | non testé ; conformité WCAG **non revendiquée** |
| Comparateur concurrentiel : recherche documentaire | non effectuée (voir BENCHMARK_SOURCES.md) |
