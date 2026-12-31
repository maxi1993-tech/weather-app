---
id: TASK-7
title: Ajouter le menu des unités dans le Header
status: In Progress
assignee: []
created_date: '2026-12-26T23:58:26Z'
updated_date: '2026-12-31T18:38:30Z'
field_updated_at:
  status: '2026-12-31T14:39:51.747Z'
  content: '2026-12-31T18:38:30.618Z'
labels: []
dependencies: []
ordinal: 7000
workflow_history:
  - at: '2026-12-26T23:58:26Z'
    status: To Do
  - at: '2026-12-31T14:39:51Z'
    from: To Do
    status: In Progress
---

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Le bouton Units et le menu ouvert de la maquette sont affichés, sans logique
- [ ] #2 Les trois groupes sont présents : température, vent et précipitations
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
Idée de Max, 27/12/2026, à confirmer en codant : le menu des unités est un composant placé dans le Header.

Focus blanc de la maquette, avec un petit écart autour de l'élément : à faire ici, sur le bouton et les choix du menu. Voir design/focus-state.jpg.

Sémantique choisie le 31/12/2026 : un seul composant UnitsMenu, dans Header/UnitsMenu/, avec le bouton et le panneau. button pour Units et Switch to Imperial. Un fieldset et sa legend par groupe. Des input radio dans des label, car un seul choix est possible par groupe, et un name différent par groupe.

Style choisi le 31/12/2026 : le panneau fait 214 px de large sur tous les écrans, car les maquettes mobiles ne le montrent pas ouvert. Le rond natif des radios est retiré avec appearance: none, pas display: none, pour garder le clavier. La coche icon-checkmark.svg montre le choix actif.

État au 31/12/2026 : le HTML, le bouton et le panneau sont faits. Reste à faire : remettre gap: 4px dans units-menu-group, afficher la coche du choix actif, ajouter le survol et le focus, puis vérifier la Definition of Done.
<!-- SECTION:NOTES:END -->
