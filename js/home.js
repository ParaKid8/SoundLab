// Apertura FAQ

document.querySelectorAll(".faq-question").forEach(function (button) {
  button.addEventListener("click", function () {
    button.nextElementSibling.classList.toggle("open");
  });
});
