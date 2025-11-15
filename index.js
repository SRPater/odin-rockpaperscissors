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

function getHumanChoice() {
    return window.prompt("Call it!").toLowerCase();
}

function playRound() {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        console.log("It's a draw!");
    } else {
        if (humanChoice === "rock") {
            if (computerChoice === "paper") {
                console.log("You lose! Paper wraps Rock.");
                computerScore++;
            } else {
                console.log("You win! Rock crushes Scissors.");
                humanScore++;
            }
        } else if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                console.log("You win! Paper wraps Rock.");
                humanScore++;
            } else {
                console.log("You lose! Scissors cut Paper.");
                computerScore++;
            }
        } else {
            if (computerChoice === "rock") {
                console.log("You lose! Rock crushes Scissors.");
                computerScore++;
            } else {
                console.log("You win! Scissors cut Paper.");
                humanScore++;
            }
        }
    }
}

function playGame() {
    console.log("Start game!");

    for (let i = 0; i < 5; i++) {
        console.log(`Round ${i + 1}:`);
        playRound();
    }

    console.log("Game over!");

    if (humanScore > computerScore) {
        console.log("You win!");
    } else if (computerScore > humanScore) {
        console.log("You lose!");
    } else {
        console.log("It's a draw!");
    }

    console.log(`Your score: ${humanScore}`);
    console.log(`Computer score: ${computerScore}`);
}

let humanScore = 0;
let computerScore = 0;

playGame();
