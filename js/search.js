const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-term");
const searchButton = document.getElementById("search-button");
const searchMessage = document.getElementById("search-message");
const searchLoader = document.getElementById("search-loader");
const searchResults = document.getElementById("search-results");

// MusicBrainz dà solo l'id: la copertina sta nel Cover Art Archive
const coverUrl = "https://coverartarchive.org/release-group/";

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// MusicBrainz a volte non risponde alla prima richiesta di una ricerca nuova
// riprova fino a 3 volte prima di arrendersi
async function searchAlbums(term) {
  const query = "releasegroup:(" + term + ") OR artist:(" + term + ")";
  const url = "https://musicbrainz.org/ws/2/release-group/?fmt=json&limit=8&query=" + encodeURIComponent(query);

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Errore " + response.status);
      const data = await response.json();
      return data["release-groups"];
    } catch (error) {
      if (attempt === 3) throw error;
      const retry = "Nessuna risposta, riprovo (tentativo " + (attempt + 1);
      showMessage(searchMessage, retry + " di 3)...", "");
      await wait(1500);
    }
  }
}

function addFromSearch(album, format) {
  const added = addDisc(album.title, album.artist, album.year, format, album.cover);
  const text = added ? album.title + " aggiunto come " + format + "." : "Questo disco è già nella collezione in formato " + format + ".";
  showMessage(searchMessage, text, added ? "success" : "error");
}

function showResults(groups) {
  searchResults.innerHTML = "";
  groups.forEach(function (group) {
    const date = group["first-release-date"];
    const album = {
      title: group.title,
      artist: group["artist-credit"][0].name,
      year: date ? Number(date.slice(0, 4)) : "n.d.",
      cover: coverUrl + group.id + "/front-250",
    };

    const card = document.createElement("article");
    card.className = "result-card";
    card.innerHTML =
      '<div class="result-info"><h3></h3><p></p><div class="actions"><button class="button small">Aggiungi come vinile</button><button class="button small secondary">Aggiungi come CD</button></div></div>';
    card.querySelector("h3").textContent = album.title;
    card.querySelector("p").textContent = album.artist + " - " + album.year;

    const buttons = card.querySelectorAll("button");
    buttons[0].addEventListener("click", function () {
      addFromSearch(album, "Vinile");
    });
    buttons[1].addEventListener("click", function () {
      addFromSearch(album, "CD");
    });

    const picture = createPicture({
      cover: album.cover,
      format: "CD",
      title: album.title,
    });
    card.insertBefore(picture, card.firstChild);
    searchResults.appendChild(card);
  });
}

searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  // tolgo i simboli che hanno un significato speciale nella ricerca
  const term = searchInput.value.replace(/[^a-zA-Z0-9À-ÿ]+/g, " ").trim();
  if (term.length < 2) {
    showMessage(searchMessage, "Scrivi almeno 2 caratteri.", "error");
    return;
  }

  searchResults.innerHTML = "";
  showMessage(searchMessage, "Ricerca in corso...", "");
  searchLoader.classList.remove("hidden");
  // MusicBrainz accetta al massimo una richiesta al secondo
  searchButton.disabled = true;

  try {
    const groups = await searchAlbums(term);
    if (groups.length === 0) {
      const empty = 'Nessun risultato per "' + term + '".';
      showMessage(searchMessage, empty, "error");
    } else {
      const found = "Trovati " + groups.length + " album.";
      showMessage(searchMessage, found, "success");
      showResults(groups);
    }
  } catch (error) {
    const failed = "Ricerca non riuscita, riprova tra poco.";
    showMessage(searchMessage, failed, "error");
  }
  searchLoader.classList.add("hidden");
  searchButton.disabled = false;
});
