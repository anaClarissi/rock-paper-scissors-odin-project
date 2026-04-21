let humanScore = 0;

let computerScore = 0;

function playGame() {

    humanScore = 0;

    computerScore = 0;

    for (let round = 1; round <= 5; round++) {

        console.log(`---- ROUND ${round} ----`)

        const computerChoice = getComputerChoice();

        const humanChoice = getHumanChoice();

        playRound(humanChoice, computerChoice);

    }

    console.log("Final Score:");
    console.log(`You: ${humanScore}`)
    console.log(`Computer: ${computerScore}`)

    if (humanScore > computerScore) {

        console.log("You are the winner!")

    } else if (computerScore > humanScore) {

        console.log("Computer is the winner!")

    } else {

        console.log("It's a tie!");

    }

}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {

        console.log("It's a tie!")
        
        return;

    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors")  ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {

        humanScore++;

        console.log("You Win!");

    } else {

        computerScore++;

        console.log("You Lost!");

    }

}

function choice(number) {

    const choiceList = ["rock", "paper", "scissors"];

    return choiceList[number];

}

function getComputerChoice() {
    
    const random = Math.floor(Math.random() * 3);

    return choice(random);

}

function getHumanChoice() {

    const humanChoice = Number(prompt("Choice: 0-rock | 1-paper | 2-scissors : "));

    return choice(humanChoice);

}

playGame();