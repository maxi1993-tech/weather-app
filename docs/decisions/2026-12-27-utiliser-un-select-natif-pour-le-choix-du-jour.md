---
title: "Utiliser un select natif pour le choix du jour"
date: "2026-12-27"
status: active
type: decision
tags: [html,accessibilite]
---

# Utiliser un select natif pour le choix du jour

## Contexte

Dans les prévisions par heure, l'utilisateur choisit le jour affiché.

## Solutions envisagées

- Un `select` natif : simple, utilisable au clavier et lu par les lecteurs d'écran sans code en plus.
- Un bouton avec un menu personnalisé : plus facile à styler, mais l'accessibilité est à coder.

## Décision

Un `select` natif.

## Raisons

Le HTML d'abord : on utilise ce qu'il sait déjà faire avant d'ajouter du code.

## Conséquences

- La liste ouverte peut différer de la maquette.
- On peut le remplacer plus tard si le style l'exige.

## Références

- `design/dropdown-state.jpg`
- [L'élément select sur MDN](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/select)
