---
id: TASK-24
title: Passer les tailles CSS en rem et en variables
status: To Do
assignee: []
created_date: '2026-12-31T14:24:17Z'
labels: []
dependencies:
  - TASK-7
ordinal: 7500
workflow_history:
  - at: '2026-12-31T14:24:18Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Max, 31/12/2026 : il ne veut pas de valeurs en px partout. À faire juste après la TASK-7, pour que les composants suivants utilisent directement les variables. Fichiers concernés : index.css, Layout.css, Header.css et UnitsMenu.css. Le calcul de --fluid garde ses px, car il part de la largeur de l'écran, et une bordure de 1px peut rester en px.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Les espacements et les arrondis qui se répètent sont des variables dans :root
- [ ] #2 Les autres tailles sont en rem, sauf --fluid et les bordures
- [ ] #3 L'affichage ne change pas, à 375 px comme à 1440 px
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Décisions, bugs et leçons notés dans docs/, ou rien à noter
<!-- DOD:END -->
