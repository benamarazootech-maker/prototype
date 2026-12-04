# AUDIT_V2 — Audit de la version 1 (constats réels)

Date : 2026-12-04 · Base auditée : `main` @ `02693d9` (production https://heliobiotrack-a-391c.vercel.app)

Méthode : relecture du code, inspection des en-têtes HTTP de production, navigation sur les 57 pages (19 routes × 3 langues),
contrôles automatiques (débordement horizontal, axe-core) dans le navigateur intégré (Chromium, tailles émulées).

## Critique

| # | Constat | Correction V2 |
| --- | --- | --- |
| C1 | `example.com` présent dans le sitemap, `robots.txt` et les balises canonical / hreflang de production. | URL de production réelle (`heliobiotrack-a-391c.vercel.app`) partout ; domaine officiel toujours à fournir. |
| C2 | Aucune représentation du dispositif physique : la page d'accueil ne montrait qu'une illustration de vache. | Visionneuse 3D interactive (modèle extérieur **conceptuel**, clairement étiqueté). |

## Priorité haute

| # | Constat | Correction V2 |
| --- | --- | --- |
| H1 | Grandes surfaces bleu marine (héros, bandeaux, en-têtes de page) : rendu sombre et uniforme. | Palette claire « Glacier / Cloud », bleu marine réservé au texte et aux boutons. |
| H2 | Aucune photographie : site entièrement illustré par des SVG. | 5 photos réelles sous licence libre (Wikimedia Commons), créditées, en WebP 800/1600 px. |
| H3 | Menu mobile : simple liste déroulante sous l'en-tête, sans verrouillage du défilement ni piège du focus. | Panneau latéral (portail), verrouillage du défilement, piège du focus, Échap, fermeture au clic. |
| H4 | Image Open Graph au format SVG (non supportée par la plupart des réseaux sociaux). | `og-image.png` 1200 × 630. |
| H5 | Pas de Content-Security-Policy. | CSP stricte dans `vercel.json` (`script-src 'self'`). |

## Priorité moyenne

| # | Constat | Correction V2 |
| --- | --- | --- |
| M1 | Typographie à tailles fixes par point de rupture. | Échelle fluide `clamp()` (`.t-display`, `.t-h1`, `.t-h2`, `.t-lead`). |
| M2 | Graphiques du tableau de bord sans alternative textuelle. | Vue tableau dépliable + export CSV étiqueté « données simulées ». |
| M3 | Pas de données structurées. | JSON-LD `Organization` + `WebSite` (factuels, sans avis ni prix). |
| M4 | Comparateur : toutes les cellules concurrentes « non vérifiées ». | **Non corrigé dans cette itération** — voir BENCHMARK_SOURCES.md. |

## Constats sans action

- En-tête `X-Robots-Tag: noindex` ajouté par Vercel sur le domaine `*.vercel.app` : conservé (contenu non encore approuvé pour l'indexation).
- Aucun secret, clé ou fichier `.env` dans le dépôt ni dans `dist/` (vérifié par recherche dans le bundle).
- V1 : 0 erreur console, 0 débordement à 375 px (déjà vérifié dans TEST_REPORT.md).

## Captures

Les captures de référence ont été prises dans le navigateur intégré pendant la session (non enregistrées en fichiers).
Limitation documentée : aucun dossier de captures avant/après n'est versionné.
