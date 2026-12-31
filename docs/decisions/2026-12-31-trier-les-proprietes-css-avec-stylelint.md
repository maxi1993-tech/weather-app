---
title: "Trier les propriétés CSS avec Stylelint"
date: "2026-12-31"
status: active
type: decision
tags: [css,tests]
---

# Trier les propriétés CSS avec Stylelint

## Contexte

Dans le CSS du menu des unités, les propriétés n'étaient pas bien rangées.

## Solutions envisagées

- Les ranger à la main : il faut y penser à chaque règle.
- Les faire ranger par Stylelint, déjà installé dans le projet.

## Décision

Ajouter `stylelint-order` et `stylelint-config-recess-order`.

## Raisons

- Le tri devient automatique, avec `pnpm lint:css --fix`.
- L'ordre Recess est celui déjà suivi : position, disposition, dimensions, espacements, texte, apparence.

## Conséquences

- `pnpm check` et la CI refusent un CSS mal rangé.
- Après un tri, relire le `git diff` : l'ordre compte quand deux propriétés se recouvrent, comme `padding` et `padding-top`.

## Références

- `.stylelintrc.json`
- [stylelint-config-recess-order](https://www.npmjs.com/package/stylelint-config-recess-order)
