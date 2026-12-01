const notes = [
  { name: "Do", file: "do" },
  { name: "Re", file: "re" },
  { name: "Mi", file: "mi" },
  { name: "Fa", file: "fa" },
  { name: "Sol", file: "sol" },
  { name: "La", file: "la" },
  { name: "Si", file: "si" },
  { name: "Do alto", file: "do-alto" },
];

// un nuovo Audio a ogni suono, così le note si possono sovrapporre
function playSound(file, volume) {
  const sound = new Audio("audio/" + file + ".wav");
  sound.volume = volume;
  sound.play();
}
