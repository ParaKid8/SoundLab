const user = getCurrentUser();
if (user !== null) {
  document.getElementById("guest-box").classList.add("hidden");
  document.getElementById("user-box").classList.remove("hidden");
  document.getElementById("avatar").textContent = user.username.charAt(0).toUpperCase();
  document.getElementById("profile-name").textContent = user.username;
  document.getElementById("profile-email").textContent = user.email || "non indicata";
  document.getElementById("profile-birth").textContent = user.birthDate ? new Date(user.birthDate).toLocaleDateString("it-IT") : "non indicata";
  document.getElementById("profile-sex").textContent = user.sex || "non indicato";
  document.getElementById("last-login").textContent = "Ultimo accesso: " + new Date(user.loginTime).toLocaleString("it-IT");
}

function showStats() {
  const collection = getCollection();
  const scores = getScores();
  let vinyl = 0;
  collection.forEach(function (disc) {
    if (disc.format === "Vinile") vinyl++;
  });

  document.getElementById("profile-total").textContent = collection.length;
  document.getElementById("profile-vinyl").textContent = vinyl;
  document.getElementById("profile-cd").textContent = collection.length - vinyl;
  document.getElementById("profile-guess").textContent = scores.guessBest + " su 10";
  document.getElementById("profile-simon").textContent = scores.simonBest;
}

// Bottone di reset per cancellare dal localStorage

document.getElementById("reset-button").addEventListener("click", function () {
  if (!confirm("Vuoi cancellare collezione e punteggi di questo profilo?")) {
    return;
  }
  localStorage.removeItem(getDataKey("soundlabCollection"));
  localStorage.removeItem(getDataKey("soundlabScores"));
  showStats();
  const message = document.getElementById("profile-message");
  showMessage(message, "Dati azzerati.", "success");
});

document.getElementById("profile-logout").addEventListener("click", logout);

showStats();
