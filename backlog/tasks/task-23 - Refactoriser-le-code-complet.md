---
id: TASK-23
title: Refactoriser le code complet
status: To Do
assignee: []
created_date: '2026-12-31T13:08:05Z'
updated_date: '2026-12-31T14:39:56Z'
field_updated_at:
  content: '2026-12-31T14:39:56.812Z'
labels: []
dependencies:
  - TASK-19
ordinal: 19500
workflow_history:
  - at: '2026-12-31T13:08:06Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Sur une branche dédiée, Max relit tout le code et simplifie chaque partie qui peut l'être. À faire après les tests de la TASK-19, qui montrent si un comportement change, et avant le contrôle final. Première partie repérée le 31/12/2026 : les trois groupes du menu des unités, à remplacer par un composant avec des props, la légende, le name et les labels des deux choix.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Chaque fichier de src est relu, et les répétitions utiles à factoriser le sont
- [ ] #2 Les trois groupes du menu des unités utilisent le même composant
- [ ] #3 L'affichage et le comportement de la page ne changent pas, et les tests passent
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Décisions, bugs et leçons notés dans docs/, ou rien à noter
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
À harmoniser : la classe container-layout, car les autres classes commencent par le nom du composant, comme units-menu-container.
<!-- SECTION:NOTES:END -->
