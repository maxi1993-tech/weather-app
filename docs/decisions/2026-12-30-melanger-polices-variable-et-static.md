---
title: "Mélanger polices variable et static"
date: "2026-12-30"
status: active
type: decision
tags: [css,performance]
---

# Mélanger polices variable et static

## Contexte

Le guide demande DM Sans en 300, 500, 600, 600 italique et 700, et Bricolage Grotesque en 700. Chaque police existe en variable et en static.

## Solutions envisagées

- Tout en variable : 3 fichiers, 909 Ko.
- Tout en static : 6 fichiers, 369 Ko, mais six blocs `@font-face` au lieu de trois.
- Mélanger les deux : 3 fichiers, 382 Ko.

## Décision

DM Sans normal en variable. DM Sans italique et Bricolage Grotesque en static.

## Raisons

Le guide demande quatre graisses de DM Sans normal. Un seul fichier variable les contient toutes, avec moins de code. L'italique et Bricolage Grotesque n'ont besoin que d'une graisse : le static suffit et pèse moins lourd.

## Conséquences

Si la page n'utilise que deux graisses de DM Sans, le navigateur télécharge quand même toute la police variable.

## Références

- `style-guide.md`
