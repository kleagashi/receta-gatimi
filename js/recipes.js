const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const card = btn.closest(".card");
    const details = card.querySelector(".recipe-details");
    details.classList.toggle("show");

    if (details.classList.contains("show")) {
      btn.textContent = "Mbyll receten";
    } else {
      btn.textContent = "Shiko receten";
    }
  });
});
