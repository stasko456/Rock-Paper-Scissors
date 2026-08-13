let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "Rock";
    } else if (choice === 1) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Choose between Rock, Paper or Scissors:")

    if (!choice) {
        console.log("No input provided.");
        return null;
    }

    switch (choice.trim().toLocaleLowerCase()) {
        case "rock":
            return "Rock";
        case "paper":
            return "Paper";
        case "scissors":
            return "Scissors";
        default:
            console.log(`There is no such choice: ${choice}!`);
            return null;
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "Draw. There is no winner!";
    } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
        return "You won!";
    } else if (humanChoice === "Paper" && computerChoice === "Rock") {
        return "You won!";
    } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
        return "You won!";
    } else {
        return `You've lots! ${computerChoice} beats ${humanChoice}.`
    }
}

function playGame() {
    let count = 0;
    let humanSelection;
    let computerSelection;
    let result;
    for (let i = 1; i <= 5; i++) {
        count++;
        console.log(`Round ${count}`)
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        result = playRound(humanSelection, computerSelection);
        if (result === "You won!") {
            humanScore++;
        } else {
            computerScore++;
        }
        console.log(result);
        console.log(`Current score: Human:${humanScore}; Computer:${computerScore}.`)
    }
}

playGame();