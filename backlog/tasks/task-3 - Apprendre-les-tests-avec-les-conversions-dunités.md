---
id: TASK-3
title: Apprendre les tests avec les conversions d'unités
status: Done
assignee: []
created_date: '2026-12-27T13:06:35Z'
updated_date: '2026-12-27T16:32:57Z'
field_updated_at:
  status: '2026-12-27T15:47:12.374Z'
  content: '2026-12-27T16:32:57.528Z'
labels: []
dependencies: []
ordinal: 3000
workflow_history:
  - at: '2026-12-27T13:06:36Z'
    status: To Do
  - at: '2026-12-27T13:21:06Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T13:22:16Z'
    from: In Progress
    status: To Do
  - at: '2026-12-27T15:47:12Z'
    from: To Do
    status: Done
    checked: {ac: [1, 2, 3, 4], dod: [1]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Demande de Max, 27/12/2026 : « je veux une tâche complète pour écrire les tests, je veux vraiment faire ça bien et apprendre correctement ».

Les conversions sont de simples calculs, sans page ni API. Pour chacune, Max écrit d'abord le test, le voit échouer, code la fonction, puis le voit passer. Le menu des unités réutilisera ces fonctions.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Les conversions °C en °F, km/h en mph et mm en pouces ont chacune leurs tests
- [x] #2 Chaque test a été vu en échec avant d'être vu réussi
- [x] #3 Les cas limites sont testés : zéro, valeur négative et arrondi
- [x] #4 Max explique chaque test avec ses mots
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 Décisions, bugs et leçons notés dans docs/, ou rien à noter
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Choix de Max, 27/12/2026 : la vitesse du vent est arrondie à l'entier. Elle n'a pas de test avec une valeur négative, car une vitesse de vent n'est jamais négative.

Les titres des tests sont en français, les noms du code en anglais.
<!-- SECTION:NOTES:END -->
