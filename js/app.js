
import {
    loadPlants,
    getPlants,
    addPlant,
    updatePlant,
    deletePlant
} from "./inventory.js";

import {
    renderPlants,
    updateKpis,
    renderCategories
} from "./ui.js";

import { initWeather } from "./weather.js";

let editingId = null;

const plantForm = document.getElementById("plant-form");
const addButton = document.getElementById("add-plant-button");
const cancelButton = document.getElementById("cancel-form");
const plantList = document.getElementById("plant-list");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");

function displayInventory() {
    const plants = getPlants();

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const sort = sortSelect.value;

    let filteredPlants = plants.filter(plant => {
        const matchesSearch =
            plant.name.toLowerCase().includes(search) ||
            (plant.scientificName || "").toLowerCase().includes(search);

        const matchesCategory =
            category === "" || plant.category === category;

        return matchesSearch && matchesCategory;
    });

    filteredPlants.sort((a, b) => {
        switch (sort) {
            case "all":
                return renderPlants(plants)
            case "name-asc":
                return a.name.localeCompare(b.name);

            case "name-desc":
                return b.name.localeCompare(a.name);

            case "price-asc":
                return a.price - b.price;

            case "price-desc":
                return b.price - a.price;

            case "quantity-asc":
                return a.quantity - b.quantity;

            case "quantity-desc":
                return b.quantity - a.quantity;

            default:
                return 0;
        }
    });

    renderPlants(filteredPlants);
    updateKpis(plants);
    renderCategories(plants);

    document.getElementById("inventory-status").textContent =
        `${filteredPlants.length} plante(s) affichée(s)`;
}

function resetForm() {
    plantForm.reset();
    document.getElementById("plant-id").value = "";
    document.getElementById("form-title").textContent = "Nouvelle plante";
    document.getElementById("form-feedback").textContent = "";
    document.getElementById("name-error").textContent = "";
    document.getElementById("category-error").textContent = "";

    editingId = null;
}

function showForm() {
    plantForm.hidden = false;
    document.getElementById("form-title").textContent =
        editingId ? "Modifier la plante" : "Nouvelle plante";

    plantForm.scrollIntoView({ behavior: "smooth" });
}

function validatePlant() {
    const name = document.getElementById("plant-name").value.trim();
    const category = document.getElementById("plant-category").value;
    const exposition = document.getElementById("plant-exposition").value;
    const quantity = document.getElementById("plant-quantity").value;
    const price = document.getElementById("plant-price").value;
    const image = document.getElementById("plant-image").value.trim();

    const nameError = document.getElementById("name-error");
    const categoryError = document.getElementById("category-error");
    const feedback = document.getElementById("form-feedback");

    nameError.textContent = "";
    categoryError.textContent = "";
    feedback.textContent = "";

    let valid = true;

    const nameRegex = /^[\p{L}\p{M}][\p{L}\p{M}\s'-]{2,}$/u;

    if (!nameRegex.test(name)) {
        nameError.textContent = "Le nom doit contenir au moins 3 caractères.";
        valid = false;
    }

    if (!category) {
        categoryError.textContent = "Choisissez une catégorie.";
        valid = false;
    }

    if (!exposition) {
        feedback.textContent = "Choisissez une exposition.";
        valid = false;
    }

    if (!/^\d+$/.test(quantity)) {
        feedback.textContent = "La quantité doit être un nombre entier positif.";
        valid = false;
    }

    if (!/^\d+(\.\d+)?$/.test(price) || Number(price) <= 0) {
        feedback.textContent = "Le prix doit être un nombre positif.";
        valid = false;
    }

    if (image) {
        try {
            const imageUrl = new URL(image);

            if (!["http:", "https:"].includes(imageUrl.protocol)) {
                throw new Error("URL invalide");
            }
        } catch {
            feedback.textContent = "L'URL de l'image est invalide.";
            valid = false;
        }
    }

    return valid;
}

function getFormData() {
    return {
        name: document.getElementById("plant-name").value.trim(),
        scientificName: document.getElementById("plant-scientific").value.trim(),
        category: document.getElementById("plant-category").value,
        exposition: document.getElementById("plant-exposition").value,
        watering: document.getElementById("plant-watering").value.trim(),
        quantity: Number(document.getElementById("plant-quantity").value),
        price: Number(document.getElementById("plant-price").value),
        image: document.getElementById("plant-image").value.trim()
    };
}

function editPlant(id) {
    const plant = getPlants().find(plant => plant.id === id);

    if (!plant) {
        return;
    }

    editingId = id;

    document.getElementById("plant-id").value = plant.id;
    document.getElementById("plant-name").value = plant.name;
    document.getElementById("plant-scientific").value = plant.scientificName || "";
    document.getElementById("plant-category").value = plant.category;
    document.getElementById("plant-exposition").value = plant.exposition;
    document.getElementById("plant-watering").value = plant.watering || "";
    document.getElementById("plant-quantity").value = plant.quantity;
    document.getElementById("plant-price").value = plant.price;
    document.getElementById("plant-image").value = plant.image || "";

    showForm();
}

function handlePlantActions(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "edit") {
        editPlant(id);
    }

    if (action === "delete") {
        const confirmed = confirm("Voulez-vous vraiment supprimer cette plante ?");

        if (confirmed) {
            deletePlant(id);
            displayInventory();
        }
    }
}

function handleFormSubmit(event) {
    event.preventDefault();

    if (!validatePlant()) {
        return;
    }

    const plantData = getFormData();

    if (editingId) {
        updatePlant(editingId, plantData);
    } else {
        const newPlant = {
            id: crypto.randomUUID
                ? crypto.randomUUID()
                : String(Date.now()),
            ...plantData
        };

        addPlant(newPlant);
    }

    resetForm();
    plantForm.hidden = true;
    displayInventory();
}

async function startApp() {
    try {
        await loadPlants();

        displayInventory();

        initWeather();

        document.getElementById("inventory-status").textContent =
            `${getPlants().length} plante(s) chargée(s)`;
    } catch (error) {
        document.getElementById("inventory-status").textContent =
            "Impossible de charger les plantes. Vérifiez le fichier plants.json.";
    }
}

addButton.addEventListener("click", () => {
    resetForm();
    showForm();
});

cancelButton.addEventListener("click", () => {
    resetForm();
    plantForm.hidden = true;
});

plantForm.addEventListener("submit", handleFormSubmit);

plantList.addEventListener("click", handlePlantActions);

searchInput.addEventListener("input", displayInventory);

categoryFilter.addEventListener("change", displayInventory);

sortSelect.addEventListener("change", displayInventory);

startApp();
