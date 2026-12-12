const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", function () {
  if (showPassword.checked) {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let valid = true;

  emailError.textContent = "";
  passwordError.textContent = "";

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (email === "") {
    emailError.textContent = "Shkruaj email-in.";
    valid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Email-i nuk është i vlefshëm.";
    valid = false;
  }

  if (password === "") {
    passwordError.textContent = "Shkruaj fjalëkalimin.";
    valid = false;
  } else if (password.length < 6) {
    passwordError.textContent =
      "Fjalëkalimi duhet të ketë të paktën 6 karaktere.";
    valid = false;
  }

  if (valid) {
    alert("Hyrja u krye me sukses!");
  }
});
