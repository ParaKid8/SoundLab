const guessGame = document.getElementById("guess-game");
const simonGame = document.getElementById("simon-game");
const guessStart = document.getElementById("guess-start");
const guessBox = document.getElementById("guess-box");
const guessStatus = document.getElementById("guess-status");
const guessAnswers = document.getElementById("guess-answers");
const guessMessage = document.getElementById("guess-message");
const simonStart = document.getElementById("simon-start");
const simonLevel = document.getElementById("simon-level");
const simonPads = document.getElementById("simon-pads");
const simonMessage = document.getElementById("simon-message");

// Mostra punteggi

function showRecords() {
  const scores = getScores();
  document.getElementById("guess-record").textContent = "Record: " + scores.guessBest + " su 10";
  document.getElementById("simon-record").textContent = "Record: " + scores.simonBest + " livelli";
}

// Creazione della nota corretta randomica

function randomIndex(max) {
  return Math.floor(Math.random() * max);
}

let round = 0;
let score = 0;
let correctNote = null;
let locked = true;

// Stato attuale della partita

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

function endGuess() {
  guessBox.classList.add("hidden");
  guessStart.textContent = "Nuova partita";
  guessStart.classList.remove("hidden");

  let text = "Partita finita: " + score + " punti su 10.";
  const scores = getScores();
  if (score > scores.guessBest) {
    scores.guessBest = score;
    saveScores(scores);
    text += " Nuovo record!";
    showRecords();
  }
  showMessage(guessMessage, text, "success");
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

const simonNotes = [notes[0], notes[2], notes[4], notes[7]];
let sequence = [];
let step = 0;
let busy = true;

function flash(index) {
  const pad = simonPads.children[index];
  playSound(simonNotes[index].file, 0.8);
  pad.classList.add("lit");
  setTimeout(function () {
    pad.classList.remove("lit");
  }, 300);
}

function nextLevel() {
  sequence.push(randomIndex(4));
  step = 0;
  busy = true;
  simonLevel.textContent = "Livello " + sequence.length;
  showMessage(simonMessage, "Ascolta la sequenza...", "");

  sequence.forEach(function (padIndex, position) {
    setTimeout(
      function () {
        flash(padIndex);
      },
      700 + position * 600,
    );
  });
  setTimeout(
    function () {
      busy = false;
      showMessage(simonMessage, "Tocca a te!", "");
    },
    700 + sequence.length * 600,
  );
}

function endSimon() {
  busy = true;
  // il livello in cui ha sbagliato non conta
  const completed = sequence.length - 1;
  let text = "Sequenza sbagliata. Hai completato " + completed + " livelli.";

  const scores = getScores();
  if (completed > scores.simonBest) {
    scores.simonBest = completed;
    saveScores(scores);
    text += " Nuovo record!";
    showRecords();
  }
  showMessage(simonMessage, text, "error");
  simonStart.textContent = "Nuova partita";
  simonStart.classList.remove("hidden");
}

function pressPad(index) {
  flash(index);
  if (index !== sequence[step]) {
    endSimon();
    return;
  }
  step++;
  if (step === sequence.length) {
    busy = true;
    showMessage(simonMessage, "Bene! Prossimo livello...", "success");
    setTimeout(nextLevel, 1000);
  }
}

simonNotes.forEach(function (note, i) {
  const pad = document.createElement("button");
  pad.className = "simon-pad pad-" + i;
  pad.textContent = note.name;
  pad.addEventListener("click", function () {
    if (!busy) pressPad(i);
  });
  simonPads.appendChild(pad);
});

simonStart.addEventListener("click", function () {
  sequence = [];
  simonStart.classList.add("hidden");
  nextLevel();
});

document.getElementById("tab-guess").addEventListener("click", function () {
  guessGame.classList.remove("hidden");
  simonGame.classList.add("hidden");
});

document.getElementById("tab-simon").addEventListener("click", function () {
  simonGame.classList.remove("hidden");
  guessGame.classList.add("hidden");
});

// Prendi dati utente

const user = getCurrentUser();
document.getElementById("player-info").textContent =
  user === null ? "Stai giocando come ospite: i punteggi restano in questo browser." : "Giochi come " + user.username + ".";
showRecords();
