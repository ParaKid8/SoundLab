const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const birthDate = document.getElementById("birth-date").value;
  const sex = document.getElementById("sex").value;
  const lowerName = username.toLowerCase();

  // data più recente accettata: oggi di 14 anni fa
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() - 14);

  let error = "";
  if (!/^[A-Za-z0-9_]{3,15}$/.test(username)) {
    error = "Username da 3 a 15 caratteri: lettere, numeri e underscore.";
  } else if (lowerName === "guest" || lowerName === "ospite") {
    error = "Questo username non è disponibile.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error = "Scrivi un indirizzo email valido.";
  } else if (passwordInput.value.length < 6) {
    error = "La password deve avere almeno 6 caratteri.";
  } else if (birthDate === "" || new Date(birthDate) < new Date("1900-01-01")) {
    error = "Inserisci una data di nascita valida.";
  } else if (new Date(birthDate) > limit) {
    error = "Per accedere devi avere almeno 14 anni.";
  } else if (sex === "") {
    error = "Scegli un'opzione per il sesso.";
  } else if (!document.getElementById("privacy").checked) {
    error = "Devi accettare la privacy policy.";
  }

  if (error !== "") {
    showMessage(loginMessage, error, "error");
    return;
  }

  // invio simulato: la password non viene salvata
  const user = login({
    username: username,
    email: email,
    birthDate: birthDate,
    sex: sex,
  });
  console.log("Login simulato:", user);
  updateNavbar();
  showMessage(loginMessage, "Accesso eseguito, vado alla home...", "success");
  setTimeout(function () {
    window.location.href = "index.html";
  }, 1500);
});

const showPassword = document.getElementById("show-password");
showPassword.addEventListener("change", function () {
  passwordInput.type = showPassword.checked ? "text" : "password";
});

document.getElementById("already-logout").addEventListener("click", logout);

const currentUser = getCurrentUser();
if (currentUser !== null) {
  document.getElementById("login-box").classList.add("hidden");
  document.getElementById("already-box").classList.remove("hidden");
  document.getElementById("already-text").textContent = "Sei già connesso come " + currentUser.username + ".";
}
