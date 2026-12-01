// Costanti

const volume = document.getElementById("volume");
const volumeValue = document.getElementById("volume-value");
const log = document.getElementById("played-log");
const logEmpty = document.getElementById("log-empty");

const pianoKeys = ["a", "s", "d", "f", "g", "h", "j", "k"];
const pads = [
  { name: "Cassa", file: "cassa", key: "z" },
  { name: "Rullante", file: "rullante", key: "x" },
  { name: "Hi-hat", file: "hihat", key: "c" },
  { name: "Battito", file: "battito", key: "v" },
  { name: "Tom", file: "tom", key: "b" },
  { name: "Piatto", file: "piatto", key: "n" },
];

// Aggiunta Bottoni, poi invocata dal piano e dal pad

function updateVolume() {
  const percent = Math.round(volume.value * 100);
  volumeValue.textContent = percent + "%";
  volume.style.background = "linear-gradient(to right, var(--label) " + percent + "%, var(--line) " + percent + "%)";
}

// Funzione per suonare

function play(name, file, button) {
  playSound(file, Number(volume.value));

  button.classList.add("pressed");
  setTimeout(function () {
    button.classList.remove("pressed");
  }, 150);

  const entry = document.createElement("li");
  entry.textContent = name + " - " + new Date().toLocaleTimeString("it-IT");
  log.insertBefore(entry, log.firstChild);
  if (log.children.length > 10) log.lastElementChild.remove();
  logEmpty.classList.add("hidden");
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

// Creazione note piano
const piano = document.getElementById("piano");
notes.forEach(function (note, i) {
  addButton(piano, "piano-key", note.name, note.file, pianoKeys[i]);
});

// Creazione drum machine

const drums = document.getElementById("drum-pads");
pads.forEach(function (pad) {
  addButton(drums, "drum-pad", pad.name, pad.file, pad.key);
});

// Il tasto della tastiera preme il pulsante corrispondente
document.addEventListener("keydown", function (event) {
  if (event.repeat) return;
  const key = event.key.toLowerCase();
  document.querySelectorAll("[data-key]").forEach(function (button) {
    if (button.getAttribute("data-key") === key) button.click();
  });
});

// Bottone svuota registro

document.getElementById("clear-log").addEventListener("click", function () {
  log.innerHTML = "";
  logEmpty.classList.remove("hidden");
});

// Evento aggiorna volume

volume.addEventListener("input", updateVolume);
updateVolume();
