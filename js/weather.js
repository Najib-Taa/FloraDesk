
import { getSavedCity, saveCity } from "./storage.js";

export function initWeather() {
    const weatherForm = document.getElementById("weather-form");
    const cityInput = document.getElementById("weather-city");

    cityInput.value = getSavedCity();

    weatherForm.addEventListener("submit", async event => {
        event.preventDefault();

        const city = cityInput.value.trim();

        if (!city) {
            return;
        }

        saveCity(city);
        await getWeather(city);
    });

    getWeather(cityInput.value);
}

async function getWeather(city) {
    const result = document.getElementById("weather-result");

    result.innerHTML = "<p>Chargement de la météo...</p>";

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;

        const geoResponse = await fetch(geoUrl);

        if (!geoResponse.ok) {
            throw new Error("Erreur de géolocalisation.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Ville introuvable.");
        }

        const location = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,precipitation,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Impossible de récupérer la météo.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        let advice = "Conditions normales : surveillez régulièrement vos plantes.";

        if (current.precipitation > 0) {
            advice = "Risque de pluie : réduisez l'arrosage extérieur.";
        } else if (current.temperature_2m >= 30) {
            advice = "Forte chaleur : surveillez l'hydratation des plantes.";
        } else if (current.temperature_2m <= 5) {
            advice = "Température basse : protégez les plantes sensibles.";
        }

        result.innerHTML = `
            <p><strong>Ville :</strong> ${location.name}</p>
            <p><strong>Température :</strong> ${current.temperature_2m} °C</p>
            <p><strong>Précipitations :</strong> ${current.precipitation} mm</p>
            <p><strong>Vent :</strong> ${current.wind_speed_10m} km/h</p>
            <p><strong>Conseil :</strong> ${advice}</p>
        `;
    } catch (error) {
        result.innerHTML = `
            <p>Erreur : ${error.message}</p>
            <p>Vérifiez la ville ou votre connexion Internet.</p>
        `;
    }
}
