const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let index = 0;

function shfaq(i) {
  slides[index].classList.remove("active");
  index = (i + slides.length) % slides.length;
  slides[index].classList.add("active");
}

nextBtn.addEventListener("click", function () {
  shfaq(index + 1);
});

prevBtn.addEventListener("click", function () {
  shfaq(index - 1);
});
