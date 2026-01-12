function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = "";

    if (randomNumber === 0) {
        computerChoice = "rock";
    } else if (randomNumber === 1) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }

    return computerChoice;
}

function playRound(humanChoice) {
    if (humanScore === 5 || computerScore === 5) {
        rounds = 0;
        humanScore = 0;
        computerScore = 0;
        while (results.firstChild) {
            results.firstChild.remove();
        }
    }

    const computerChoice = getComputerChoice();
    let result = "";

    if (humanChoice === computerChoice) {
        result = "Draw!";
    } else {
        if (humanChoice === "rock") {
            if (computerChoice === "paper") {
                result = "Computer wins!";
                computerScore++;
            } else {
                result = "You win!";
                humanScore++;
            }
        } else if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                result = "You win!";
                humanScore++;
            } else {
                result = "Computer wins!";
                computerScore++;
            }
        } else {
            if (computerChoice === "rock") {
                result = "Computer wins!";
                computerScore++;
            } else {
                result = "You win!";
                humanScore++;
            }
        }
    }

    rounds++;
    const roundResult = document.createElement("p");
    roundResult.textContent = `Round ${rounds}: ${result}`;
    results.appendChild(roundResult);

    if (humanScore === 5 || computerScore === 5) {
        const gameResult = document.createElement("p");
        gameResult.textContent = `Final score: YOU - ${humanScore}, COMPUTER - ${computerScore}. `;

        if (humanScore > computerScore) {
            gameResult.textContent += "You win! Congratulations!";
        } else {
            gameResult.textContent += "Computer wins! Better luck next time!";
        }

        results.appendChild(gameResult);
    }
}

const results = document.querySelector("#results");
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

let rounds = 0;
let humanScore = 0;
let computerScore = 0;

rock.addEventListener("click", () => { playRound("rock") });
paper.addEventListener("click", () => { playRound("paper") });
scissors.addEventListener("click", () => { playRound("scissors") });
