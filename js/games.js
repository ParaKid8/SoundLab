const guessGame = document.getElementById("guess-game");
const guessStart = document.getElementById("guess-start");
const guessBox = document.getElementById("guess-box");
const guessStatus = document.getElementById("guess-status");
const guessAnswers = document.getElementById("guess-answers");
const guessMessage = document.getElementById("guess-message");

function randomIndex(max) {
  return Math.floor(Math.random() * max);
}

let round = 0;
let score = 0;
let correctNote = null;
let locked = true;

function showStatus() {
  guessStatus.textContent = "Round " + round + " di 10 - Punti: " + score;
}

function nextRound() {
  round++;
  correctNote = notes[randomIndex(notes.length)];
  showStatus();
  showMessage(guessMessage, "", "");

  const options = [correctNote];
  while (options.length < 4) {
    const note = notes[randomIndex(notes.length)];
    if (!options.includes(note)) options.push(note);
  }
  // non mescola in modo perfetto, ma per un gioco basta
  options.sort(function () {
    return Math.random() - 0.5;
  });

  guessAnswers.innerHTML = "";
  options.forEach(function (note) {
    const button = document.createElement("button");
    button.className = "button secondary";
    button.textContent = note.name;
    button.addEventListener("click", function () {
      checkAnswer(button, note);
    });
    guessAnswers.appendChild(button);
  });

  playSound(correctNote.file, 0.8);
  locked = false;
}

function checkAnswer(button, note) {
  if (locked) return;
  locked = true;

  if (note === correctNote) {
    score++;
    button.classList.add("right");
    showMessage(guessMessage, "Giusto!", "success");
  } else {
    button.classList.add("wrong");
    const text = "Sbagliato, era " + correctNote.name + ".";
    showMessage(guessMessage, text, "error");
  }
  showStatus();
  setTimeout(round === 10 ? endGuess : nextRound, 1500);
}

guessStart.addEventListener("click", function () {
  round = 0;
  score = 0;
  guessStart.classList.add("hidden");
  guessBox.classList.remove("hidden");
  nextRound();
});

document.getElementById("guess-listen").addEventListener("click", function () {
  if (correctNote !== null) playSound(correctNote.file, 0.8);
});

document.getElementById("tab-guess").addEventListener("click", function () {
  guessGame.classList.remove("hidden");
});
