# Architecture de weather-app

## Besoin et contraintes

Le besoin est dans `spec.md`. Le site utilise React, Vite et du CSS natif.

## Composants et responsabilités

Aucun composant n'est encore créé, à part `src/App.jsx`. Chacun aura son dossier, avec son JSX, son CSS et son test. Exemple prévu :

```text
src/
  components/
    Header/
      Header.jsx
      Header.css
      Header.test.jsx
  utils/
    convertUnits/
      convertUnits.js
      convertUnits.test.js
```

`src/utils/` contient les fonctions sans affichage qui servent à plusieurs composants. `convertUnits.js` existe déjà et convertit la température, le vent et la pluie.

## Parcours d’une donnée

À écrire quand la page affichera les données d'Open-Meteo.

## Compromis et décisions associées

- [Ranger chaque composant dans son dossier](decisions/2026-12-27-ranger-chaque-composant-dans-son-dossier.md)
- [Garder deux décimales pour la pluie en pouces](decisions/2026-12-27-garder-deux-decimales-pour-la-pluie-en-pouces.md)
- [Écrire le style en CSS natif](decisions/2026-12-27-ecrire-le-style-en-css-natif.md)
- [Construire la page statique avant la logique](decisions/2026-12-27-construire-la-page-statique-avant-la-logique.md)

## Comment vérifier le comportement

`pnpm check` lance tous les contrôles, les tests et le build.
