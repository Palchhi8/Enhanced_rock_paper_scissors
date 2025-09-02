const choices = document.querySelectorAll(".choice");
const userScoreEl = document.querySelector("#user-score span");
const compScoreEl = document.querySelector("#computer-score span");
const userChoiceEl = document.querySelector("#user-choice");
const compChoiceEl = document.querySelector("#computer-choice");
const messageEl = document.querySelector("#message");
const roundEl = document.querySelector("#round");
const resetBtn = document.querySelector("#reset-btn");

let userScore = 0;
let compScore = 0;
let round = 1;
const maxRounds = 5;

// Load sounds
const sounds = {
  click: new Audio("sounds/click.mp3"),
  win: new Audio("sounds/win.mp3"),
  lose: new Audio("sounds/lose.mp3"),
  draw: new Audio("sounds/draw.mp3")
};

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    sounds.click.play();
    playRound(choice.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);

function playRound(userChoice) {
  if (round > maxRounds) return;

  const compChoice = ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];

  userChoiceEl.textContent = userChoice;
  compChoiceEl.textContent = compChoice;

  let result = "";
  if (userChoice === compChoice) {
    result = "It's a draw!";
    sounds.draw.play();
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    result = "You win this round!";
    userScore++;
    userScoreEl.textContent = userScore;
    sounds.win.play();
  } else {
    result = "Computer wins this round!";
    compScore++;
    compScoreEl.textContent = compScore;
    sounds.lose.play();
  }

  messageEl.textContent = result;
  round++;
  roundEl.textContent = `Round ${Math.min(round, maxRounds)} / ${maxRounds}`;

  if (round > maxRounds) {
    setTimeout(() => {
      endGame();
    }, 800);
  }
}

function endGame() {
  if (userScore > compScore) {
    messageEl.textContent = "🎉 You Won the Game!";
  } else if (userScore < compScore) {
    messageEl.textContent = "😢 Computer Won the Game!";
  } else {
    messageEl.textContent = "🤝 It's a Draw Overall!";
  }
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  round = 1;
  userScoreEl.textContent = "0";
  compScoreEl.textContent = "0";
  userChoiceEl.textContent = "?";
  compChoiceEl.textContent = "?";
  messageEl.textContent = "Make your choice!";
  roundEl.textContent = `Round 1 / ${maxRounds}`;
}
