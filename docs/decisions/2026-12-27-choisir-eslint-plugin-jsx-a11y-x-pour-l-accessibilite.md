---
title: "Choisir eslint-plugin-jsx-a11y-x pour l'accessibilité"
date: "2026-12-27"
status: active
type: decision
tags: [accessibilite,react]
---

# Choisir eslint-plugin-jsx-a11y-x pour l'accessibilité

## Contexte

Le HTML de la page est écrit en JSX. Il faut un outil qui y repère les oublis d'accessibilité.

## Solutions envisagées

- `eslint-plugin-jsx-a11y` : très utilisé, mais il accepte ESLint jusqu'à la version 9. Le projet a la version 10.
- `eslint-plugin-jsx-a11y-x` : plus jeune et moins utilisé, mais il accepte ESLint 10.
- Aucun outil : tout contrôler à la fin.

## Décision

`eslint-plugin-jsx-a11y-x`.

## Raisons

Il signale un oubli pendant l'écriture du code, par exemple une image sans `alt`.

## Conséquences

- La version est fixée à 0.2.1, car une version 0.x peut changer ses réglages.
- Il ne voit pas tout : NVDA et axe restent prévus à la tâche 20.

## Références

- `eslint.config.js`
- `package.json`
