const searchDrink = () => {
  const query = document.getElementById("searchInput").value.trim();
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`)
    .then((res) => res.json())
    .then((data) => {
      const drinkContainer = document.getElementById("drinkContainer");
      if (data.drinks) {
        displayDrinks(data.drinks);
      } else {
        drinkContainer.innerHTML = "<p>No drinks found</p>";
      }
    });
};
let drinkCount = 0;
const loadAllDrinks = () => {
  fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=m")
    .then((res) => res.json())
    .then((data) => {
      displayDrinks(data.drinks);
    });
};
const displayDrinks = (drinks) => {
  const drinkContainer = document.getElementById("drinkContainer");
  drinkContainer.innerHTML = "";
  drinks.forEach((drink) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img src="${drink.strDrinkThumb}">
      <h4>${drink.strDrink}</h4>
      <p>${drink.strCategory}</p>
      <p>${drink.strInstructions.slice(0, 15)}...</p>
      <button onclick="addToGroup('${drink.strDrink}')">Add to Group</button>
      <button onclick="drinkDetails('${drink.idDrink}')">Details</button>
    `;
    drinkContainer.appendChild(div);
  });
};
let cartDrinks = [];

const addToGroup = (name) => {
  if (cartDrinks.length >= 7) {
    alert("More than 7 drinks cannot be added.");
    return;
  }
  cartDrinks.push(name);
  document.getElementById("totalCart").innerText =
    "Total Cart: " + cartDrinks.length;
  const groupList = document.getElementById("groupList");
  groupList.innerHTML = "";
  cartDrinks.forEach((drink, index) => {
    const li = document.createElement("li");
    li.innerText = index + 1 + ". " + drink;
    groupList.appendChild(li);
  });
};
const drinkDetails = (id) => {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((res) => res.json())
    .then((data) => {
      showModal(data.drinks[0]);
    });
};
const showModal = (drink) => {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modalName").innerText = drink.strDrink;
  document.getElementById("modalCategory").innerText = drink.strCategory;
  document.getElementById("modalAlcohol").innerText = drink.strAlcoholic;
  document.getElementById("modalGlass").innerText = drink.strGlass;
  document.getElementById("modalIns").innerText = drink.strInstructions;
};
const closeModal = () => {
  document.getElementById("modal").style.display = "none";
};
loadAllDrinks();
