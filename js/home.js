// Carico stattistiche in home

const user = getCurrentUser();
if (user !== null) {
  document.getElementById("welcome-text").textContent = "Bentornato, " + user.username + ".";
  document.getElementById("guest-actions").classList.add("hidden");
  document.getElementById("user-actions").classList.remove("hidden");
}

const scores = getScores();
document.getElementById("stat-discs").textContent = getCollection().length;
document.getElementById("stat-guess").textContent = scores.guessBest + " su 10";
document.getElementById("stat-simon").textContent = scores.simonBest;

// Apertura FAQ

document.querySelectorAll(".faq-question").forEach(function (button) {
  button.addEventListener("click", function () {
    button.nextElementSibling.classList.toggle("open");
  });
});
