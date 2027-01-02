---
title: "Le focus clavier ne se voit pas sur un radio redessiné"
date: "2027-01-02"
status: done
type: bug
tags: [accessibilite,css]
---

# Le focus clavier ne se voit pas sur un radio redessiné

## Symptôme

Avec Tab, le contour se voyait sur le bouton Units, mais pas sur « Celsius ». Le clavier marchait, sans montrer où l'on était.

## Comment reproduire

Retirer la règle `.units-menu-option:has(:focus-visible)`, puis aller sur « Celsius » avec Tab.

## Résultat attendu

Un contour blanc entoure le choix qui a le focus, comme dans `design/focus-state.jpg`.

## Cause réelle

L'élément qui reçoit le focus est le radio. Avec `appearance: none`, il n'est plus visible : il mesure 0 sur 0 pixel. Son contour entoure donc un élément sans taille.

## Correction

Mettre le contour sur le `label`, qui n'a pas `appearance: none` et reste visible, avec `.units-menu-option:has(:focus-visible)`.

## Comment vérifier

Parcourir le menu avec Tab, puis avec les flèches dans un groupe. Le contour blanc suit chaque choix.

## Ce que j’ai appris

L'élément qui a le focus n'est pas toujours celui que l'on voit. Quand je redessine un radio ou une case, je teste au clavier et je mets le contour sur l'élément visible.

## Références

- `src/components/Layout/Header/UnitsMenu/UnitsMenu.css`
- <https://developer.mozilla.org/fr/docs/Web/CSS/:focus-visible>
