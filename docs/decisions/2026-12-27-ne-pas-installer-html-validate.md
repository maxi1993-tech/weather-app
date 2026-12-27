---
title: "Ne pas installer html-validate"
date: "2026-12-27"
status: active
type: decision
tags: [html,tests]
---

# Ne pas installer html-validate

## Contexte

La tâche 2 prévoyait html-validate parmi les outils de qualité.

## Solutions envisagées

- L'installer : il contrôle `index.html` à chaque `pnpm check`.
- S'en passer : le HTML est contrôlé à la fin, sur la page affichée.

## Décision

Ne pas l'installer.

## Raisons

Il lit des fichiers `.html`, pas du JSX. Le contenu de la page est dans les `.jsx`, donc il ne verrait aucun composant.

## Conséquences

- Le HTML complet est contrôlé avec le validateur W3C et axe, à la tâche 20.
- Le projet n'a ni `.htmlvalidate.json` ni commande `lint:html`.

## Références

- `index.html`
- `package.json`
