---
title: "Écrire le bon chemin dans un import"
date: "2026-12-27"
status: draft
type: lesson
tags: [javascript,debug]
---

# Écrire le bon chemin dans un import

## Ce que j’ai compris

Avec `./`, Vite cherche dans le dossier du fichier. Avec `../`, il cherche dans le dossier d'avant. Sans rien devant, il cherche un paquet installé.

## Exemple

```jsx
import { StrictMode } from "react"; // un paquet installé
import "./index.css"; // un fichier du même dossier
import logo from "../assets/images/logo.svg"; // un fichier du dossier d'avant
```

## Pièges

- J'avais écrit `import "index.css"`. Vite cherchait un paquet de ce nom, et le build échouait.
- `pnpm lint` passait quand même : seul `pnpm build` voit un import cassé.

## Comment le refaire seul

1. Regarder dans quel dossier est le fichier qui importe.
2. Écrire le chemin à partir de ce dossier.
3. Lancer `pnpm check`, qui contient le build.

## Références

- `src/main.jsx`
