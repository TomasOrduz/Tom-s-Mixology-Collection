
// ========================================
// COCKTAIL COLLECTION DATA
// ========================================

const cocktails = [

    {
        name: "Negroni",
        category: "The Unforgettables",
        image: "images/iba/negroni.jpg",
        ingredients: ["Gin", "Campari", "Sweet Vermouth"],
        recipe: "https://iba-world.com/iba-cocktail/negroni/"
    },

    {
        name: "Margarita",
        category: "Contemporary Classics",
        image: "images/iba/margarita.jpg",
        ingredients: ["Tequila", "Triple Sec", "Lime"],
        recipe: "https://iba-world.com/iba-cocktail/margarita/"
    },

    {
        name: "Penicillin",
        category: "New Era Drinks",
        image: "images/iba/penicillin.jpg",
        ingredients: ["Scotch", "Lemon", "Honey", "Ginger"],
        recipe: "https://iba-world.com/iba-cocktail/penicillin/"
    }

];


// ========================================
// SELECT HTML ELEMENTS
// ========================================

const cocktailGrid = document.getElementById("cocktail-grid");

const searchInput = document.getElementById("cocktail-search");

const filterButtons = document.querySelectorAll(".filter-button[data-category]");

const resultsCount = document.getElementById("results-count");

const noResults = document.getElementById("no-results");

const clearFiltersButton = document.getElementById("clear-filters");


// ========================================
// CURRENT FILTER STATE
// ========================================

let activeCategory = "All Cocktails";


// ========================================
// DISPLAY COCKTAILS FUNCTION
// ========================================

function displayCocktails(cocktailList) {

    cocktailGrid.innerHTML = "";

    cocktailList.forEach(cocktail => {

        cocktailGrid.innerHTML += `

            <article class="cocktail-card">

                <img src="${cocktail.image}"
                     alt="${cocktail.name} cocktail"
                     loading="lazy">

                <div class="cocktail-content">

                    <h2>${cocktail.name}</h2>

                    <p class="cocktail-category">
                        ${cocktail.category}
                    </p>

                    <p class="cocktail-ingredients">
                        ${cocktail.ingredients.join(" · ")}
                    </p>

                    <a href="${cocktail.recipe}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="cocktail-link">
                        View Recipe →
                    </a>

                </div>

            </article>

        `;

    });


    // Update the results counter

    const total = cocktailList.length;

    resultsCount.textContent =
        `${total} ${total === 1 ? "cocktail" : "cocktails"} found`;


    // Show or hide the no results message

    noResults.hidden = total !== 0;

}


// ========================================
// FILTER COCKTAILS FUNCTION
// ========================================

function filterCocktails() {

    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredCocktails = cocktails.filter(cocktail => {

        const matchesCategory =
            activeCategory === "All Cocktails" ||
            cocktail.category === activeCategory;

        const matchesName =
            cocktail.name.toLowerCase().includes(searchTerm);

        const matchesIngredients =
            cocktail.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(searchTerm)
            );

        return matchesCategory &&
               (matchesName || matchesIngredients);

    });

    displayCocktails(filteredCocktails);

}


// ========================================
// UPDATE ACTIVE FILTER BUTTON
// ========================================

function updateActiveButton() {

    filterButtons.forEach(button => {

        const isActive =
            button.dataset.category === activeCategory;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });

}


// ========================================
// SEARCH EVENT
// ========================================

searchInput.addEventListener("input", filterCocktails);


// ========================================
// CATEGORY FILTER EVENTS
// ========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.category;

        updateActiveButton();

        filterCocktails();

    });

});


// ========================================
// CLEAR FILTERS
// ========================================

clearFiltersButton.addEventListener("click", () => {

    searchInput.value = "";

    activeCategory = "All Cocktails";

    updateActiveButton();

    filterCocktails();

    searchInput.focus();

});


// ========================================
// INITIALIZE THE COLLECTION
// ========================================

filterCocktails();
