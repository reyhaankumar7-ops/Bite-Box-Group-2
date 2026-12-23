let searchInput = document.getElementById("searchinput");
let category = document.getElementById("categoryFilter");
let menuCards = document.querySelectorAll(".menu-dish-card");



searchInput.addEventListener("input", filterFood);
category.addEventListener("change", filterFood);

function filterFood() {
  let searchValue = searchInput.value.toLowerCase();
  let selectedCategory = category.value;
 
  for (let i = 0; i < menuCards.length; i++) {
    let card = menuCards[i];
    let foodName = card.querySelector("h3").innerText.toLowerCase();
    let foodCategory = card.getAttribute("data-category");

    let searchMatch = foodName.includes(searchValue);
    let categoryMatch = selectedCategory === "all" || foodCategory === selectedCategory;
    // console.log(searchMatch);
    // console.log(categoryMatch);
    if (searchMatch && categoryMatch) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}
