let humanScore = 0;
let computerScore = 0;

const buttonChoices = document.querySelectorAll(".btn");
// const results = document.querySelector(".results");
const result = document.querySelector(".result");
const score = document.querySelector(".score");

function getHumanChoice(event) {
    return event.target.dataset.choice;
}

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) return "Rock";
    else if (choice === 1) return "Paper";
    else return "Scissors";
}

buttonChoices.forEach((button) => {
    button.addEventListener("click", (e) => {
        let humanChoice = getHumanChoice(e);
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    })
});

function playRound(humanChoice, computerChoice) {
    result.textContent = "";
    score.textContent = "";
    if (humanChoice === computerChoice) {
        result.textContent = "Draw. There is no winner!";
    } else if (
        (humanChoice === "Rock" && computerChoice === "Scissors") ||
        (humanChoice === "Paper" && computerChoice === "Rock") ||
        (humanChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result.textContent = `You won! ${humanChoice} beats ${computerChoice}.`;
        humanScore++;
    } else {
        result.textContent = `You've lost! ${computerChoice} beats ${humanChoice}.`
        computerScore++;
    }

    score.textContent += `Scores: Human score: ${humanScore}; Computer score: ${computerScore}`;

    checkGameWinner();
}

function checkGameWinner() {
    if (humanScore === 5) {
        result.textContent = "You've WON!";
        score.textContent = `Human score:${humanScore}; Computer score:${computerScore}`;
        resetGame();
    } else if (computerScore === 5) {
        result.textContent = "You've LOST!";
        score.textContent = `Human score:${humanScore}; Computer score:${computerScore}`;
        resetGame();
    }
}

function resetGame() {
    humanScore = 0;
    computerScore = 0;
}