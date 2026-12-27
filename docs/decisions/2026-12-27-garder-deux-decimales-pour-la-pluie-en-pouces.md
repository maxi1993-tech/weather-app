---
title: "Garder deux décimales pour la pluie en pouces"
date: "2026-12-27"
status: active
type: decision
tags: [javascript,donnees]
---

# Garder deux décimales pour la pluie en pouces

## Contexte

La température et le vent sont arrondis à l'entier le plus proche. Pour 1 mm de pluie, la personne verrait 0 pouce, et c'est faux.

## Solutions envisagées

- L'entier le plus proche : 1 mm donne 0.
- Une décimale : 1 mm donne 0.0.
- Deux décimales : 1 mm donne 0.04.

## Décision

Deux décimales.

## Raisons

Avec 0 ou 0.0, la personne croit qu'il ne pleut pas. Avec 0.04, elle voit qu'il pleut un peu.

## Conséquences

- La pluie n'a pas le même arrondi que la température et le vent.
- La fonction rend un nombre, sans zéro inutile à la fin : 5 mm donne 0.2.
- La page affiche toujours deux décimales, donc 0.20. Cette mise en forme se fait à l'affichage, dans la TASK-18.

## Références

- `src/utils/convertUnits/convertUnits.js`
- `src/utils/convertUnits/convertUnits.test.js`
