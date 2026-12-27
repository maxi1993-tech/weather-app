---
id: TASK-15
title: Activer la recherche
status: To Do
assignee: []
created_date: '2026-12-27T00:14:18Z'
updated_date: '2026-12-27T00:35:52Z'
field_updated_at:
  content: '2026-12-27T00:35:52.024Z'
labels: []
dependencies: []
ordinal: 15000
workflow_history:
  - at: '2026-12-27T00:14:18Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Transformer le nom du lieu en coordonnées, puis demander sa météo. Maquettes : design/search-in-progress-state.jpg et design/no-results-state.jpg.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Chercher un lieu affiche sa météo
- [ ] #2 La recherche en cours est affichée
- [ ] #3 Sans résultat, la météo disparaît et le message s'affiche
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
