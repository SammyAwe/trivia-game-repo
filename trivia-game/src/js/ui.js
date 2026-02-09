// src/js/ui.js

export function renderQuestion(question, callback, current, total, score) {
  const answers = [...question.incorrect_answers, question.correct_answer].sort(
    () => Math.random() - 0.5
  );

  const game = document.querySelector("#game");
  const progressPercent = Math.round((current / total) * 100);

  game.innerHTML = `
    <div class="quiz-screen">
      <div class="game-header">
        <span>Question ${current} / ${total}</span>
        <span>Score: ${score}</span>
      </div>

      <div class="progress-container">
        <div class="progress-bar" style="width:${progressPercent}%"></div>
      </div>

      <span class="category-badge">${question.category}</span>

      <div class="question">
        <h2>${question.question}</h2>
        <ul class="answers">
          ${answers
            .map(
              (a) => `<li><button class="answer-btn">${a}</button></li>`
            )
            .join("")}
        </ul>
      </div>
    </div>
  `;

  document.querySelectorAll(".answer-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".answer-btn")
        .forEach((b) => (b.disabled = true));

      const isCorrect = btn.textContent === question.correct_answer;
      btn.classList.add(isCorrect ? "correct" : "wrong");

      if (!isCorrect) {
        document.querySelectorAll(".answer-btn").forEach((b) => {
          if (b.textContent === question.correct_answer) {
            b.classList.add("correct");
          }
        });
      }

      setTimeout(() => callback(isCorrect), 900);
    });
  });
}

export function renderEndScreen(score, total, funFact, onRestart) {
  const game = document.querySelector("#game");

  game.innerHTML = `
    <div class="end-screen">
      <h2>Game Over 🎉</h2>
      <p>Your Score: <strong>${score} / ${total}</strong></p>
      <p class="fun-fact">${funFact || "Thanks for playing!"}</p>
      <button id="restart-btn">Back to Home</button>
    </div>
  `;

  game.scrollIntoView({ behavior: "smooth" });

  document
    .querySelector("#restart-btn")
    .addEventListener("click", onRestart);
}
