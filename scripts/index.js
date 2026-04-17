// Variables for the DOM elements
const word = document.getElementById("word");
const text = document.getElementById("text");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const endgameEl = document.getElementById("end-game-container");
const settings = document.getElementById("settings");
const settingsForm = document.getElementById("settings-form");
const settingsBtn = document.getElementById("settings-btn");
const difficultySelect = document.getElementById("difficulty");

// Array
const words = [
  "dependent",
  "dog",
  "superficial",
  "admit",
  "juice",
  "javascript",
  "developer",
  "airplane",
  "great",
  "fun",
  "manipulate",
  "cat",
  "transition",
  "school",
  "computer",
  "programming",
  "drag",
  "loving",
  "north",
];

//Initializing word
let randomWord;

//Initializing score
let score = 0;

//Initializing time
let time = 10;

function addWordToDOM() {
  randomWord = addRandomWord();
  word.innerText = randomWord;
}

function addRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function updateScore() {
  score = score + 1;
  scoreEl.innerText = score;
}

function updateTime() {
  time = time - 1;
  timeEl.innerText = `${time} seconds`;

  if (time === 0) {
    clearInterval(timeInterval);
    gameOver();
  }
}

function gameOver() {
  endgameEl.style.display = "flex"; 
  endgameEl.innerHTML = 
  `<h1>GAME OVER</h1>
  <p>You reached ${score} points!</p>
  <button onclick="location.reload()">Play again</button>`;
}

const timeInterval = setInterval(updateTime, 1000);

text.addEventListener("input", (e) => {
  const writtenWord = e.target.value;

  if (writtenWord === randomWord) {
    updateScore();
    addWordToDOM();

    if (difficulty === "easy") {
      time += 3;
    } else if (difficulty === "medium") {
      time += 2;
    } else if (difficulty === "hard") {
      time += 1;
    }

    timeEl.innerText = `${time} seconds`;
    e.target.value = "";
  }
});

settingsBtn.addEventListener("click", () => {
  settings.classList.toggle("hide");
});

settingsForm.addEventListener("change", (e) => {
  localStorage.setItem("difficulty", e.target.value);
  location.reload();
});

let difficulty = localStorage.getItem("difficulty") || "easy";
difficultySelect.value = difficulty;

text.focus();

addWordToDOM();