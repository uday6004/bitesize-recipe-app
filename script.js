const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const recipeGrid = document.getElementById('recipeGrid');

async function getRecipes(query) {
    recipeGrid.innerHTML = "<p>Loading deliciousness...</p>";
    
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`);
        const data = await response.json();
        displayRecipes(data.meals);
    } catch (error) {
        recipeGrid.innerHTML = "<p>Something went wrong. Try again!</p>";
    }
}

function displayRecipes(meals) {
    recipeGrid.innerHTML = ""; // Clear grid

    if (!meals) {
        recipeGrid.innerHTML = "<p>No recipes found. Try a different ingredient!</p>";
        return;
    }

    meals.forEach(meal => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');
        
        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="recipe-content">
                <h3>${meal.strMeal}</h3>
                <a href="https://www.google.com/search?q=${meal.strMeal}+recipe" target="_blank" class="view-btn">View Full Recipe →</a>
            </div>
        `;
        recipeGrid.appendChild(card);
    });
}

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) getRecipes(query);
});

// Allow "Enter" key to search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});