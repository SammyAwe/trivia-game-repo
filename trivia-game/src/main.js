// src/main.js
import "./style.css";
import { renderQuestion, renderEndScreen } from "./js/ui.js";
import { getFunFact } from "./js/funfact.js";

let questions = [];
let currentIndex = 0;
let score = 0;

async function startGame() {
  score = 0;
  currentIndex = 0;

  const category = document.querySelector("#category").value;
  const difficulty = document.querySelector("#difficulty").value;

  const res = await fetch(
    `https://opentdb.com/api.php?amount=10&category=${category}&difficulty=${difficulty}&type=multiple`
  );
  const data = await res.json();

  questions = data.results || [];

  if (!questions.length) {
    alert("No questions found.");
    return;
  }

  document.querySelector("#setup").hidden = true;
  document.querySelector("#game").hidden = false;

  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  renderQuestion(
    questions[currentIndex],
    handleAnswer,
    currentIndex + 1,
    questions.length,
    score
  );
}

async function handleAnswer(isCorrect) {
  if (isCorrect) score++;

  currentIndex++; // ✅ ALWAYS increment

  // ✅ END GAME
  if (currentIndex >= questions.length) {
    let funFact = null;
    try {
      funFact = await getFunFact();
    } catch {
      funFact = null;
    }

    renderEndScreen(score, questions.length, funFact, resetToHome);
    return;
  }

  renderCurrentQuestion();
}

function resetToHome() {
  document.querySelector("#game").innerHTML = "";
  document.querySelector("#game").hidden = true;
  document.querySelector("#setup").hidden = false;

  questions = [];
  currentIndex = 0;
  score = 0;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#start-btn").addEventListener("click", startGame);
});
