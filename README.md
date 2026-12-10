# FloraDesk — Gestion de Pépinière & Météo Agricole

![FloraDesk Banner](assets/screenshots/banner.png)

**FloraDesk** est une application web Front-End responsive dédiée à la gestion intelligente de l'inventaire d'une pépinière. Elle permet de suivre les stocks de plantes, de consulter des indicateurs clés, de gérer les références et de consulter les conditions météorologiques selon la ville sélectionnée.

Le projet est développé en **JavaScript Vanilla (ES6+)**, sans framework JavaScript, et utilise l'API publique **Open-Meteo** pour récupérer les données météorologiques.

---

## Sommaire

- [Présentation du projet](#-présentation-du-projet)
- [Objectifs](#-objectifs)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Architecture du projet](#-architecture-du-projet)
- [Installation et lancement](#-installation-et-lancement)
- [Structure des données](#-structure-des-données)
- [API météorologique](#-api-météorologique)
- [Persistance des données](#-persistance-des-données)
- [Accessibilité et Responsive Design](#-accessibilité-et-responsive-design)
- [Scénarios de test](#-scénarios-de-test)
- [User Stories](#-user-stories)
- [Gestion de projet et Git](#-gestion-de-projet-et-git)
- [Captures d'écran](#-captures-décran)
- [Améliorations possibles](#-améliorations-possibles)
- [Auteur](#-auteur)

---

## Présentation du projet

La pépinière FloraDesk, spécialisée dans la culture de plantes ornementales, aromatiques et fruitières, souhaite digitaliser la gestion quotidienne de son inventaire.

La gestion traditionnelle des stocks sur papier peut entraîner des erreurs de comptage, des ruptures de stock imprévues et des difficultés à organiser l'entretien des plantes selon les conditions climatiques.

FloraDesk répond à ces besoins en proposant une interface centralisée permettant de :

- Consulter et gérer les plantes disponibles dans la pépinière.
- Suivre les quantités et la valeur financière du stock.
- Identifier rapidement les références en stock critique.
- Consulter les conditions météorologiques d'une ville.
- Retrouver facilement une plante grâce à la recherche, aux filtres et au tri.

## Objectifs

Le projet vise à mettre en pratique les compétences suivantes :

1. **Intégration UI & Responsive Design :** créer une interface moderne, sémantique, accessible et adaptée aux mobiles, tablettes et ordinateurs.
2. **JavaScript & DOM :** manipuler dynamiquement les éléments HTML et gérer les données sous forme de tableaux d'objets.
3. **CRUD & Validation :** implémenter les opérations d'ajout, de modification et de suppression avec validation des données par Regex.
4. **Asynchronisme & API :** charger les données JSON et consommer une API externe avec Fetch API, `async` et `await`.
5. **Versioning & Gestion de projet :** organiser le développement avec Git, GitHub et des commits conventionnels.

---

## Fonctionnalités

### 1. Tableau de bord — KPIs

Le tableau de bord présente trois indicateurs calculés dynamiquement à partir des données de l'inventaire :

| Indicateur | Description |
|---|---|
| Total des références | Nombre de plantes enregistrées dans l'inventaire. |
| Quantité totale | Nombre total d'unités disponibles en stock. |
| Valeur de l'inventaire | Valeur financière totale du stock, calculée en DH. |

Les indicateurs sont actualisés après chaque opération sur l'inventaire.

### 2. Widget météo — Open-Meteo

Le widget météorologique permet de rechercher une ville et de consulter les conditions météorologiques actuelles.

Les informations affichées comprennent :

- La ville sélectionnée.
- La température actuelle en °C.
- La vitesse du vent.
- Les précipitations.
- Un conseil simple d'entretien adapté aux conditions météorologiques.

Le système utilise le service de géocodage pour convertir le nom de la ville en coordonnées géographiques, puis récupère les données météorologiques correspondantes.

**Gestion des états :**

- Indicateur de chargement pendant les requêtes.
- Message d'erreur si la ville est introuvable.
- Message d'erreur en cas de problème réseau.
- Affichage des résultats après réception des données.

### 3. Gestion de l'inventaire — CRUD

L'application permet de gérer les références de plantes à travers quatre opérations :

**Create — Ajouter une plante**

Un formulaire permet d'enregistrer une nouvelle plante avec ses informations :

- Nom commun.
- Nom scientifique.
- Catégorie.
- Exposition.
- Fréquence d'arrosage.
- Quantité en stock.
- Prix unitaire.
- URL de l'image (facultative).

**Read — Consulter les plantes**

Les plantes sont initialement chargées depuis le fichier `plants.json`, puis affichées sous forme de cartes dans une grille responsive.

**Update — Modifier une plante**

L'utilisateur peut modifier les informations d'une plante existante. Les changements sont répercutés dans l'inventaire et dans les indicateurs du tableau de bord.

**Delete — Supprimer une plante**

La suppression nécessite une confirmation préalable afin d'éviter les suppressions accidentelles.

### 4. Validation des formulaires — Regex

Les données saisies sont contrôlées afin de garantir leur validité.

| Champ | Règle de validation |
|---|---|
| Nom | Champ obligatoire et format valide. |
| Catégorie | Champ obligatoire. |
| Prix | Nombre strictement positif. |
| Quantité | Nombre entier valide. |
| URL image | Facultative, mais doit respecter le format d'une URL si elle est renseignée. |

Les erreurs sont signalées à l'utilisateur avec des messages explicites.

### 5. Stock critique

Une alerte visuelle est affichée automatiquement lorsqu'une plante possède une quantité inférieure ou égale à 5 unités.

**Condition :**

`quantity <= 5`

Cette fonctionnalité facilite l'identification des références nécessitant un réapprovisionnement.

### 6. Recherche, filtrage et tri

L'inventaire propose plusieurs outils pour retrouver rapidement une plante.

**Recherche dynamique :**
- Recherche par nom commun.
- Recherche par nom scientifique.

**Filtrage :**
- Filtrage par catégorie de plante.

**Tri :**
- Nom : A-Z.
- Nom : Z-A.
- Prix : croissant.
- Prix : décroissant.
- Quantité : croissante.
- Quantité : décroissante.

Un message Empty State est affiché lorsqu'aucune plante ne correspond aux critères de recherche ou de filtrage.

### 7. Persistance avec localStorage

L'application utilise `localStorage` pour conserver les données entre les rechargements de la page.

Les données sauvegardées comprennent :

- L'inventaire des plantes et ses modifications.
- La dernière ville sélectionnée dans le widget météo.

Cette fonctionnalité permet de retrouver les changements effectués lors de la prochaine visite sur le même navigateur.

---

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique de l'application. |
| CSS3 | Mise en page, styles, animations et Responsive Design. |
| JavaScript ES6+ | Logique applicative et manipulation du DOM. |
| Fetch API | Chargement des données JSON et communication avec les API. |
| Open-Meteo API | Récupération des données météorologiques. |
| Geocoding API | Conversion du nom d'une ville en coordonnées géographiques. |
| JSON | Stockage des données initiales des plantes. |
| localStorage | Persistance locale des données. |
| Git | Gestion des versions du code. |
| GitHub | Hébergement du dépôt et collaboration. |

**Aucun framework JavaScript n'est utilisé.** Le projet repose exclusivement sur JavaScript Vanilla (ES6+).

---

## Architecture du projet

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

### Rôle des fichiers

| Fichier | Responsabilité |
|---|---|
| `index.html` | Structure principale de l'application. |
| `plants.json` | Données initiales des plantes. |
| `css/style.css` | Styles et mise en page responsive. |
| `js/app.js` | Initialisation de l'application et coordination des fonctionnalités. |
| `js/inventory.js` | Gestion des données et opérations CRUD. |
| `js/storage.js` | Sauvegarde et récupération des données avec localStorage. |
| `js/ui.js` | Affichage dynamique des plantes et mise à jour des KPIs. |
| `js/weather.js` | Gestion du widget météo et communication avec Open-Meteo. |
| `PROJECT_MAP.md` | Documentation de l'organisation du projet. |
| `.gitignore` | Fichiers exclus du suivi Git. |

---

## Installation et lancement

### Prérequis

Avant de lancer le projet, il faut disposer de :

- Un navigateur web moderne (Chrome, Firefox, Edge...).
- Visual Studio Code ou un éditeur de code équivalent.
- L'extension Live Server pour Visual Studio Code, ou un serveur HTTP local équivalent.
- Git (facultatif pour consulter le projet, nécessaire pour contribuer).

### 1. Cloner le dépôt

```bash
git clone URL_DU_DEPOT_GITHUB
```

Remplacer `URL_DU_DEPOT_GITHUB` par l'URL réelle du dépôt.

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Ouvrir le projet

Ouvrir le dossier `FloraDesk` dans Visual Studio Code.

### 4. Lancer l'application

Avec l'extension Live Server :

1. Ouvrir le fichier `index.html`.
2. Faire un clic droit dans l'éditeur.
3. Sélectionner **Open with Live Server**.
4. L'application s'ouvre dans le navigateur.

**Important :** il est recommandé d'utiliser un serveur local plutôt que d'ouvrir directement `index.html` avec `file://`, car l'application utilise des modules JavaScript et charge un fichier JSON avec Fetch API.

Aucune installation de dépendances ou commande `npm install` n'est nécessaire.

---

## Structure des données

Les données initiales sont stockées dans le fichier `plants.json`.

Chaque plante est représentée par un objet JavaScript contenant les propriétés suivantes :

| Propriété | Type | Description |
|---|---|---|
| `id` | Number ou String | Identifiant unique de la plante. |
| `name` | String | Nom commun. |
| `scientificName` | String | Nom scientifique. |
| `category` | String | Catégorie de la plante. |
| `exposition` | String | Exposition recommandée. |
| `watering` | String | Informations sur l'arrosage. |
| `quantity` | Number | Quantité disponible en stock. |
| `price` | Number | Prix unitaire en DH. |
| `image` | String | URL de l'image. |

Exemple de structure :

```json
{
  "plants": [
    {
      "id": 1,
      "name": "Menthe Verte",
      "scientificName": "Mentha spicata",
      "category": "Aromatique",
      "exposition": "Soleil",
      "watering": "Régulier",
      "quantity": 8,
      "price": 15,
      "image": "URL_DE_L_IMAGE"
    }
  ]
}
```

---

## API météorologique

FloraDesk utilise les services publics d'Open-Meteo.

Aucune clé API n'est nécessaire pour les services utilisés dans ce projet.

**1. Geocoding API**

Permet de rechercher une ville et de récupérer ses coordonnées géographiques.

Documentation : https://open-meteo.com/en/docs/geocoding-api

**2. Weather Forecast API**

Permet de récupérer les données météorologiques à partir de la latitude et de la longitude.

Documentation : https://open-meteo.com/en/docs

Le fonctionnement général est le suivant :

1. L'utilisateur saisit le nom d'une ville.
2. L'application envoie une requête à l'API de géocodage.
3. Les coordonnées géographiques sont récupérées.
4. L'application interroge l'API météo.
5. Les données reçues sont affichées dans le widget.

---

## Persistance des données

Le projet utilise le stockage local du navigateur (`localStorage`) pour conserver les modifications de l'inventaire et la dernière ville météo sélectionnée.

Les données sont enregistrées sous les clés suivantes :

| Clé | Contenu |
|---|---|
| `floradesk_plants` | Tableau des plantes sauvegardé au format JSON. |
| `floradesk_city` | Dernière ville sélectionnée. |

La persistance est locale au navigateur utilisé. Elle ne constitue pas une base de données distante et ne synchronise pas les données entre plusieurs appareils.

---

## Accessibilité et Responsive Design

L'interface est conçue pour être utilisable sur différentes tailles d'écran.

**Points pris en compte :**

- Utilisation des balises HTML5 sémantiques.
- Association des labels aux champs de formulaire avec `for` et `id`.
- Utilisation des attributs ARIA appropriés.
- Navigation au clavier avec la touche Tab.
- Mise en page avec Flexbox et CSS Grid.
- Adaptation de l'interface aux écrans mobiles, tablettes et ordinateurs.

**Résolutions de référence pour les tests :**

| Appareil | Largeur |
|---|---:|
| Mobile | 375px |
| Tablette | 768px |
| Desktop | 1440px |

---

## Scénarios de test

Les scénarios suivants permettent de vérifier les principales exigences fonctionnelles du projet.

| N° | Test | Résultat attendu |
|---|---|---|
| 1 | Ouvrir l'application | Chargement des plantes depuis `plants.json` ou récupération des données sauvegardées. |
| 2 | Afficher le Dashboard | Calcul correct des trois KPIs. |
| 3 | Saisir un nom vide | Blocage de la soumission et affichage d'une erreur. |
| 4 | Saisir un prix négatif (-20) | Refus de la valeur. |
| 5 | Saisir une quantité invalide (`abc`) | Refus de la valeur. |
| 6 | Ajouter Menthe Verte, prix 15 DH, quantité 8 | Ajout de la plante et mise à jour des KPIs. |
| 7 | Modifier sa quantité à 4 | Affichage immédiat du badge « Stock critique ». |
| 8 | Supprimer une plante et annuler | La plante reste dans l'inventaire. |
| 9 | Supprimer une plante et confirmer | La plante est retirée de l'inventaire. |
| 10 | Changer la ville d'Agadir à Berkane | Affichage du loader puis des nouvelles données météo. |
| 11 | Activer le mode Offline et relancer la météo | Affichage d'un message d'erreur sans blocage de l'application. |
| 12 | Rechercher `xyz123` | Affichage de l'Empty State. |
| 13 | Filtrer par catégorie et trier par prix décroissant | Affichage des résultats dans l'ordre attendu. |
| 14 | Tester la navigation clavier | Navigation possible dans les formulaires et les éléments interactifs. |
| 15 | Tester les résolutions 375px, 768px et 1440px | Interface adaptée aux différentes tailles d'écran. |

---

## User Stories

Le projet s'appuie sur les User Stories définies dans le brief.

| ID | User Story | Objectif |
|---|---|---|
| US-01 | Interface claire, responsive et accessible. | Gérer le stock depuis différents appareils. |
| US-02 | Consulter et ajouter des plantes avec validation. | Enregistrer les nouveaux arrivages sans erreurs. |
| US-03 | Modifier les informations d'une plante. | Maintenir l'inventaire à jour. |
| US-04 | Supprimer une plante après confirmation. | Éviter les suppressions accidentelles. |
| US-05 | Consulter les KPIs et les stocks critiques. | Suivre la valeur du stock et anticiper les réapprovisionnements. |
| US-06 | Consulter la météo selon la ville sélectionnée. | Adapter l'entretien aux conditions climatiques. |
| US-07 | Rechercher, filtrer et trier les plantes. | Retrouver rapidement une référence. |
| US-08 | Afficher des messages d'erreur et des états vides. | Comprendre l'état de l'application. |

---

## Gestion de projet et Git

Le versioning du projet est réalisé avec Git et GitHub.

Les commits suivent la convention **Conventional Commits** afin de conserver un historique clair et organisé.

Exemples :

```bash
feat: add plant inventory management
fix: correct plant form validation
style: improve responsive layout
refactor: separate inventory logic from UI
docs: update project documentation
```

Le suivi des fonctionnalités et des tâches est organisé avec un tableau de gestion de projet.

**Dépôt GitHub :** https://github.com/Najib-Taa/FloraDesk

**GitHub Projects :** https://github.com/users/Najib-Taa/projects/4

**GitHub Pages :** https://najib-taa.github.io/FloraDesk/

---

## Captures d'écran

Cette section présente les principales interfaces de FloraDesk.

### 1. Dashboard

![Dashboard](assets/screenshots/dashboard.png)

*Vue générale du tableau de bord et des indicateurs clés.*

### 2. Widget météo

![Weather Widget](assets/screenshots/weather.png)

*Consultation des conditions météorologiques selon la ville sélectionnée.*

### 3. Gestion de l'inventaire

![Inventory](assets/screenshots/inventory.png)

*Affichage des plantes sous forme de cartes et identification des stocks critiques.*

### 4. Formulaire d'ajout et de modification

![Plant Form](assets/screenshots/plant-form.png)

*Gestion des informations d'une plante et validation des champs.*

---

## Auteur

**Nom :** Najib

**Formation :** YouCode

**Projet :** FloraDesk — Gestion de Pépinière & Météo Agricole

**Année :** 2026–2027

**Slides :** https://canva.link/jdciw08dfuw5z69

