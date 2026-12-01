// Prima bozza strumenti.js

const volume = document.getElementById("volume");
const volumeValue = document.getElementById("volume-value");
const log = document.getElementById("played-log");
const logEmpty = document.getElementById("log-empty");

const pianoKeys = ["a", "s", "d", "f", "g", "h", "j", "k"];

// Aggiunta Bottoni, poi invocata dal piano e dal pad

function updateVolume() {
  const percent = Math.round(volume.value * 100);
  volumeValue.textContent = percent + "%";
  volume.style.background = "linear-gradient(to right, var(--label) " + percent + "%, var(--line) " + percent + "%)";
}

function addButton(container, className, name, file, key) {
  const button = document.createElement("button");
  button.className = className;
  button.innerHTML = name + "<small>" + key.toUpperCase() + "</small>";
  button.setAttribute("data-key", key);
  button.addEventListener("click", function () {
    play(name, file, button);
  });
  container.appendChild(button);
}

// creazione note piano
const piano = document.getElementById("piano");
notes.forEach(function (note, i) {
  addButton(piano, "piano-key", note.name, note.file, pianoKeys[i]);
});

// il tasto della tastiera preme il pulsante corrispondente
document.addEventListener("keydown", function (event) {
  if (event.repeat) return;
  const key = event.key.toLowerCase();
  document.querySelectorAll("[data-key]").forEach(function (button) {
    if (button.getAttribute("data-key") === key) button.click();
  });
});

volume.addEventListener("input", updateVolume);
updateVolume();
