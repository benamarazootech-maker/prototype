# Guide de maintenance

## Principes d'architecture

- **Contenus séparés de la logique** : textes dans `src/locales/*`, données dans `src/data/*`, réglages dans
  `src/config/site.ts`, logique dans `src/features/*` et `src/utils/*`.
- **Traductions vérifiées à la compilation** : `en` et `ar` sont typés `Dict` (structure du français).
  Une clé manquante fait échouer `npm run build`.
- **Pages chargées à la demande** (`React.lazy`) : la page d'accueil reste légère ; Recharts n'est chargé
  que sur les pages qui l'utilisent.
- **Données simulées isolées** dans `src/features/dashboard/simulation.ts` (déterministes, aucun appel réseau).

## Ajouter une page

1. Créer `src/pages/MaPage.tsx` (s'inspirer d'une page existante, utiliser `PageHeader`, `Section`, `usePageMeta`).
2. Déclarer la route dans `src/App.tsx`.
3. Ajouter le libellé dans `nav` des trois dictionnaires et l'entrée dans `src/layouts/navigation.ts`.
4. Ajouter l'URL dans `public/sitemap.xml` (3 langues).

## Mettre à jour les dépendances

```powershell
npm outdated
npm update
npm run build; npm test
```

Ne passez à une version majeure (React 19, Recharts 3, lucide-react ≥ 0.47x — qui retire les icônes de marques
comme LinkedIn) qu'après lecture des notes de version.

## Évolution vers la plateforme privée HBT

Le site public ne contient **aucune** authentification ni connexion à un dispositif réel. La future plateforme
(espaces éleveur / vétérinaire / administrateur, données réelles, alertes, rapports) devra être un projet ou un
sous-domaine distinct, avec un backend sécurisé (authentification, contrôle d'accès, chiffrement, journalisation).
Les composants de `src/features/dashboard/` pourront être réutilisés côté interface en remplaçant
`simulation.ts` par une couche d'accès aux données authentifiée.

## Sécurité

- Ne jamais committer de fichier `.env`, de clé API ou d'identifiant (voir `.gitignore`).
- Ne pas ajouter de traceur / service analytique sans mise à jour de la politique de confidentialité.
- Avant d'activer le formulaire : choisir un service conforme, mettre à jour `privacy` dans les 3 langues.
