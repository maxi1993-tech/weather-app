---
title: "Ranger chaque composant dans son dossier"
date: "2026-12-27"
status: active
type: decision
tags: [architecture,composants,react]
---

# Ranger chaque composant dans son dossier

## Contexte

Un composant a plusieurs fichiers : son JSX, son CSS et son test. Il faut choisir où les ranger avant de créer le premier composant.

## Solutions envisagées

- Un dossier par composant, avec tous ses fichiers.
- Un dossier par type de fichier : tous les CSS ensemble, tous les tests ensemble.

## Décision

Un dossier par composant.

## Raisons

Tout trouver vite : quand je travaille sur un composant, tous ses fichiers sont au même endroit.

## Conséquences

- Les dossiers des composants sont dans `src/components/`.
- Ce qui sert à plusieurs composants va dans un dossier commun. Les conversions servent à plusieurs blocs de la page, elles sont donc dans `src/utils/convertUnits/`.
- Le test reste à côté du fichier qu'il teste, même hors d'un composant.

## Références

- `docs/architecture.md`
- `src/utils/convertUnits/`
