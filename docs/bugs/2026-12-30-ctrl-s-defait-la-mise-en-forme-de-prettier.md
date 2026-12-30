---
title: "Ctrl+S défait la mise en forme de Prettier"
date: "2026-12-30"
status: done
type: bug
tags: [css,debug]
---

# Ctrl+S défait la mise en forme de Prettier

## Symptôme

La ligne `format("truetype")` changeait de place. Ctrl+S défaisait la mise en forme de `pnpm format`, et `pnpm check` échouait.

## Comment reproduire

Lancer `pnpm format`, puis faire Ctrl+S dans `src/index.css`.

## Résultat attendu

Ctrl+S garde la mise en forme de `pnpm format`.

## Cause réelle

Ctrl+S et `pnpm format` n'utilisaient pas le même outil ni les mêmes réglages. VS Code utilisait son outil CSS intégré, `pnpm format` utilise Prettier.

## Correction

Choisir Prettier pour le CSS et le JSX dans `.vscode/settings.json`. Git ignore ce fichier : il est à recréer sur un autre PC.

## Comment vérifier

Faire Ctrl+S dans `src/index.css`, puis lancer `pnpm check`.

## Ce que j’ai appris

Quand une ligne bouge toute seule, je regarde dans les réglages de VS Code quel outil est utilisé, et je n'en garde qu'un seul.

## Références

- `.prettierrc.json`
