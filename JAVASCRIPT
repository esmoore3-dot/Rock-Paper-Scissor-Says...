// Get a random choice for the computer
function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber < 0.33) {
        return "rock";
    } else if (randomNumber < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Get the player's choice
function getHumanChoice() {
    let choice = prompt("Choose rock, paper, or scissors:");

    return choice.toLowerCase();
}

// Keep track of the scores
let humanScore = 0;
let computerScore = 0;

// Play one round of the game
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return "You win! " + humanChoice + " beats " + computerChoice;
    } else {
        computerScore++;
        return "You lose! " + computerChoice + " beats " + humanChoice;
    }
}

// Play the game for 3 rounds
function playGame() {
    humanScore = 0;
    computerScore = 0;

    for (let round = 1; round <= 3; round++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        console.log(playRound(humanSelection, computerSelection));
    }

    console.log("Your score: " + humanScore);
    console.log("Computer score: " + computerScore);

    if (humanScore > computerScore) {
        return "You win the game!";
    } else if (computerScore > humanScore) {
        return "You lose the game!";
    } else {
        return "The game is a tie!";
    }
}

// Start the game
console.log(playGame());
