const words = [
  "JAVASCRIPT",
  "HANGMAN",
  "PROGRAMMING",
  "DEVELOPER",
  "APPLE",
  "RIVER",
  "BLUE",
  "CHAIR",
  "WINDOW",
  "DREAM",
  "CLOUD",
  "PENCIL",
  "MOUNTAIN",
  "DANCE",
  "ROBOT",
  "LIGHT",
  "FOREST",
  "TIGER",
  "OCEAN",
  "BOOK",
  "SUNSET",
  "MAGIC",
  "SHADOW",
  "FLAME",
  "FUCKER",
  "FUCK",
  "BITCH",
  "ASS",
  "NIGGA",
  "NIGGER",
  "DICKHEAD",
  "CRACKHEAD",
  "DICK",
  "FAGGOT",
  "COCK",
  "CAT",
  "DOG",
  "SUN",
  "CAR",
  "HAT",
  "BOOK",
  "TREE",
  "BALL",
  "FISH",
  "MILK",
  "BANANA",
  "CANDLE",
  "BUTTON",
  "PLANET",
  "JUNGLE",
  "PYTHON",
  "BOTTLE",
  "WINDOW",
  "MARKET",
  "PUZZLE",
  "ELEPHANT",
  "NOTEBOOK",
  "KEYBOARD",
  "HOSPITAL",
  "TELESCOPE",
  "CROCODILE",
  "BACKPACK",
  "UMBRELLA",
  "ZUCCHINI",
  "HANGOVER",
  "VARIABLE",
  "FUNCTION",
  "COMPUTER",
  "PROGRAM",
  "DEBUG",
  "TERMINAL",
  "DATABASE",
  "MOUNTAIN",
  "FOREST",
  "OCEAN",
  "RAINBOW",
  "SUNSET",
  "RIVER",
  "ISLAND",
  "WILDFLOWER",
  "QUIZ",
  "ZEBRA",
  "EQUATOR",
  "AXIOM",
  "PIXEL",
  "EXACT",
  "ZERO",
  "ZIPPER",
  "CAT",
  "DOG",
  "SUN",
  "CAR",
  "HAT",
  "BOOK",
  "TREE",
  "BALL",
  "FISH",
  "MILK",
  "BANANA",
  "CANDLE",
  "BUTTON",
  "PLANET",
  "JUNGLE",
  "PYTHON",
  "BOTTLE",
  "WINDOW",
  "MARKET",
  "PUZZLE",
  "ELEPHANT",
  "NOTEBOOK",
  "KEYBOARD",
  "HOSPITAL",
  "TELESCOPE",
  "CROCODILE",
  "BACKPACK",
  "UMBRELLA",
  "ZUCCHINI",
  "HANGOVER",
  "JAVASCRIPT",
  "VARIABLE",
  "FUNCTION",
  "COMPUTER",
  "PROGRAM",
  "DEBUG",
  "TERMINAL",
  "DATABASE",
  "MOUNTAIN",
  "FOREST",
  "OCEAN",
  "RAINBOW",
  "SUNSET",
  "RIVER",
  "ISLAND",
  "WILDFLOWER",
  "QUIZ",
  "ZEBRA",
  "EQUATOR",
  "AXIOM",
  "PIXEL",
  "EXACT",
  "ZERO",
  "ZIPPER",
  "LION",
  "TIGER",
  "MONKEY",
  "PENGUIN",
  "ELEPHANT",
  "KANGAROO",
  "ALLIGATOR",
  "GORILLA",
  "HAMSTER",
  "FLAMINGO",
  "BURGER",
  "PIZZA",
  "ORANGE",
  "BANANA",
  "CHOCOLATE",
  "COOKIE",
  "COFFEE",
  "MILKSHAKE",
  "SPAGHETTI",
  "PANCAKE",
  "PLANET",
  "GALAXY",
  "ASTRONAUT",
  "SATELLITE",
  "GRAVITY",
  "NEBULA",
  "ROCKET",
  "TELESCOPE",
  "MARS",
  "COMET",
  "DRAGON",
  "WIZARD",
  "MAGIC",
  "SPELL",
  "POTION",
  "CASTLE",
  "SWORD",
  "UNICORN",
  "PHOENIX",
  "GOBLIN",
  "ISLAND",
  "DESERT",
  "MOUNTAIN",
  "AIRPORT",
  "JUNGLE",
  "HOTEL",
  "BRIDGE",
  "CANYON",
  "VILLAGE",
  "CASTLE",
  "TABLE",
  "CHAIR",
  "LADDER",
  "SCISSORS",
  "UMBRELLA",
  "LANTERN",
  "BACKPACK",
  "SPOON",
  "MICROSCOPE",
];

