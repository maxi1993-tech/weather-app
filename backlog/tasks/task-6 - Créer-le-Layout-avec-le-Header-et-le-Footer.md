---
id: TASK-6
title: Créer le Layout avec le Header et le Footer
status: Done
assignee: []
created_date: '2026-12-26T23:58:26Z'
updated_date: '2026-12-30T16:29:55Z'
field_updated_at:
  status: '2026-12-30T16:29:55.718Z'
  content: '2026-12-30T16:29:55.718Z'
labels: []
dependencies: []
ordinal: 6000
workflow_history:
  - at: '2026-12-26T23:58:26Z'
    status: To Do
  - at: '2026-12-30T16:29:10Z'
    from: To Do
    status: In Progress
    checked: {ac: [1, 2, 3], dod: [1, 2, 3, 4, 5]}
  - at: '2026-12-30T16:29:55Z'
    from: In Progress
    status: Done
    checked: {dod: [6]}
---

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Le Header affiche le logo, et le Footer l'attribution du challenge
- [x] #2 La page a un seul main, placé entre le Header et le Footer
- [x] #3 Le travail est fait sur une branche feature/layout, testé, puis fusionné dans main
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 HTML sémantique, et ARIA seulement si le HTML ne suffit pas
- [x] #2 Utilisable au clavier, avec un focus visible
- [x] #3 Conforme à la maquette, de 320 px aux grands écrans, sans débordement
- [x] #4 États de survol et de focus de la maquette
- [x] #5 Aucune erreur dans la console
- [x] #6 Décisions, bugs et leçons notés dans docs/, ou rien à noter
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Idée de Max, 27/12/2026, à confirmer en codant : un composant Layout avec le Header et le Footer, et le main entre les deux.

À partir de cette tâche : une branche par fonctionnalité.

Rangement des fichiers : voir docs/architecture.md, à compléter avec les composants créés.

Décision de Max, 30/12/2026 : à partir de cette tâche, la branche est fusionnée par une pull request sur GitHub, relue par Max avant la fusion, avec une CI verte. Garder un commit de fusion. Écrire la fiche de décision pendant la tâche.
<!-- SECTION:NOTES:END -->
