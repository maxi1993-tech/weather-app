# Architecture de weather-app

## Besoin et contraintes

Le besoin est dans `spec.md`. Le site utilise React, Vite et du CSS natif.

## Composants et responsabilités

Chaque composant a son dossier, avec son JSX, son CSS et, si besoin, son test.

```text
src/
  App.jsx
  index.css
  components/
    Layout/
      Layout.jsx
      Layout.css
      Header/
        Header.jsx
        Header.css
        UnitsMenu/
          UnitsMenu.jsx
          UnitsMenu.css
      Footer/
        Footer.jsx
        Footer.css
  utils/
    convertUnits/
      convertUnits.js
      convertUnits.test.js
```

- `App` donne au `Layout` le contenu de la page, dans la prop `children`.
- `Layout` place ce contenu dans le `main`, entre le `Header` et le `Footer`. Il gère aussi les marges et la largeur maximale.
- `Header` affiche le logo et le `UnitsMenu`.
- `UnitsMenu` contient le bouton Units et le panneau des unités. Ils restent ensemble, car le bouton ne sert qu'à ouvrir ce panneau.
- `Footer` affiche l'attribution du challenge.

`Header` et `Footer` sont rangés dans `Layout`, car lui seul les utilise. `UnitsMenu` est dans `Header` pour la même raison.

`src/utils/` contient les fonctions sans affichage qui servent à plusieurs composants. `convertUnits.js` existe déjà et convertit la température, le vent et la pluie.

## Parcours d’une donnée

À écrire quand la page affichera les données d'Open-Meteo.

## Compromis et décisions associées

- [Ranger chaque composant dans son dossier](decisions/2026-12-27-ranger-chaque-composant-dans-son-dossier.md)
- [Garder deux décimales pour la pluie en pouces](decisions/2026-12-27-garder-deux-decimales-pour-la-pluie-en-pouces.md)
- [Écrire le style en CSS natif](decisions/2026-12-27-ecrire-le-style-en-css-natif.md)
- [Construire la page statique avant la logique](decisions/2026-12-27-construire-la-page-statique-avant-la-logique.md)
- [Utiliser une variable fluid pour les tailles fluides](decisions/2026-12-30-utiliser-une-variable-fluid-pour-les-tailles-fluides.md)

## Comment vérifier le comportement

`pnpm check` lance tous les contrôles, les tests et le build.
