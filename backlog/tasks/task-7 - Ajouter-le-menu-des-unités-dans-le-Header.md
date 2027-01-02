---
id: TASK-7
title: Ajouter le menu des unités dans le Header
status: Done
assignee: []
created_date: '2026-12-26T23:58:26Z'
updated_date: '2027-01-02T16:45:27Z'
field_updated_at:
  status: '2027-01-02T16:45:27.676Z'
  content: '2027-01-02T16:45:27.676Z'
labels: []
dependencies: []
ordinal: 7000
workflow_history:
  - at: '2026-12-26T23:58:26Z'
    status: To Do
  - at: '2026-12-31T14:39:51Z'
    from: To Do
    status: In Progress
  - at: '2027-01-02T16:45:27Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2], dod: [1, 2, 3, 4, 5, 6]}
---

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Le bouton Units et le menu ouvert de la maquette sont affichés, sans logique
- [x] #2 Les trois groupes sont présents : température, vent et précipitations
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
Idée de Max, 27/12/2026, confirmée : le menu des unités est un composant placé dans le Header.

Sémantique choisie le 31/12/2026 : un seul composant UnitsMenu, dans Header/UnitsMenu/, avec le bouton et le panneau. button pour Units et Switch to Imperial. Un fieldset et sa legend par groupe. Des input radio dans des label, car un seul choix est possible par groupe, et un name différent par groupe.

Style choisi le 31/12/2026 : le panneau fait 214 px de large sur tous les écrans, car les maquettes mobiles ne le montrent pas ouvert. Le rond natif des radios est retiré avec appearance: none, pas display: none, pour garder le clavier. La coche icon-checkmark.svg montre le choix actif.

Terminé le 02/01/2027. La coche est une image de fond CSS, car elle est décorative. Le survol et le focus blanc sont faits sur le bouton, Switch to Imperial et les choix. Le contour des choix est sur le label : voir la fiche de bug du 2027-01-02 dans docs/bugs/.
<!-- SECTION:NOTES:END -->
