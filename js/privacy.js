// L'indice si costruisce dai titoli h2 della pagina
const tocList = document.getElementById("toc-list");
document.querySelectorAll("main section h2").forEach(function (title, i) {
  title.id = "sezione-" + (i + 1);
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.setAttribute("href", "#" + title.id);
  link.textContent = title.textContent;
  item.appendChild(link);
  tocList.appendChild(item);
});

// Funzione nativa di print
document.getElementById("print-button").addEventListener("click", function () {
  window.print();
});
