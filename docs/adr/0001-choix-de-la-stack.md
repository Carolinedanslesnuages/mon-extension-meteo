# ADR-0001 — Choix de la stack : extension Vue 3, Manifest V3

- **Statut** : Accepted
- **Date** : 2026-12-09
- **Décideurs** : Carolinedanslesnuages, via ADA
- **Sujet** : stack technique du projet MON EXTENSION METEO

## Contexte
Je souhaite avoir une extension firefox pour avoir la météo. Le besoin se situe dans le navigateur de l'utilisateur, sur des pages qu'il utilise
déjà. Seules les stacks d'ADA sont autorisées.

## Options considérées
### Option A — Extension Vue 3, Manifest V3, une seule base pour Chrome, Edge et Firefox
- Même outillage que les autres projets (Vue 3, Vitest, lint d'accessibilité).
- Permissions minimales au départ (`storage`), ajoutées une à une et justifiées.
### Option B — Service en ligne séparé
- **Pourquoi pas** : l'utilisateur devrait quitter la page sur laquelle il travaille.

## Décision
**Option retenue : A.** Aucune identité de l'État (ni Marianne, ni DSFR) : une extension n'est
pas un site de l'État.

## Conséquences
- **Positives** : au plus près du travail de l'utilisateur ; un seul code pour trois navigateurs.
- **Négatives** : publication dans les magasins d'extensions à prévoir (ou déploiement par la DSI).
- **À surveiller** : chaque nouvelle permission (accès aux sites, onglets) = une ADR.

## Suivi
- [x] Implémentation : création du projet depuis ADA
