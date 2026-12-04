# TEST_REPORT — HeliobiotracK website

Date : 2026-12-04 · Version : 0.1.0
Environnement : Windows 10 · Node.js 26.14.0 · npm 11.21.3 · navigateur intégré (Chromium) · Vite 6 (dev).

## Tests exécutés

| Test | Méthode | Résultat |
| --- | --- | --- |
| Compilation TypeScript, y compris complétude des traductions EN/AR | `npx tsc --noEmit` | ✅ 0 erreur |
| Build de production | `npm run build` | ✅ réussi (JS initial ≈ 110 kB gzip ; Recharts ≈ 113 kB gzip chargé seulement sur les pages à graphiques) |
| Tests unitaires — simulateur économique (formules, zéro, négatif, non numérique, hors bornes, entier, virgule décimale) | `npm test` | ✅ 7/7 |
| Tests unitaires — moteur de simulation (scénarios normal / vigilance / élevé / hors ligne, plausibilité des valeurs) | `npm test` | ✅ 4/4 |
| Ouverture des 19 routes × 3 langues (57 pages, dont 404) : présence d'un titre H1 | navigateur, script | ✅ 57/57 |
| Absence de défilement horizontal à 375 px (mobile) sur les 57 pages | navigateur, script | ✅ après correction (voir ci-dessous) |
| Arabe : `lang="ar"`, `dir="rtl"`, mise en page inversée | navigateur | ✅ |
| Scénario « Risque thermique élevé » : indicateurs, couleurs, notifications, graphiques, troupeau | navigateur | ✅ |
| Simulateur : saisie « -5 » → message « La valeur ne peut pas être négative » et résultats masqués | navigateur | ✅ |
| Formulaire de contact (EN) : envoi vide → 6 erreurs traduites + résumé ; objet pré-rempli via `?subject=demo` | navigateur | ✅ |
| Erreurs console | navigateur | ✅ aucune |
| Requêtes réseau externes | onglet Réseau | ✅ toutes les requêtes vers `localhost` (aucun traceur, polices locales) |
| Recherche d'URL externes dans le bundle | scan de `dist/` | ✅ uniquement les liens officiels des fabricants, la source MSD et des chaînes d'erreur internes de React |

## Erreurs trouvées et corrigées

1. **Test THI** : la valeur attendue dans le test était mal calculée (67,49 au lieu de 71,25 pour 25 °C / 45 %).
   La formule du site était correcte ; le test a été corrigé.
2. **Scénario « normal »** : avec la formule correcte, il dépassait le seuil THI 68 l'après-midi → recalibré
   (12–21 °C). Un test vérifie désormais l'absence d'alerte dans ce scénario.
3. **Scénario « risque élevé »** : nuit trop chaude (alertes « à partir de 00:00 ») → minimum nocturne abaissé.
4. **Comparateur sur mobile** : débordement horizontal de toute la page causé par des éléments `sr-only`
   (positionnés en absolu) échappant au conteneur défilant du tableau → conteneur passé en `relative`.

## Tests non exécutés

| Test | Raison |
| --- | --- |
| Lighthouse (performance, accessibilité, bonnes pratiques, SEO) | non lancé — **aucun score n'est annoncé** |
| Audit d'accessibilité automatisé (axe) et test au lecteur d'écran | non lancé |
| Navigateurs Firefox / Safari, appareils réels | non testés |
| Test du site déployé (Vercel) | à faire après déploiement |
