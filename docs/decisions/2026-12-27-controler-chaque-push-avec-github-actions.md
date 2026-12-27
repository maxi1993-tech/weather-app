---
title: "Contrôler chaque push avec GitHub Actions"
date: "2026-12-27"
status: active
type: decision
tags: [git,tests]
---

# Contrôler chaque push avec GitHub Actions

## Contexte

`pnpm check` est lancé à la main sur le PC avant chaque commit. Rien ne garantit qu'il soit lancé à chaque fois.

## Solutions envisagées

- Un hook Git sur le PC : il lance `pnpm check` avant chaque commit.
- GitHub Actions : GitHub lance `pnpm check` à chaque push, sur une machine vide.

## Décision

Utiliser GitHub Actions.

## Raisons

- Pour éviter de l'oublier, et parce que c'est plus déterministe que ma mémoire.
- GitHub part d'une machine vide et peut voir les fichiers manquants.

## Conséquences

- Une erreur est vue après le push. `pnpm check` reste donc utile sur le PC avant chaque commit.
- La version de Node vient de `.nvmrc`. Le fichier `ci.yml` fixe celle de pnpm.

## Références

- `.github/workflows/ci.yml`
- `.nvmrc`
