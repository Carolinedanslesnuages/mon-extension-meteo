# Réalisé hors story, en mode libre

## Critères de validation
- Affichage de la température actuelle et des prévisions sur 3 jours.
- Nom de la ville affiché.
- Date des prévisions affichée.
- Bouton « Rafraîchir » manuel + mise à jour automatique toutes les 60 minutes.
- Saisie de la clé API et de la ville stockée dans `chrome.storage`.
- Gestion d’erreur affichée via `role="alert"`.
- Accessibilité RGAA confirmée par tests automatisés ; éléments humains à vérifier :
  - Texte alternatif des icônes météo.
  - Focus visible sur tous les contrôles.
  - Message d’erreur lisible et lié au champ.

## Tests automatisés
- `src/__tests__/App.spec.ts` couvre tous les cas d’usage.
- `src/__tests__/manifest.spec.ts` vérifie les permissions (`storage`).
- `src/__tests__/stockage.spec.ts` assure la persistance.
- `src/__tests__/background.spec.ts` valide les événements de fond.

## Périmètre
- Modifications limitées aux fichiers `src/App.vue`, `src/services/meteo.ts`, `src/stores/meteo.ts`.
- Aucun changement de dépendances ou de structure de projet.
