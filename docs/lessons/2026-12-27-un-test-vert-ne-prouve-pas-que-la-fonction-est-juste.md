---
title: "Un test vert ne prouve pas que la fonction est juste"
date: "2026-12-27"
status: active
type: lesson
tags: [tests,javascript]
---

# Un test vert ne prouve pas que la fonction est juste

## Ce que j’ai compris

Avec `Math.ceil`, le test de 21 °C passe, parce que `Math.round` et `Math.ceil` donnent le même résultat. Le test de 24 °C ne passe pas, parce que le résultat est différent : l'un prend l'entier le plus proche, l'autre l'entier supérieur.

## Exemple

| Fonction | 21 °C (69.8) | 24 °C (75.2) |
| --- | --- | --- |
| `Math.round` | 70 | 75 |
| `Math.ceil` | 70 | 76 |

## Pièges

- Avec seulement le test de 21 °C, tous les tests étaient verts alors que la fonction était fausse.
- Pour voir un test échouer, j'avais changé la valeur attendue dans le test. Il faut casser la fonction, pas le test.

## Comment le refaire seul

1. Calculer à la main un cas qui arrondit vers le haut et un cas qui arrondit vers le bas.
2. Écrire un test pour chacun.
3. Casser la fonction exprès et vérifier qu'un test échoue.
4. Réparer la fonction et relancer les tests.

## Références

- `src/utils/convertUnits/convertUnits.test.js`
