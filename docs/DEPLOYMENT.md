# Déploiement

> Avant toute mise en ligne publique : relire [CONTENT_REVIEW.md](../CONTENT_REVIEW.md), remplacer le domaine
> `https://www.example.com` (dans `src/config/site.ts`, `public/sitemap.xml`, `public/robots.txt`) et envisager
> `showUnverified: false`. Un déploiement rend le site **public**.

## Option A — Vercel (via GitHub)

1. Pousser le dépôt sur GitHub.
2. Sur https://vercel.com/new : **Import Git Repository** → choisir le dépôt.
3. Vercel détecte **Vite** grâce à `vercel.json` :
   - Build command : `npm run build`
   - Output directory : `dist`
   - Aucune variable d'environnement n'est nécessaire.
4. **Deploy**. Chaque `git push` sur `main` redéploie automatiquement.

`vercel.json` contient la réécriture SPA (toutes les routes → `index.html`) et des en-têtes de sécurité.

## Option B — Cloudflare Pages (sans déployer automatiquement)

1. Tableau de bord Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Paramètres de build :
   - Framework preset : **Vite** (ou « None »)
   - Build command : `npm run build`
   - Build output directory : `dist`
   - Variable d'environnement : `NODE_VERSION` = `20` (ou plus récent)
3. Routage SPA : Cloudflare Pages sert automatiquement `index.html` pour les routes inconnues lorsqu'aucun
   `404.html` n'est présent — aucune configuration supplémentaire n'est requise.
4. Domaine personnalisé : **Custom domains** → ajouter le domaine officiel.

Les fichiers `trainee.env` / `cf.env` éventuels ne doivent jamais être ajoutés au dépôt.

## Plan de retour arrière (rollback)

- **Version de référence V1** : commit `02693d9` (déploiement Vercel `dpl_Bqvsc4vW1n8gkbNRAuxjndEGvkFb`).
- **Le plus rapide** : tableau de bord Vercel → projet *heliobiotrack* → *Deployments* → déploiement V1 → **Instant Rollback**.
- **Par Git (sans réécrire l'historique)** :

```powershell
git switch main
git revert --no-edit <hash-du-commit-de-fusion-V2>
git push
```

Ne jamais utiliser `git push --force` sur `main`.

## Image de partage

`public/images/og-image.svg` est fournie en SVG ; la plupart des réseaux sociaux exigent un PNG/JPG
(1200 × 630). Exporter l'image en PNG et mettre à jour la balise `og:image` dans `index.html`.
