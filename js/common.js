// LOGIN e salvoo dati in local_storage (per ora soluzione migliore)
const userKey = "soundlabUser";

function loadData(key, defaultValue) {
  const text = localStorage.getItem(key);
  if (text === null) return defaultValue;
  try {
    return JSON.parse(text);
  } catch (error) {
    return defaultValue;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCurrentUser() {
  return loadData(userKey, null);
}

function login(user) {
  user.loginTime = new Date().toISOString();
  saveData(userKey, user);
  return user;
}

function logout() {
  localStorage.removeItem(userKey);
  window.location.reload();
}

function getDataKey(name) {
  const user = getCurrentUser();
  return name + "_" + (user === null ? "guest" : user.username.toLowerCase());
}

// PUNTEGGI MINIGIOCHI

function getScores() {
  return loadData(getDataKey("soundlabScores"), { guessBest: 0, simonBest: 0 });
}

function saveScores(scores) {
  saveData(getDataKey("soundlabScores"), scores);
}

// Funzione condivisa per mostrare messaggi

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
}

// COLLEZIONE

function getCollection() {
  return loadData(getDataKey("soundlabCollection"), []);
}

function saveCollection(list) {
  saveData(getDataKey("soundlabCollection"), list);
}

function createDisc(format) {
  const disc = document.createElement("div");
  disc.className = format === "CD" ? "disc disc-cd" : "disc";
  disc.innerHTML = '<div class="disc-label"><div class="disc-hole"></div></div>';
  return disc;
}

// Aggiorna navbar in base allo stato loggato dell'utente

function updateNavbar() {
  const user = getCurrentUser();
  const userName = document.getElementById("user-name");
  const loginLink = document.getElementById("login-link");
  const logoutButton = document.getElementById("logout-button");

  if (user === null) {
    userName.textContent = "Ospite";
    loginLink.classList.remove("hidden");
    logoutButton.classList.add("hidden");
  } else {
    userName.textContent = "Ciao, " + user.username;
    loginLink.classList.add("hidden");
    logoutButton.classList.remove("hidden");
  }
}

document.getElementById("logout-button").addEventListener("click", logout);

document.getElementById("menu-button").addEventListener("click", function () {
  document.getElementById("menu").classList.toggle("open");
});

updateNavbar();
