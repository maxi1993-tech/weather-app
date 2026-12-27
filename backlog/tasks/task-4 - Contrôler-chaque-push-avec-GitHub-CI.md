---
id: TASK-4
title: Contrôler chaque push avec GitHub (CI)
status: To Do
assignee: []
created_date: '2026-12-27T13:06:36Z'
updated_date: '2026-12-27T16:32:57Z'
field_updated_at:
  content: '2026-12-27T16:32:57.068Z'
labels: []
dependencies: []
type: chore
ordinal: 4000
workflow_history:
  - at: '2026-12-27T13:06:37Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Demande de Max, 27/12/2026 : mettre la CI juste après les tests, avant de coder la page. Le contrôle surveille ainsi tout le reste du projet.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 À chaque push, GitHub lance pnpm check et pnpm build
- [ ] #2 Une erreur faite exprès, sur une branche, fait échouer le contrôle
- [ ] #3 Le contrôle réussit sur main
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Décisions, bugs et leçons notés dans docs/, ou rien à noter
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
27/12/2026 : pnpm check contient déjà pnpm build, une seule commande suffit dans la CI.
<!-- SECTION:NOTES:END -->
