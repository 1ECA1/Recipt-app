


// const meals = document.getElementById("meals");
// const favoriteContainer = document.getElementById("fav-meals");

// const searchTerm = document.getElementById("search-term");
// const searchBtn = document.getElementById("search");

// const mealPopup = document.getElementById("meal-popup");
// const mealInfoEl = document.getElementById("meal-info");
// const popupCloseBtn = document.getElementById("close-popup");

// getRandomMeal();
// fetchFavMeals();

// async function getRandomMeal() {
//     const resp = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
//     const respData = await resp.json();
//     const randomMeal = respData.meals[0];

//     addMeal(randomMeal, true);
// }

// async function getMealById(id) {
//     const resp = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id);
//     const respData = await resp.json();
//     return respData.meals[0];
// }

// async function getMealsBySearch(term) {
//     const resp = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
//     const respData = await resp.json();
//     return respData.meals || [];
// }


// // async function getMealsBySearch(term) {
// //     const resp = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + term);

// //     const respData = await resp.json();
// //     const meals = await respData.meals[0];

// //     return meals;
// // }

// function addMeal(mealData, random = false) {
//     const meal = document.createElement("div");
//     meal.classList.add("meal");

//     meal.innerHTML = `
//         <div class="meal-header">
//             ${random ? `<span class="random">Random Recipe</span>` : ""}
//             <img src="${mealData.strMealThumb}" alt="${mealData.strMeal}" />
//         </div>
//         <div class="meal-body">
//             <h4>${mealData.strMeal}</h4>
//             <button class="fav-btn ${isMealInLS(mealData.idMeal) ? "active" : ""}">
//                 <i class="fas fa-heart"></i>
//             </button>
//         </div>
//     `;

//     const btn = meal.querySelector(".fav-btn");

//     btn.addEventListener("click", () => {
//         if (btn.classList.contains("active")) {
//             removeMealLS(mealData.idMeal);
//             btn.classList.remove("active");
//         } else {
//             addMealLS(mealData.idMeal);
//             btn.classList.add("active");
//         }
//         fetchFavMeals(); // re-sync favorites
//     });

//     meal.addEventListener("click", () => {
//         showMealInfo(mealData);
//         });

//     meals.appendChild(meal);
// }



// function addMealLS(mealId) {
//     const mealIds = getMealsLS();
//     if (!mealIds.includes(mealId)) {
//         localStorage.setItem("mealIds", JSON.stringify([...mealIds, mealId]));
//     }
// }

// function removeMealLS(mealId) {
//     const mealIds = getMealsLS();
//     localStorage.setItem("mealIds", JSON.stringify(mealIds.filter((id) => id !== mealId)));
// }

// function getMealsLS() {
//     const mealIds = JSON.parse(localStorage.getItem("mealIds"));
//     return mealIds === null ? [] : mealIds;
// }

// function isMealInLS(mealId) {
//     const mealIds = getMealsLS();
//     return mealIds.includes(mealId);
// }

// async function fetchFavMeals() {
//     favoriteContainer.innerHTML = ""; // ✅ Clear previous favorites first

//     const mealIds = getMealsLS();

//     for (let i = 0; i < mealIds.length; i++) {
//         const meal = await getMealById(mealIds[i]);
//         addMealFav(meal);
//     }
// }

// function addMealFav(mealData) {
//     const favMeal = document.createElement("li");

//     favMeal.innerHTML = `
//         <img src="${mealData.strMealThumb}" alt="${mealData.strMeal}" />
//         <span>${mealData.strMeal}</span>
//         <button class="clear"><i class="fas fa-window-close"></i></button>
//     `;

//     const btn = favMeal.querySelector(".clear");

//     btn.addEventListener("click", () => {
//         removeMealLS(mealData.idMeal);
//         favMeal.remove(); // ✅ Remove from DOM directly (no duplicates)
//         updateActiveHearts();
//     });

//     favoriteContainer.appendChild(favMeal);
// }



// function updateMealPopup(mealData) {
//     // update meal info 
//     mealInfoEl.innerHTML = "";
//     const mealEl = document.createElement("div");

//     mealEl.innerHTML = `
//     <h1>${mealData.strMeal}</h1>
//      <img 
//      src="${mealData.strMealThumb}" alt="">
//         </div>
//             <div>
//                 <p>${mealData.strInstructions}</p>
                    
                    
//                     `
//     mealInfoEl.appendChild(mealEl);

// // show meal details in popup
//     mealPopup.classList.remove("hidden");
// }

// searchBtn.addEventListener("click", async () => {
//     const search = searchTerm.value.trim();
//     if (!search) return;

//     meals.innerHTML = ""; // 🧹 Clear previous search results

//     const mealList = await getMealsBySearch(search);
//     if (mealList.length === 0) {
//         meals.innerHTML = "<p>No meals found. Try another keyword.</p>";
//         return;
//     }

//     mealList.forEach((meal) => {
//         addMeal(meal);
//     });
// });

// // searchBtn.addEventListener("click", async() => {
// //     const search = searchTerm.value;
// //    const meals = await getMealsBySearch(search);

// //    meals.forEach((meal) => {
// //     addMeal(meal);
// // })
// // });



// function updateActiveHearts() {
//     // Optional: update heart icons in meal list
//     const favButtons = document.querySelectorAll(".fav-btn");
//     favButtons.forEach(btn => {
//         const mealName = btn.parentElement.querySelector("h4").innerText;
//         const mealCard = btn.closest(".meal");
//         const img = mealCard.querySelector("img").src;

