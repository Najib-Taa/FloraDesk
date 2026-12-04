const PLANTS_KEY = "floradesk_plants";
const CITY_KEY = "floradesk_city";

export function getSavedPlants() {
    const plants = localStorage.getItem(PLANTS_KEY);

    return plants ? JSON.parse(plants) : null;
}

export function savePlants (plants) {
    localStorage.setItem(PLANTS_KEY, JSON.stringify(plants));
}

export function getSavedCity () {
    return localStorage.getItem(CITY_KEY) || "Casablanca";
}

export function saveCity (city) {
    localStorage.setItem(CITY_KEY, city);
}
