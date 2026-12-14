const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const levelSelect = document.getElementById("level");
const termsCheckbox = document.getElementById("terms");
const showBtn = document.getElementById("showBtn");
const successMsg = document.getElementById("successMsg");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const levelError = document.getElementById("levelError");
const categoryError = document.getElementById("categoryError");
const termsError = document.getElementById("termsError");

showBtn.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    confirmPasswordInput.type = "text";
    showBtn.textContent = "Fshih";
  } else {
    passwordInput.type = "password";
    confirmPasswordInput.type = "password";
    showBtn.textContent = "Shfaq";
  }
});

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  levelError.textContent = "";
  categoryError.textContent = "";
  termsError.textContent = "";
  successMsg.textContent = "";

  let isValid = true;

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Shkruaj emrin";
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    emailError.textContent = "Shkruaj email-in";
    isValid = false;
  }

  if (passwordInput.value.length < 6) {
    passwordError.textContent =
      "Fjalekalimi duhet te kete te pakten 6 karaktere";
    isValid = false;
  }

  if (
    confirmPasswordInput.value !== passwordInput.value ||
    confirmPasswordInput.value === ""
  ) {
    confirmError.textContent = "Fjalekalimet nuk perputhen";
    isValid = false;
  }

  if (levelSelect.value === "") {
    levelError.textContent = "Zgjedh nivelin e gatimit";
    isValid = false;
  }

  const selectedCategory = document.querySelector(
    'input[name="category"]:checked',
  );
  if (!selectedCategory) {
    categoryError.textContent = "Zgjedh nje kategori te preferuar";
    isValid = false;
  }

  if (!termsCheckbox.checked) {
    termsError.textContent = "Duhet te pranosh kushtet";
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = "Regjistrimi u krye me sukses";
    registerForm.reset();
    passwordInput.type = "password";
    confirmPasswordInput.type = "password";
    showBtn.textContent = "Shfaq";
  }
});