//         if (isMealInLS(getMealIdFromImgSrc(img))) {
//             btn.classList.add("active");
//         } else {
//             btn.classList.remove("active");
//         }
//     });
// }

// // Optional: Get meal ID from image src if needed (depending on how meals are stored/displayed)
// function getMealIdFromImgSrc(src) {
//     // Placeholder logic — ideally use meal dataset instead
//     return src.split("/").pop().split(".")[0];
// }


// popupCloseBtn.addEventListener("click", () => {
//     mealPopup.classList.add("hidden");
// });


const meals = document.getElementById("meals");
const favoriteContainer = document.getElementById("fav-meals");
const searchTerm = document.getElementById("search-term");
const searchBtn = document.getElementById("search");

const mealPopup = document.getElementById("meal-popup");
const mealInfoEl = document.getElementById("meal-info");
const popupCloseBtn = document.getElementById("close-popup");

getRandomMeal();
fetchFavMeals();

async function getRandomMeal() {
    const resp = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
    const respData = await resp.json();
    const randomMeal = respData.meals[0];
    addMeal(randomMeal, true);
}

async function getMealById(id) {
    const resp = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id);
    const respData = await resp.json();
    return respData.meals[0];
}

async function getMealsBySearch(term) {
    const resp = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
    const respData = await resp.json();
    return respData.meals || [];
}

function addMeal(mealData, random = false) {
    const meal = document.createElement("div");
    meal.classList.add("meal");

    meal.innerHTML = `
        <div class="meal-header">
            ${random ? `<span class="random">Random Recipe</span>` : ""}
            <img src="${mealData.strMealThumb}" alt="${mealData.strMeal}" />
        </div>
        <div class="meal-body">
            <h4>${mealData.strMeal}</h4>
            <button class="fav-btn ${isMealInLS(mealData.idMeal) ? "active" : ""}">
                <i class="fas fa-heart"></i>
            </button>
        </div>
    `;

    const btn = meal.querySelector(".fav-btn");

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (btn.classList.contains("active")) {
            removeMealLS(mealData.idMeal);
            btn.classList.remove("active");
        } else {
            addMealLS(mealData.idMeal);
            btn.classList.add("active");
        }
        fetchFavMeals();
    });

    meal.addEventListener("click", () => {
        updateMealPopup(mealData);
    });

    // favMeal.addEventListener("click", () => {
    //     updateMealPopup(mealData);
    // });


    meals.appendChild(meal);
}

function addMealLS(mealId) {
    const mealIds = getMealsLS();
    if (!mealIds.includes(mealId)) {
        localStorage.setItem("mealIds", JSON.stringify([...mealIds, mealId]));
    }
}

function removeMealLS(mealId) {
    const mealIds = getMealsLS();
    localStorage.setItem("mealIds", JSON.stringify(mealIds.filter((id) => id !== mealId)));
}

function getMealsLS() {
    const mealIds = JSON.parse(localStorage.getItem("mealIds"));
    return mealIds === null ? [] : mealIds;
}

function isMealInLS(mealId) {
    const mealIds = getMealsLS();
    return mealIds.includes(mealId);
}

async function fetchFavMeals() {
    favoriteContainer.innerHTML = "";
    const mealIds = getMealsLS();
    for (const id of mealIds) {
        const meal = await getMealById(id);
        addMealFav(meal);
    }
}

function addMealFav(mealData) {
    const favMeal = document.createElement("li");

   
    favMeal.innerHTML = `
        <img src="${mealData.strMealThumb}" alt="${mealData.strMeal}" />
        <span>${mealData.strMeal}</span>
        <button class="clear"><i class="fas fa-window-close"></i></button>
    `;

    const btn = favMeal.querySelector(".clear");

    btn.addEventListener("click", () => {
        removeMealLS(mealData.idMeal);
        favMeal.remove();
        updateActiveHearts();
    });

    favMeal.addEventListener("click", () => {
        updateMealPopup(mealData);
    });

    favoriteContainer.appendChild(favMeal);
}

function updateMealPopup(mealData) {
    mealInfoEl.innerHTML = "";

    const mealEl = document.createElement("div");
    const ingredients = [];

    for(let i = 1; i <= 20; i++) {
        if (mealData[`strIngredient${i}`]) {
            ingredients.push(`${mealData[`strIngredient${i}`]} - ${mealData[`strMeasure${i}`]}  ${mealData[`strIngredient${i}`]}`);
        } 
    }
    mealEl.innerHTML = `
        <h1>${mealData.strMeal}</h1>
        <img src="${mealData.strMealThumb}" alt="${mealData.strMeal}" />
        <p>${mealData.strInstructions}</p>
        <h3>Ingredients:</h3>
        <ul>
            ${ingredients
                .map(ing => `
                    <li>${ing}</li>`
                )
                .join("")}
    `;

    mealInfoEl.appendChild(mealEl);
    mealPopup.classList.remove("hidden");
}

popupCloseBtn.addEventListener("click", () => {
    mealPopup.classList.add("hidden");
});

searchBtn.addEventListener("click", async () => {
    const search = searchTerm.value.trim();
    if (!search) return;

    meals.innerHTML = "";

    const mealList = await getMealsBySearch(search);
    if (mealList.length === 0) {
        meals.innerHTML = "<p>No meals found. Try another keyword.</p>";
        return;
    }

    mealList.forEach((meal) => {
        addMeal(meal);
    });
});
