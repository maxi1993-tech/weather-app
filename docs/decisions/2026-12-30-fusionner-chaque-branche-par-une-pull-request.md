---
title: "Fusionner chaque branche par une pull request"
date: "2026-12-30"
status: active
type: decision
tags: [git,documentation]
---

# Fusionner chaque branche par une pull request

## Contexte

Jusqu'ici, les branches étaient fusionnées sur le PC, avec `git merge --no-ff`. L'idée de la pull request a été proposée pendant une séance.

## Solutions envisagées

- Fusionner sur le PC.
- Fusionner par une pull request sur GitHub.

## Décision

Une pull request par branche, relue avant la fusion, avec une CI verte.

## Raisons

- Cela se fait en entreprise.
- La pull request montre l'état de la CI avant la fusion.

## Conséquences

- Sur GitHub, le choix est « Create a merge commit », pour garder un commit de fusion par branche.
- Après la fusion, `main` est mise à jour sur le PC avec `git pull`.

## Références

- [Garder un commit de fusion par branche](../decisions/2026-12-27-garder-un-commit-de-fusion-par-branche.md)
