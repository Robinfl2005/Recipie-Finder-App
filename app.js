
// Grab HTML elements
const searchBtn = document.getElementById("searchBtn");
const ingredientsInput = document.getElementById("ingredients");
const recipeResults = document.getElementById("recipeResults");
const searchMode = document.getElementById("searchMode"); // dropdown/toggle for mode

// Your API Key
const apiKey = "77cdd1e9b4a84ab5b653d6a22bf6eb83"; 

// Add event listener for search button
searchBtn.addEventListener("click", () => {
    const query = ingredientsInput.value.trim(); // user input
    const mode = searchMode.value; // either "dish" or "ingredients"

    if (query) {
        if (mode === "dish") {
            fetchByDish(query);
        } else {
            fetchByIngredients(query);
        }
    } else {
        recipeResults.innerHTML = "<p>Please enter something to search.</p>";
    }
});

// Function to fetch by Dish Name
async function fetchByDish(dish) {
    const apiUrl = `https://api.spoonacular.com/recipes/complexSearch?query=${dish}&number=10&apiKey=${apiKey}`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            displayRecipes(data.results);
        } else {
            recipeResults.innerHTML = "<p>No recipes found for this dish.</p>";
        }
    } catch (error) {
        console.error("Error fetching recipes:", error);
        recipeResults.innerHTML = "<p>Something went wrong. Please try again.</p>";
    }
}

// Function to fetch by Ingredients
async function fetchByIngredients(ingredients) {
    const apiUrl = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=10&apiKey=${apiKey}`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data && data.length > 0) {
            displayRecipes(data);
        } else {
            recipeResults.innerHTML = "<p>No recipes found for these ingredients.</p>";
        }
    } catch (error) {
        console.error("Error fetching recipes:", error);
        recipeResults.innerHTML = "<p>Something went wrong. Please try again.</p>";
    }
}

// Function to display recipes
function displayRecipes(recipes) {
    recipeResults.innerHTML = ""; // clear old results

    recipes.forEach(meal => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");
        card.innerHTML = `
            <img src="${meal.image}" alt="${meal.title}">
            <h3>${meal.title}</h3>
            <button onclick="viewRecipe(${meal.id})">View Recipe</button>
        `;
        recipeResults.appendChild(card);
    });
}

// Function to view full recipe
async function viewRecipe(id) {
    const apiUrl = `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}`;
    try {
        const response = await fetch(apiUrl);
        const meal = await response.json();

        // Show recipe details
        recipeResults.innerHTML = `
            <div class="recipe-card">
                <h2>${meal.title}</h2>
                <img src="${meal.image}" alt="${meal.title}">
                <p><b>Ready in:</b> ${meal.readyInMinutes} mins</p>
                <p><b>Servings:</b> ${meal.servings}</p>
                <h3>Instructions:</h3>
                <p>${meal.instructions || "No instructions available."}</p>
                ${meal.sourceUrl ? `<a href="${meal.sourceUrl}" target="_blank">Full Recipe</a>` : ""}
                <br><br>
                <button onclick="searchBtn.click()">🔙 Back to Results</button>
            </div>
        `;
    } catch (error) {
        console.error("Error fetching recipe details:", error);
        recipeResults.innerHTML = "<p>Unable to load recipe details.</p>";
    }
}
