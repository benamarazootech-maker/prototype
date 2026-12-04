# BENCHMARK_SOURCES — HBT Global Benchmark

## État actuel (2026-12-04)

**La recherche documentaire n'a pas encore été effectuée.** Conformément à la règle « ne pas fabriquer de
données », toutes les cellules concurrentes sont au statut **« Information non vérifiée »**, avec une
certitude **« non évaluée »**. Seul le type de dispositif est accompagné d'une description publique courante,
explicitement marquée « à vérifier » (certitude faible).

Aucune information HBT confidentielle ne doit être utilisée ni transmise lors de cette recherche.

### Mise à jour V2 (2026-12-04)

La refonte V2 a porté sur le design, la 3D, les photos, la navigation et l'accessibilité. **La recherche
documentaire concurrentielle n'a toujours pas été effectuée** : les statuts restent « Information non vérifiée ».
C'est le principal chantier de contenu restant (sources officielles, date de consultation, niveau de certitude).

## Produits listés

| Fabricant | Produit (à préciser au modèle exact) | Site officiel | Consulté le |
| --- | --- | --- | --- |
| smaXtec | smaXtec (bolus) | https://smaxtec.com | — |
| CowManager | CowManager (capteur auriculaire) | https://www.cowmanager.com | — |
| MSD Animal Health / Allflex | SenseHub Dairy | https://www.allflex.global | — |
| Nedap Livestock Management | Nedap CowControl | https://www.nedap-livestockmanagement.com | — |
| Afimilk | AfiCollar / AfiAct | https://www.afimilk.com | — |
| Moocall | Moocall Calving Sensor | https://moocall.com | — |

À ajouter après recherche : solutions disponibles en Algérie, en Afrique et dans les régions à climat chaud.
Éviter de dupliquer Allflex et SenseHub (même gamme MSD Animal Health).

## Méthode pour compléter une cellule

Dans `src/data/benchmark.ts`, pour le produit et le critère concernés :

```ts
bodyTemp: {
  status: 'available',            // available | partial | inDevelopment | notAvailable | notDisclosed | unverified | notApplicable
  certainty: 'high',              // high | medium | low | none
  sourceUrl: 'https://…',         // fiche produit officielle ou publication
  checkedOn: '2026-12-15',        // date de consultation
  note: { fr: '…', en: '…', ar: '…' },
},
```

Puis ajouter une ligne au journal ci-dessous.

## Journal des sources

| Date | Fabricant | Produit | Critère | Statut retenu | Source | Certitude |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

## Règles

- Uniquement des informations publiques (sites officiels, fiches produits, publications, sources institutionnelles).
- L'absence d'information ≠ absence de fonctionnalité → statut « Information non vérifiée » ou « non communiquée ».
- Aucun prix, score de performance ou avantage exclusif inventé.
- « Non disponible » uniquement si c'est **confirmé** par une source.
