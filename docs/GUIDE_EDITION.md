# Guide d'édition — modifier le site sans être informaticien

Vous n'avez besoin que d'un éditeur de texte (ex. **Visual Studio Code**, gratuit). Après chaque modification,
enregistrez le fichier : si le site tourne avec `npm run dev`, la page se met à jour toute seule.

> Règle d'or : ne modifiez que le texte **entre guillemets** `'…'`. Ne supprimez ni les virgules, ni les accolades.
> Si un texte contient une apostrophe dans des guillemets simples, utilisez l'apostrophe typographique `’`
> ou les guillemets doubles `"…"`.

## 1. Modifier un texte

Tous les textes sont dans trois fichiers, un par langue :

| Langue | Fichier |
| --- | --- |
| Français | `src/locales/fr/index.ts` |
| Anglais | `src/locales/en/index.ts` |
| Arabe | `src/locales/ar/index.ts` |

Les trois fichiers ont **la même structure**. Exemple : l'accroche de la page d'accueil se trouve dans
`home` → `hook`. Modifiez-la dans les **trois** fichiers.

Astuce : utilisez `Ctrl + F` pour rechercher la phrase à modifier.

## 2. Modifier les chiffres clés (41 vaches, 30 exploitations, 5 vétérinaires)

Fichier `src/data/content.ts`, bloc `keyFigures` :

```ts
{ id: 'cows', value: 41, status: 'toVerify' },
```

- Changez `value` pour modifier le chiffre.
- Une fois le chiffre confirmé, remplacez `'toVerify'` par `'confirmed'`.

## 3. Masquer tout ce qui n'est pas confirmé

Fichier `src/config/site.ts` :

```ts
showUnverified: false,    // masque les contenus « à vérifier »
showReviewBadges: false,  // retire les pastilles de relecture
```

## 4. Ajouter le logo officiel

1. Copiez le fichier (SVG ou PNG) dans `public/images/`, par exemple `public/images/logo-hbt.svg`.
2. Dans `src/config/site.ts` : `logoUrl: '/images/logo-hbt.svg',` (et `logoDarkUrl` pour la version fond sombre).

## 5. Ajouter les photos de l'équipe et LinkedIn

1. Copiez les photos dans `public/images/team/` (ex. `benamara.jpg`).
2. Dans `src/data/content.ts`, bloc `team` : `photo: '/images/team/benamara.jpg'`, `linkedin: 'https://www.linkedin.com/in/…'`.

## 6. Ajouter la vidéo officielle

Copiez la vidéo dans `public/videos/` puis, dans `src/config/site.ts` : `officialVideoUrl: '/videos/hbt.mp4'`.

## 7. Coordonnées officielles

`src/config/site.ts` → bloc `contact` (`email`, `whatsapp`, `linkedin`). Tant qu'une valeur vaut `null`, rien n'est affiché.

## 8. Ajouter une référence scientifique

`src/data/content.ts` → tableau `references`. Copiez un bloc existant et adaptez-le. Thèmes possibles :
`heat`, `physiology`, `precision`, `welfare`.

## 9. Vérifier qu'il n'y a pas d'erreur

```powershell
npm run build
```

Si un texte manque dans une langue, la commande l'indique (nom du fichier et de la clé).