let selectedWord = "";
let guessedLetters = [];
let lives = 7;

const body = document.body;
const box = document.createElement("div");
box.className = "box_1";

const lifeDiv = document.createElement("div");
lifeDiv.className = "life";
const lifeParts = [];
for (let i = 1; i <= 7; i++) {
  const life = document.createElement("div");
  life.className = `life${i}`;
  life.style.backgroundSize = "cover";
  lifeParts.push(life);
  lifeDiv.appendChild(life);
}

const manDiv = document.createElement("div");
manDiv.className = "man";

const wordDisplay = document.createElement("div");
wordDisplay.className = "wordDisplay";

const buttonContainer = document.createElement("div");
buttonContainer.className = "button11";
const wordButtons = document.createElement("div");
wordButtons.className = "word";

const rows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

rows.forEach((rowLetters, i) => {
  const line = document.createElement("div");
  line.className = `line_${i + 1}`;
  rowLetters.forEach((letter) => {
    const btn = document.createElement("div");
    btn.className = `button_${letter}`;
    btn.textContent = letter;
    btn.addEventListener("click", handleGuess);
    line.appendChild(btn);
  });
  wordButtons.appendChild(line);
});
buttonContainer.appendChild(wordButtons);

box.appendChild(lifeDiv);
box.appendChild(manDiv);
box.appendChild(wordDisplay);
box.appendChild(buttonContainer);
body.appendChild(box);

function init() {
  selectedWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
  guessedLetters = [];
  lives = 7;
  updateWordDisplay();
  updateLivesDisplay();
  updateManImage();
  enableAllButtons();
}

function updateWordDisplay() {
  wordDisplay.textContent = selectedWord
    .split("")
    .map((char) => (guessedLetters.includes(char) ? char : "_"))
    .join(" ");
}

function updateLivesDisplay() {
  lifeParts.forEach((life, i) => {
    life.style.visibility = i < lives ? "visible" : "hidden";
  });
}

function updateManImage() {
  const wrongGuesses = 7 - lives;
  manDiv.style.backgroundImage = `url("./${wrongGuesses}.jpg")`;
}

function enableAllButtons() {
  const buttons = document.querySelectorAll("[class^='button_']");
  buttons.forEach((button) => {
    button.style.pointerEvents = "auto";
    button.style.backgroundColor = "#fff";
    button.style.color = "#000";
  });
}

function disableButton(button) {
  button.style.pointerEvents = "none";
  button.style.backgroundColor = "gray";
  button.style.color = "#ccc";
}

function handleGuess(event) {
  const button = event.target;
  const letter = button.textContent.toUpperCase();
  if (guessedLetters.includes(letter)) return;

  guessedLetters.push(letter);

  if (selectedWord.includes(letter)) {
    updateWordDisplay();
  } else {
    lives--;
    updateLivesDisplay();
    updateManImage();
  }

  disableButton(button);
  checkGameOver();
}

function checkGameOver() {
  const won = [...selectedWord].every((char) => guessedLetters.includes(char));
  if (won) {
    setTimeout(() => {
      alert(`🎉 You won! The word was: ${selectedWord}`);
    init();
    }, 
  150);
  }
  if (lives <= 0) {
    alert(`💀 Game Over! The word was: ${selectedWord}`);
    init();
  }
}
init();
