# HBT Solar Intelligence — Design System (V2)

Source unique : `src/styles/index.css` (`@theme`) et `src/components/ui.tsx`.

## Couleurs

| Token Tailwind | Valeur | Usage |
| --- | --- | --- |
| `midnight` | `#071827` | Réserve (fond très sombre) |
| `navy` | `#0B253C` | Texte principal, boutons secondaires, pied de page |
| `vital` | `#12B886` | Emerald Intelligence — fonds de boutons, icônes, traits. **Pas de petit texte sur blanc** |
| `vital-600` | `#087F5B` | Deep Emerald (marque) — icônes, bordures |
| `vital-700` | `#06704F` | Texte accentué (≥ 4,5:1 sur blanc, mint, glacier — vérifié avec axe) |
| `vital-50` | `#DDF7EC` | Soft Mint — fonds d'état « normal » |
| `solar` | `#F4B942` | Solar Gold — fonds, icônes, alertes de vigilance |
| `solar-800` | `#8A5A00` | Texte ambre accessible |
| `glacier` | `#EAF2F5` | Fonds de section / en-têtes de page |
| `mist` | `#F8FAFC` | Cloud White — fonds alternés |
| `line` | `#E2E8F0` | Bordures |
| `muted` | `#475569` | Texte secondaire |
| `faint` | `#94A3B8` | Décor uniquement (jamais du texte) |
| `alert` / `alert-700` | `#EF4444` / `#B91C1C` | Critique |
| `info` | `#2563EB` | Informatif |

États de risque (jamais la couleur seule : toujours un libellé) : Normal = vital · Vigilance = solar · Élevé = alert · Déconnecté = gris.

## Typographie

- Plus Jakarta Sans (FR/EN), Cairo (AR) — auto-hébergées via `@fontsource`.
- `.t-display` (héros), `.t-h1` (titres de page), `.t-h2` (sections), `.t-lead` (chapeaux) — tailles fluides `clamp()`.
- `.num` : chiffres tabulaires pour les indicateurs.

## Composants (`src/components/ui.tsx`)

`ButtonLink` (primary · secondary · solar · ghost) · `Section` (light · mist · glacier) · `PageHeader` (+ photo optionnelle) ·
`PhotoImg` (WebP responsive, lazy) · `Card` · `StatusBadge` · `Gate` · `Disclaimer` · `usePageMeta`.

Autres : `features/viewer3d/*` (visionneuse 3D), `features/dashboard/*`, `features/benchmark/*`, `features/guide/*`.

## Règles

- Rayons : 0,75 rem (contrôles) · 1 rem (cartes) · 1,5–2 rem (médias, blocs majeurs).
- Cibles tactiles ≥ 44 px (`min-h-11`, `h-11 w-11`).
- Animations : CSS uniquement, désactivées par `prefers-reduced-motion`.
- Photos : toujours « image d'illustration », crédit visible, jamais présentées comme preuves expérimentales.
