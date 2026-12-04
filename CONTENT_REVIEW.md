# CONTENT_REVIEW — Informations à confirmer avant publication

Chaque contenu du site porte l'un des 4 statuts éditoriaux :

| Statut | Signification | Où |
| --- | --- | --- |
| `confirmed` | Information confirmée | pastille verte |
| `toVerify` | À vérifier avant publication | pastille ambre — **masquable** |
| `inDevelopment` | Fonctionnalité en développement | pastille bleue |
| `demo` | Donnée fictive de démonstration | pastille grise |

**Masquer d'un coup toutes les informations non confirmées** : dans `src/config/site.ts`, mettre
`showUnverified: false`. Pour retirer les pastilles de relecture : `showReviewBadges: false`.

## À confirmer par la fondatrice

| # | Élément | Valeur actuelle | Fichier |
| --- | --- | --- | --- |
| 1 | Vaches suivies lors des essais | 41 | `src/data/content.ts` |
| 2 | Exploitations impliquées dans la démarche terrain | 30 | `src/data/content.ts` |
| 3 | Vétérinaires consultés | 5 | `src/data/content.ts` |
| 4 | Fonctions de Pr Abdelkader Ghazli et Dr Dhiya Eddine Abid (cofondateur, CTO, COO…) | « à confirmer » | `src/data/content.ts`, `src/locales/*` |
| 5 | Photos réelles et profils LinkedIn de l'équipe | non fournis | `src/data/content.ts` |
| 6 | Paramètres mesurés par le prototype (temp. corporelle, fréquence cardiaque, temp. ambiante) | présentés comme mesurés par le prototype | `src/data/benchmark.ts`, FAQ |
| 7 | Statut de l'étape « Transmettre » (prototype testé ?) | « Prototype testé — à confirmer » | `src/locales/*` → `solution.stepStatus` |
| 8 | Étape « Analyse des résultats » : en cours ? | en cours (à confirmer) | `src/data/content.ts` → `roadmap` |
| 9 | Appellations HBT Essential / Professional / Enterprise | propositions | `src/locales/*` → `business.tiers` |
| 10 | Domaine officiel du site | URL Vercel `https://heliobiotrack-a-391c.vercel.app` (V2) — domaine officiel à fournir | `src/config/site.ts`, `public/sitemap.xml`, `public/robots.txt`, `index.html` |
| 11 | Coordonnées officielles (e-mail, WhatsApp Business, LinkedIn) | aucune | `src/config/site.ts` |
| 12 | Mentions légales : forme juridique, adresse, hébergeur, directrice de publication | « [À compléter] » | `src/locales/*` → `legal` |
| 13 | Politique de confidentialité : responsable de traitement | « [À compléter] » | `src/locales/*` → `privacy` |
| 14 | Écriture officielle en arabe du nom de la fondatrice | laissé en caractères latins | `src/locales/ar` → `legal` |
| 15 | Vidéo officielle | emplacement vide | `src/config/site.ts` → `officialVideoUrl` |
| 16 | Logo officiel (s'il existe) | logo provisoire vectoriel | `src/config/site.ts` → `brand` |

## Ajouts V2 à valider

| # | Élément | État | Fichier |
| --- | --- | --- | --- |
| 17 | **Modèle 3D** : visualisation **conceptuelle** (module + panneau solaire + sangle thoracique), non basée sur des références approuvées du prototype. Étiquetée « pas le design final ». Remplacer par un modèle extérieur approuvé (GLB) si disponible. | conceptuel | `src/features/viewer3d/scene.ts` |
| 18 | Position du dispositif en « vue animal » (sur le dos, derrière les antérieurs) : hypothèse visuelle à confirmer. | à confirmer | idem |
| 19 | Textes des points d'intérêt 3D (dispositif externe, physiologie, environnement, solaire, connectivité, confort). | à relire | `src/locales/*` → `viewer.hotspots` |
| 20 | **Photos d'illustration** Wikimedia Commons (CC BY / BY-SA) — ne représentent ni le prototype ni les essais. Remplacer par des photos réelles du projet dès qu'elles sont approuvées. | illustration | `public/images/photos/`, crédits dans Mentions légales |

## Références scientifiques à relire

Toutes marquées `toVerify` dans `src/data/content.ts` (vérifier auteurs, années, pages, et ajouter un lien DOI
**uniquement après vérification** — aucun DOI n'a été inséré) :

- National Research Council (1971) — formule THI.
- West (2003), J. Dairy Sci. 86(6) — stress thermique et production laitière (citée qualitativement).
- Zimbelman et al. (2009), Southwest Nutrition Conference — seuil THI 68.
- Dikmen & Hansen (2009), J. Dairy Sci. 92(1).
- Polsky & von Keyserlingk (2017), J. Dairy Sci. 100(11).
- MSD Veterinary Manual — valeurs de référence (non utilisées chiffrées sur le site à ce jour).

## Données fictives (statut `demo`)

- Toutes les valeurs du tableau de bord HBT Live Experience, des 8 animaux HBT-001 à HBT-008 et de
  « Une journée avec HBT » (`src/features/dashboard/simulation.ts`).
- Valeurs de l'illustration de la page d'accueil (38,6 °C, 72 BPM, 31 °C).
- Valeurs d'exemple du simulateur économique (20 vaches, 15 L, 60, 60 jours, 10 %, 20 %).
- Seuils de couleur 39,3 °C / 39,8 °C / THI 79 : **illustratifs**, non validés cliniquement pour HBT.
  Seul le seuil THI 68 est sourcé (Zimbelman et al., 2009).

## Traductions

Les textes EN et AR ont été rédigés en même temps que le français. Une relecture par une personne
arabophone de la terminologie agricole/vétérinaire (ex. « مستثمرة فلاحية », « الرعي الواسع ») est recommandée.

## Photos de terrain — à confirmer avant publication

- Consentement des personnes photographiées, et autorisation parentale pour l'enfant (visage flouté).
- Accord de l'exploitation.
- Propriété intellectuelle : l'apparence extérieure du prototype peut-elle être divulguée (brevet / dessin non déposé) ?
- Capture de l'application : confirmer que les données (identifiant, localisation Saïda) sont des données de test.
- Le modèle 3D conceptuel diffère du prototype visible sur les photos.
