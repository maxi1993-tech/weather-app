# weather-app

## Besoin et utilisateurs

Permettre à une personne de rechercher un lieu, puis de consulter sa météo actuelle et ses prévisions.

## Périmètre et exclusions

L'utilisateur peut :

1. rechercher un lieu dans la barre de recherche ;
2. voir la météo actuelle : température, icône et lieu ;
3. voir la température ressentie, l'humidité, le vent et les précipitations ;
4. voir les prévisions sur 7 jours, avec les températures maximales et minimales et les icônes ;
5. voir les prévisions par heure ;
6. choisir le jour affiché dans les prévisions par heure ;
7. passer des unités métriques aux unités impériales ;
8. choisir séparément l'unité de la température, du vent et des précipitations ;
9. utiliser la page sur toutes les tailles d'écran, à partir de 320 px ;
10. voir les états de survol et de focus des éléments interactifs.

À l'ouverture, avant toute recherche, la page affiche la météo de Berlin, la ville de la maquette, en unités métriques : °C, km/h et mm.

La maquette prévoit aussi le chargement, l'erreur de l'API, la recherche en cours, les suggestions de lieux et l'absence de résultat.

Hors périmètre : les neuf idées de `../backlog/drafts/`, tant que Max n'en fait pas des tâches.

## Résultat observable et vérification

- Première étape : la page statique affiche tous les blocs de la maquette, avec des données écrites en dur.
- À la fin : les dix points fonctionnent avec les données d'Open-Meteo, et le contrôle final est passé.
