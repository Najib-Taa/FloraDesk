
export function renderPlants(plants) {
    const plantList = document.getElementById("plant-list");

    if (plants.length === 0) {
        plantList.innerHTML = `
            <div class="empty-state">
                <h3>Aucune plante trouvée</h3>
                <p>Essayez de modifier votre recherche ou votre filtre.</p>
            </div>
        `;

        return;
    }

    plantList.innerHTML = plants.map(plant => `
        <article class="plant-card">
            <img
                src="${plant.image || ""}"
                alt="${plant.name}"
                onerror="this.style.display='none'"
            >

            <div class="plant-content">
                <h3>${plant.name}</h3>

                <p class="scientific-name">
                    ${plant.scientificName || ""}
                </p>

                <div class="plant-details">
                    <p>
                        Catégorie
                        <strong>${plant.category}</strong>
                    </p>

                    <p>
                        Exposition
                        <strong>${plant.exposition}</strong>
                    </p>

                    <p>
                        Arrosage
                        <strong>${plant.watering || "Non précisé"}</strong>
                    </p>

                    <p>
                        Quantité
                        <strong>${plant.quantity}</strong>
                    </p>

                    <p>
                        Prix
                        <strong>${plant.price} DH</strong>
                    </p>
                </div>

                <span class="${plant.quantity <= 5 ? "stock-warning" : "stock-healthy"}">
                    ${plant.quantity <= 5 ? "Stock critique" : "Stock disponible"}
                </span>

                <div class="plant-actions">
                    <button type="button" data-action="edit" data-id="${plant.id}">
                        Modifier
                    </button>

                    <button type="button" data-action="delete" data-id="${plant.id}">
                        Supprimer
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

export function updateKpis(plants) {
    const references = plants.length;

    const quantity = plants.reduce((total, plant) => {
        return total + Number(plant.quantity);
    }, 0);

    const value = plants.reduce((total, plant) => {
        return total + Number(plant.quantity) * Number(plant.price);
    }, 0);

    document.getElementById("kpi-references").textContent = references;

    document.getElementById("kpi-quantity").textContent = quantity;

    document.getElementById("kpi-value").textContent = value.toFixed(2);
}

export function renderCategories(plants) {
    const categoryFilter = document.getElementById("category-filter");
    const currentCategory = categoryFilter.value;

    const categories = [...new Set(
        plants.map(plant => plant.category)
    )];

    categoryFilter.innerHTML = `
        <option value="">Toutes les catégories</option>
        ${categories.map(category => `
            <option value="${category}">${category}</option>
        `).join("")}
    `;

    categoryFilter.value = currentCategory;
}


// const changeToRed = document.getElementById("RED");
// function returnCategories (plants, categorie) {
//     return plants.filter(categorie, )
// }
