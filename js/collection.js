const addForm = document.getElementById("add-form");
const addMessage = document.getElementById("add-message");
const filterFormat = document.getElementById("filter-format");
const filterText = document.getElementById("filter-text");
const shelfMessage = document.getElementById("shelf-message");
const shelfEmpty = document.getElementById("shelf-empty");
const shelf = document.getElementById("shelf");

let collection = getCollection();

// Mostra la copertina, oppure un disco disegnato se manca o non si carica

function createPicture(disc) {
  if (disc.cover === "") return createDisc(disc.format);
  const image = document.createElement("img");
  image.className = "cover";
  image.alt = "Copertina di " + disc.title;
  image.src = disc.cover;
  image.addEventListener("error", function () {
    image.replaceWith(createDisc(disc.format));
  });
  return image;
}

// Crea Card

function createCard(disc) {
  const card = document.createElement("article");
  card.className = "disc-card";
  card.innerHTML =
    '<div class="card-picture"></div><span class="badge"></span><h3></h3><p class="artist"></p><p class="year"></p><button class="button small secondary">Rimuovi</button>';

  const badge = card.querySelector(".badge");
  badge.textContent = disc.format;
  badge.classList.add(disc.format === "CD" ? "badge-cd" : "badge-vinyl");

  card.querySelector(".card-picture").appendChild(createPicture(disc));
  card.querySelector("h3").textContent = disc.title;
  card.querySelector(".artist").textContent = disc.artist;
  card.querySelector(".year").textContent = disc.year;
  card.querySelector("button").addEventListener("click", function () {
    removeDisc(disc.id);
  });
  return card;
}

// Carica e visualizza collezione

function renderShelf() {
  shelf.innerHTML = "";
  const text = filterText.value.trim().toLowerCase();
  let vinyl = 0;
  let shown = 0;

  collection.forEach(function (disc) {
    if (disc.format === "Vinile") vinyl++;
    const words = (disc.title + " " + disc.artist).toLowerCase();
    const rightFormat = filterFormat.value === "all" || filterFormat.value === disc.format;
    if (rightFormat && words.includes(text)) {
      shelf.appendChild(createCard(disc));
      shown++;
    }
  });

  document.getElementById("counters").textContent = collection.length + " dischi: " + vinyl + " vinili e " + (collection.length - vinyl) + " CD";

  if (shown > 0) {
    shelfEmpty.classList.add("hidden");
  } else {
    shelfEmpty.classList.remove("hidden");
    shelfEmpty.textContent = collection.length === 0 ? "La collezione è vuota: aggiungi un disco o cercalo online." : "Nessun disco corrisponde ai filtri.";
  }
}

// Controllo dei duplicati

function isDuplicate(title, artist, format) {
  for (let i = 0; i < collection.length; i++) {
    const disc = collection[i];
    const sameTitle = disc.title.toLowerCase() === title.toLowerCase();
    const sameArtist = disc.artist.toLowerCase() === artist.toLowerCase();
    if (sameTitle && sameArtist && disc.format === format) return true;
  }
  return false;
}

// Aggiungi disco/cd (da poi implementare anche per la ricerca)
function addDisc(title, artist, year, format, cover) {
  if (isDuplicate(title, artist, format)) return false;
  collection.push({
    id: Date.now(),
    title: title,
    artist: artist,
    year: year,
    format: format,
    cover: cover,
  });
  saveCollection(collection);
  renderShelf();
  return true;
}

function removeDisc(id) {
  collection = collection.filter(function (disc) {
    return disc.id !== id;
  });
  saveCollection(collection);
  renderShelf();
  showMessage(shelfMessage, "Disco rimosso dalla collezione.", "success");
}

// Validazione form e e invio simulato.

addForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = document.getElementById("disc-title").value.trim();
  const artist = document.getElementById("disc-artist").value.trim();
  const year = Number(document.getElementById("disc-year").value);
  const format = document.querySelector('input[name="format"]:checked');
  const currentYear = new Date().getFullYear();

  let error = "";
  if (title === "" || artist === "") {
    error = "Titolo e artista sono obbligatori.";
  } else if (!Number.isInteger(year) || year < 1900 || year > currentYear) {
    error = "L'anno deve essere tra 1900 e " + currentYear + ".";
  } else if (format === null) {
    error = "Scegli un formato.";
  }

  if (error !== "") {
    showMessage(addMessage, error, "error");
    return;
  }

  // invio simulato
  console.log("Nuovo disco:", {
    title: title,
    artist: artist,
    year: year,
    format: format.value,
  });

  if (addDisc(title, artist, year, format.value, "")) {
    showMessage(addMessage, "Disco aggiunto: " + title + ".", "success");
    addForm.reset();
  } else {
    showMessage(addMessage, "Questo disco è già nella collezione.", "error");
  }
});

filterFormat.addEventListener("change", renderShelf);
filterText.addEventListener("input", renderShelf);

const user = getCurrentUser();
document.getElementById("collection-info").textContent =
  user === null ? "Stai usando la collezione da ospite: i dischi restano in questo browser." : "Collezione di " + user.username + ".";
renderShelf();
