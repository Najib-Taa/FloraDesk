# FloraDesk - Project Map

## Description

FloraDesk est une application web de gestion d'inventaire pour une pépinière.
Elle permet de gérer les plantes et de consulter la météo d'une ville.

## Technologies

- HTML5
- CSS3
- JavaScript Vanilla ES6+
- Fetch API
- Open-Meteo API
- LocalStorage

## Structure

```text
FloraDesk/
│
├── index.html
├── plants.json
├── PROJECT_MAP.md
├── README.md
├── .gitignore
│
├── assets/
│   ├── fonts/
│   │   └── Mobalys.ttf
│   │
│   └── screenshots/
│       ├── banner.png
│       ├── dashboard.png
│       ├── weather.png
│       ├── inventory.png
│       └── plant-form.png
│
├── css/
│   └── style.css
│
└── js/
    ├── app.js
    ├── inventory.js
    ├── storage.js
    ├── ui.js
    └── weather.js
```

## JavaScript Files

### app.js
Point d'entrée de l'application.
Gère les événements et relie les différents modules.

### inventory.js
Contient les fonctions de gestion des plantes :
- Ajouter
- Modifier
- Supprimer
- Rechercher
- Filtrer
- Trier
- Calculer les KPIs
- Valider les données

### storage.js
Gère la sauvegarde et la récupération des données avec LocalStorage.

### ui.js
Gère l'affichage des plantes et des indicateurs dans le DOM.

### weather.js
Communique avec l'API Open-Meteo pour récupérer les informations météo.

## Data

### plants.json
Contient les données initiales des plantes.

## Interface

### index.html
Contient la structure HTML de l'application.

### css/style.css
Contient les styles et les règles responsive.

## Features

- Dashboard avec trois KPIs
- Inventaire dynamique
- CRUD complet
- Validation des formulaires
- Badge Stock critique
- Recherche
- Filtrage par catégorie
- Tri
- Widget météo
- Gestion des erreurs
- Sauvegarde LocalStorage
- Interface responsive