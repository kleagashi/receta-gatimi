const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("noResults");

function filterRecipes() {
  const text = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  let count = 0;

  for (let i = 0; i < cards.length; i++) {
    const title = cards[i].querySelector("h2").textContent.toLowerCase();
    const cardCat = cards[i].querySelector(".category").textContent;

    const matchName = title.includes(text);
    const matchCat = category === "all" || cardCat === category;

    if (matchName && matchCat) {
      cards[i].style.display = "block";
      count++;
    } else {
      cards[i].style.display = "none";
    }
  }

  if (count === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}

searchInput.addEventListener("input", filterRecipes);
categoryFilter.addEventListener("change", filterRecipes);
