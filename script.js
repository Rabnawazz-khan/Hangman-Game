const words = [
  "javascript","programming","developer","hangman",
  "computer","internet","react","node","website"
];

let selectedWord = words[Math.floor(Math.random() * words.length)];

const wordEl = document.getElementById("word");
const wrongEl = document.getElementById("wrong");
const keyboardEl = document.getElementById("keyboard");
const popup = document.getElementById("popup");
const message = document.getElementById("message");
const playAgainBtn = document.getElementById("play-again");

let correctLetters = [];
let wrongLetters = [];

// Show word
function displayWord() {
  wordEl.innerHTML = selectedWord
    .split("")
    .map(letter => 
      `<span>${correctLetters.includes(letter) ? letter : "_"}</span>`
    )
    .join("");

  const innerWord = wordEl.innerText.replace(/\n/g, "");

  if (innerWord === selectedWord) {
    showPopup("🎉 You Won!");
  }
}

// Wrong letters
function updateWrong() {
  wrongEl.innerHTML = wrongLetters.join(" ");

  if (wrongLetters.length === 6) {
    showPopup(`❌ You Lost!<br>Word: ${selectedWord}`);
  }
}

// Show popup
function showPopup(msg) {
  message.innerHTML = msg;
  popup.classList.remove("hidden");
}

// Create Keyboard
function createKeyboard() {
  const alphabets = "abcdefghijklmnopqrstuvwxyz".split("");
  alphabets.forEach(letter => {
    const btn = document.createElement("button");
    btn.classList.add("key");
    btn.innerText = letter;

    btn.addEventListener("click", () => handleGuess(letter, btn));

    keyboardEl.appendChild(btn);
  });
}

// Handle user click
function handleGuess(letter, btn) {
  btn.disabled = true;

  if (selectedWord.includes(letter)) {
    correctLetters.push(letter);
    displayWord();
  } else {
    wrongLetters.push(letter);
    updateWrong();
  }
}

// Restart
playAgainBtn.addEventListener("click", () => {
  correctLetters = [];
  wrongLetters = [];
  selectedWord = words[Math.floor(Math.random() * words.length)];

  popup.classList.add("hidden");
  wrongEl.innerHTML = "";
  wordEl.innerHTML = "";
  keyboardEl.innerHTML = "";

  createKeyboard();
  displayWord();
});

// Start
createKeyboard();
displayWord();
