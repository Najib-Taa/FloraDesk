
import { getSavedPlants, savePlants } from "./storage.js";

let plants = [];

export async function loadPlants() {
    const savedPlants = getSavedPlants();

    if (savedPlants) {
        plants = savedPlants;
        return plants;
    }

    const response = await fetch("./plants.json");

    if (!response.ok) {
        throw new Error("Impossible de charger les plantes.");
    }

    const data = await response.json();

    plants = data.plants;
    savePlants(plants);

    return plants;
}

export function getPlants() {
    return plants;
}

export function addPlant(plant) {
    plants.push(plant);
    savePlants(plants);
}

export function updatePlant(id, updatedPlant) {
    plants = plants.map(plant => {
        if (plant.id === id) {
            return { ...plant, ...updatedPlant };
        }

        return plant;
    });

    savePlants(plants);
}

export function deletePlant(id) {
    plants = plants.filter(plant => plant.id !== id);
    savePlants(plants);
}
