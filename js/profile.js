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
  const scores = getScores();

  document.getElementById("profile-guess").textContent = scores.guessBest + " su 10";
  document.getElementById("profile-simon").textContent = scores.simonBest;
}

document.getElementById("profile-logout").addEventListener("click", logout);

showStats();
