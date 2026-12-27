---
title: "Choisir ESLint plutôt qu'Oxlint"
date: "2026-12-27"
status: active
type: decision
tags: [javascript,react]
---

# Choisir ESLint plutôt qu'Oxlint

## Contexte

À la création du projet, Vite demande quel linter installer. Un linter lit le code et signale les erreurs probables.

## Solutions envisagées

- Oxlint : très rapide, mais plus récent.
- ESLint : plus ancien et très répandu.

## Décision

ESLint.

## Raisons

Il est plus documenté et plus connu.

## Conséquences

- Les règles sont dans `eslint.config.js`.
- `pnpm lint` contrôle le code.

## Références

- `package.json`
- `eslint.config.js`
