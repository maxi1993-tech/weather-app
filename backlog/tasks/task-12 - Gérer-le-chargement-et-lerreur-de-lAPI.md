---
id: TASK-12
title: Gérer le chargement et l'erreur de l'API
status: To Do
assignee: []
created_date: '2026-12-27T00:26:04Z'
updated_date: '2026-12-27T00:35:51Z'
field_updated_at:
  content: '2026-12-27T00:35:51.614Z'
labels: []
dependencies: []
ordinal: 12000
workflow_history:
  - at: '2026-12-27T00:26:04Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Maquettes : design/loading-state.jpg et design/api-error-state.jpg.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pendant le chargement, les blocs vides de la maquette s'affichent
- [ ] #2 Si l'API échoue, l'écran d'erreur remplace la page
- [ ] #3 Le bouton Retry relance la demande
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 HTML sémantique, et ARIA seulement si le HTML ne suffit pas
- [ ] #2 Utilisable au clavier, avec un focus visible
- [ ] #3 Conforme à la maquette, de 320 px aux grands écrans, sans débordement
- [ ] #4 États de survol et de focus de la maquette
- [ ] #5 Aucune erreur dans la console
- [ ] #6 Décisions, bugs et leçons notés dans docs/, ou rien à noter
<!-- DOD:END -->
