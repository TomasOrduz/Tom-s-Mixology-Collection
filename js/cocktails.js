
// ========================================
// COCKTAIL COLLECTION DATA
// ========================================

const cocktails = [

    {
        name: "Negroni",
        category: "The Unforgettables",
        image: "images/iba/negroni.jpg",
        ingredients: [
            "Gin",
            "Campari",
            "Sweet Vermouth"
        ],
        recipe: "https://iba-world.com/iba-cocktail/negroni/"
    },

    {
        name: "Margarita",
        category: "Contemporary Classics",
        image: "images/iba/margarita.jpg",
        ingredients: [
            "Tequila",
            "Triple Sec",
            "Lime"
        ],
        recipe: "https://iba-world.com/iba-cocktail/margarita/"
    },

    {
        name: "Penicillin",
        category: "New Era Drinks",
        image: "images/iba/penicillin.jpg",
        ingredients: [
            "Scotch",
            "Lemon",
            "Honey",
            "Ginger"
        ],
        recipe: "https://iba-world.com/iba-cocktail/penicillin/"
    }

];


// ========================================
// SELECT HTML ELEMENTS
// ========================================

const cocktailGrid = document.getElementById("cocktail-grid");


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

                    <h2>
                        ${cocktail.name}
                    </h2>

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

}


// ========================================
// INITIALIZE THE COLLECTION
// ========================================

if (cocktailGrid) {

    displayCocktails(cocktails);

}
