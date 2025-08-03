
const wordList = ['công', 'nghệ', 'thông', 'tin', 'luyện', 'gõ', 'bàn', 'phím',
  'hi', 'xinh', 'đẹp', 'cảm', 'bao', 'quát', 'phép', 'bướm', 'quy', 'theo', 'ngành', 'mình', 'nhà', 'rán', 'lang',
  'tính', 'phần', 'trong', 'sinh', 'lũ', 'hoàn', 'toàn', 'tay', 'tình', 'dạy', 'tự', 'do', 'cao', 'lưu', 'xa', 'phần', 'thang'];
const wordsContainer = document.getElementById("words");
const inputField = document.getElementById("input");
const resetButton = document.getElementById("reset");

const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const correctWordsDisplay = document.getElementById("correct-words");
const wrongWordsDisplay = document.getElementById("wrong-words");
const totalKeysDisplay = document.getElementById("total-keys");
const correctKeysDisplay = document.getElementById("correct-keys");
const wrongKeysDisplay = document.getElementById("wrong-keys");
const timerDisplay = document.getElementById("timer");

let currentIndex = 0;
let correctWords = 0;
let wrongWords = 0;
let totalKeystrokes = 0;
let correctKeystrokes = 0;
let wrongKeystrokes = 0;
let timeLeft = 60;
let timerStarted = false;
let timerInterval;

function loadWords() {
  wordsContainer.innerHTML = "";
  currentIndex = 0;
  wordList.sort(() => Math.random() - 0.5);
  wordList.forEach((word, index) => {
    const span = document.createElement("span");
    span.textContent = word;
    if (index === 0) span.classList.add("active");
    wordsContainer.appendChild(span);
  });
}

function startTimer() {
  if (timerStarted) return;
  timerStarted = true;
  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      inputField.disabled = true;
    }
  }, 1000);
}

function updateStats() {
  correctWordsDisplay.textContent = correctWords;
  wrongWordsDisplay.textContent = wrongWords;
  correctKeysDisplay.textContent = correctKeystrokes;
  wrongKeysDisplay.textContent = wrongKeystrokes;
  totalKeysDisplay.textContent = totalKeystrokes;

  const totalTyped = correctWords + wrongWords;
  const accuracy = totalTyped > 0 ? Math.round((correctWords / totalTyped) * 100) : 0;
  const wpm = (60 - timeLeft) > 0 ? Math.round((correctWords / (60 - timeLeft)) * 60) : 0;

  accuracyDisplay.textContent = accuracy + "%";
  wpmDisplay.textContent = wpm;
}

inputField.addEventListener("keydown", (e) => {
  if (e.key === " ") {
    e.preventDefault(); 

    const typed = inputField.value.trim();
    const currentWord = wordList[currentIndex];
    const wordSpans = wordsContainer.querySelectorAll("span");

    totalKeystrokes += typed.length + 1; 

    if (typed === currentWord) {
      correctWords++;
      correctKeystrokes += typed.length + 1;
      wordSpans[currentIndex].classList.add("correct");
    } else {
      wrongWords++;
      wrongKeystrokes += typed.length + 1;
      wordSpans[currentIndex].classList.add("incorrect");
    }

    wordSpans[currentIndex].classList.remove("active");
    currentIndex++;

    if (currentIndex < wordList.length) {
      wordSpans[currentIndex].classList.add("active");
    }

    inputField.value = "";
    updateStats();
    startTimer();
  }
});

resetButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  timeLeft = 60;
  timerStarted = false;
  inputField.disabled = false;
  inputField.value = "";
  timerDisplay.textContent = timeLeft;

  correctWords = 0;
  wrongWords = 0;
  correctKeystrokes = 0;
  wrongKeystrokes = 0;
  totalKeystrokes = 0;

  loadWords();
  updateStats();
});

window.onload = () => {
  loadWords();
  updateStats();
};

