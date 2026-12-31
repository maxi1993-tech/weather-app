---
id: TASK-18
title: Activer le changement d'unités
status: To Do
assignee: []
created_date: '2026-12-27T00:14:18Z'
updated_date: '2026-12-31T14:39:54Z'
field_updated_at:
  content: '2026-12-31T14:39:54.255Z'
labels: []
dependencies: []
ordinal: 18000
workflow_history:
  - at: '2026-12-27T00:14:19Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Maquettes : design/dropdown-state.jpg et les versions imperial.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Le menu bascule entre métrique et impérial
- [ ] #2 Température, vent et précipitations se changent aussi séparément
- [ ] #3 Le menu s'ouvre et se ferme, à la souris et au clavier
- [ ] #4 Les choix actifs sont cochés
- [ ] #5 Le premier bouton passe de Switch to Imperial à Switch to Metric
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Choix de Max, 27/12/2026 : la pluie en pouces s'affiche toujours avec deux décimales. mmToInches rend 0.2, la page affiche 0.20.

Idée de Max, 31/12/2026, à confirmer en codant : un état isOpen à false au départ, inversé au clic avec setIsOpen((prev) => !prev). Le bouton Units annonce l'état avec aria-expanded, et aria-controls peut le relier au panneau.
<!-- SECTION:NOTES:END -->
