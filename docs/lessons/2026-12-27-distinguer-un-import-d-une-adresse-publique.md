---
title: "Distinguer un import d'une adresse publique"
date: "2026-12-27"
status: draft
type: lesson
tags: [html,debug]
---

# Distinguer un import d'une adresse publique

## Ce que j’ai compris

`App.css` est ouvert par Vite pendant le build, alors que le favicon est demandé par le navigateur lui-même quand la page s'affiche.

## Exemple

Si `logo.svg` n'existe pas :

```jsx
// Le build échoue
import logo from './assets/logo.svg'

// Le build passe, mais l'image manque dans la page
<img src="/logo.svg" alt="Weather Now" />
```

## Pièges

- `pnpm lint` et `pnpm build` passaient alors que `index.html` appelait un favicon supprimé.

## Comment le refaire seul

1. Avant de supprimer un fichier, chercher qui l'utilise : `git grep -n "favicon.svg" -- src index.html`.
2. Après, lancer `pnpm build` pour repérer les `import` cassés.
3. Regarder la page, l'onglet et la console dans le navigateur.

## Références

- `index.html`
- `src/App.jsx`
