---
title: "Dessiner la coche du menu en CSS"
date: "2027-01-02"
status: active
type: decision
tags: [css,accessibilite]
---

# Dessiner la coche du menu en CSS

## Contexte

Dans le menu des unités, une coche montre le choix actif de chaque groupe. Elle doit suivre le clic, sans JavaScript.

## Solutions envisagées

- Une balise `<img>` dans chaque `label`, cachée ou montrée en CSS.
- Une image de fond en CSS, sur le `label` qui contient le radio coché.

## Décision

L'image de fond, avec `.units-menu-option:has(:checked)`.

## Raisons

- La coche est décorative : le radio annonce déjà « coché » au lecteur d'écran.
- Une seule règle CSS sert aux six choix, sans toucher au JSX.

## Conséquences

- La coche suit le radio coché sans code en plus.
- Sa couleur est celle du fichier SVG. Pour la changer, il faut modifier ce fichier.

## Références

- `src/components/Layout/Header/UnitsMenu/UnitsMenu.css`
- <https://developer.mozilla.org/fr/docs/Web/CSS/:has>
