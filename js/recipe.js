// ========================================
// GET COCKTAIL FROM URL
// ========================================

const urlParameters = new URLSearchParams(window.location.search);

const cocktailId = urlParameters.get("cocktail") || "negroni";


// ========================================
// FIND THE SELECTED COCKTAIL
// ========================================

const selectedCocktail = cocktailData.find(
    cocktail => cocktail.id === cocktailId
);


// ========================================
// DISPLAY COCKTAIL INFORMATION
// ========================================

function displayRecipe(cocktail) {

    // Page Title

    document.title = `${cocktail.name} | Tom's Mixology`;


    // Cocktail Image

    const recipeImage = document.querySelector(".recipe-image img");

    recipeImage.src = cocktail.image;
    recipeImage.alt = `${cocktail.name} cocktail`;


    // General Information

    document.querySelector(".recipe-title").textContent =
        cocktail.name;

    document.querySelector(".recipe-category").textContent =
        cocktail.category.toUpperCase();

    document.querySelector(".recipe-description").textContent =
        cocktail.description;


    // Ingredients

    const ingredientList = document.querySelector(".ingredient-list");

    ingredientList.replaceChildren();

    cocktail.ingredients.forEach(ingredient => {

        const listItem = document.createElement("li");

        const ingredientName = document.createElement("span");
        ingredientName.textContent = ingredient.name;

        const ingredientAmount = document.createElement("span");
        ingredientAmount.textContent = ingredient.amount;

        listItem.append(ingredientName, ingredientAmount);

        ingredientList.appendChild(listItem);

    });


    // Preparation

    document.querySelector(".recipe-preparation p").textContent =
        cocktail.preparation;


    // Cocktail Specifications

    const specifications = document.querySelectorAll(
        ".recipe-specification p"
    );

    specifications[0].textContent = cocktail.glassware;

    specifications[1].textContent = cocktail.technique;

    specifications[2].textContent = cocktail.garnish;


    // History and Origin

    document.querySelector(".recipe-origin").textContent =
        cocktail.origin.toUpperCase();

    document.querySelector(".recipe-history p:last-child").textContent =
        cocktail.history;


    // Flavor Profile

    const flavorTags = document.querySelector(".flavor-tags");

    flavorTags.replaceChildren();

    cocktail.flavorProfile.forEach(flavor => {

        const flavorTag = document.createElement("span");

        flavorTag.textContent = flavor;

        flavorTags.appendChild(flavorTag);

    });


    // Bartender's Notes

    document.querySelector(
        ".recipe-details .recipe-detail-card:nth-child(3) p"
    ).textContent = cocktail.bartenderNotes;


    // Official IBA Reference

    document.querySelector(".recipe-reference a").href =
        cocktail.ibaLink;

}


// ========================================
// COCKTAIL NOT FOUND
// ========================================

function displayNotFound() {

    document.title = "Cocktail Not Found | Tom's Mixology";

    document.querySelector(".recipe-card").hidden = true;

    document.querySelector(".recipe-details").hidden = true;

    const message = document.createElement("h1");

    message.textContent = "Cocktail not found.";

    document.querySelector(".recipe-page").appendChild(message);

}


// ========================================
// INITIALIZE RECIPE PAGE
// ========================================

if (selectedCocktail) {

    displayRecipe(selectedCocktail);

} else {

    displayNotFound();

}
