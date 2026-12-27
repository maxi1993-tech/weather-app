---
title: "Protéger les secrets avant le premier oubli"
date: "2026-12-27"
status: draft
type: lesson
tags: [git,securite]
---

# Protéger les secrets avant le premier oubli

## Ce que j’ai compris

J'ignore `.env` dès le début, au cas où j'en ajoute un et que j'oublie. Le `!` annule une règle : Git n'ignore pas `.env.example`.

## Exemple

```gitignore
.env
.env.*
!.env.example
```

## Pièges

- Vite a remplacé le `.gitignore` de départ, et `.env` n'était plus ignoré.
- Un secret envoyé reste dans l'historique, même si le fichier est supprimé ensuite.

## Comment le refaire seul

Après un générateur, relire `git status` et `.gitignore` avant le premier `git add`.

## Références

- `.gitignore`
