---
title: "Garder un commit de fusion par branche"
date: "2026-12-27"
status: active
type: decision
tags: [git,documentation]
---

# Garder un commit de fusion par branche

## Contexte

Une fois une tâche finie, sa branche est fusionnée dans `main`. Git peut le faire de deux façons.

## Solutions envisagées

- Avec un commit de fusion : l'historique montre que les commits venaient d'une même branche.
- Sans commit de fusion : les commits se suivent dans `main`. L'historique est plus simple, mais la branche ne se voit plus.

## Décision

Avec un commit de fusion.

## Raisons

On voit quels commits font partie de la même tâche.

## Conséquences

- La commande est `git merge --no-ff`, suivie du nom de la branche.
- Chaque branche fusionnée ajoute un commit de plus dans `main`.

## Références

- Première fusion : `e4217bf`
