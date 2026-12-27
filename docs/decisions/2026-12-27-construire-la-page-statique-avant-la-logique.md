---
title: "Construire la page statique avant la logique"
date: "2026-12-27"
status: active
type: decision
tags: [react,architecture]
---

# Construire la page statique avant la logique

## Contexte

Il faut découper le challenge en tâches à finir une par une.

## Solutions envisagées

- Par couches : toute la page en HTML et CSS avec des données écrites en dur, puis la logique.
- Par fonctionnalité : une fonction complète, de l'affichage à l'API, puis la suivante.

## Décision

Par couches : la page statique d'abord, composant par composant, puis la logique.

## Raisons

- Commencer petit, par le HTML.
- La recherche a besoin de la demande de météo : on affiche donc d'abord la vraie météo d'une ville fixe.

## Conséquences

- Les tâches 6 à 12 sont statiques, les tâches 13 à 18 ajoutent la logique.
- Les données écrites en dur sont remplacées à la tâche 13.

## Références

- [Penser en React](https://fr.react.dev/learn/thinking-in-react)
- `backlog/tasks/`
