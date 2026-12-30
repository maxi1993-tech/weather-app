---
title: "Utiliser une variable fluid pour les tailles fluides"
date: "2026-12-30"
status: active
type: decision
tags: [css,responsive]
---

# Utiliser une variable fluid pour les tailles fluides

## Contexte

Les marges et le logo grandissent entre la maquette mobile, à 375 px, et la maquette desktop, à 1440 px. Il faut un moyen simple d'écrire ces tailles, sans Sass.

## Solutions envisagées

- Écrire chaque `clamp()` avec un résultat déjà calculé : les mesures de la maquette ne se voient plus.
- Utiliser `@function`, la fonction native du CSS : tous les navigateurs ne la gèrent pas encore.
- Utiliser une variable `--fluid` dans `:root`.

## Décision

La variable `--fluid`, avec la forme `clamp(min, min + écart * var(--fluid), max)`.

## Raisons

- Le calcul de l'interpolation est écrit une seule fois.
- Les mesures de la maquette restent lisibles dans le code.

## Conséquences

- `--fluid` vaut `0px` à 375 px de large et `1px` à 1440 px.
- `clamp()` reste nécessaire pour bloquer la taille en dehors de ces deux largeurs.
- Pour les textes, le minimum et le maximum s'écrivent en `rem`.

## Références

- `src/index.css`
- [@function sur Can I use](https://caniuse.com/mdn-css_at-rules_function)
