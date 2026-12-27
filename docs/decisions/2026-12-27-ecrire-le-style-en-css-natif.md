---
title: "Écrire le style en CSS natif"
date: "2026-12-27"
status: active
type: decision
tags: [css,autonomie]
---

# Écrire le style en CSS natif

## Contexte

Le projet a besoin d'une façon d'écrire ses styles. Sass a déjà servi dans d'autres projets.

## Solutions envisagées

- Sass : déjà connu, mais c'est un paquet de plus à installer.
- CSS natif : aucun outil en plus. Il a maintenant les variables et l'imbrication.

## Décision

CSS natif.

## Raisons

M'entraîner au CSS moderne, sans outil en plus.

## Conséquences

- Les couleurs et les valeurs répétées sont des variables CSS.
- Il n'y a pas de mixins : les media queries s'écrivent en entier.

## Références

- `style-guide.md`
- [Les variables CSS sur MDN](https://developer.mozilla.org/fr/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties)
