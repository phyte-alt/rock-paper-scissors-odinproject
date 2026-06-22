let playerChoice;
let computerChoice;
let randnumb;
let playerScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll('.btns');
const roundOutcome = document.getElementById('roundOutcome');
const pScore = document.getElementById('playerScore');
const cScore = document.getElementById('computerScore');

//
buttons.forEach((button)=>{button.addEventListener('click', ()=>{
    playerChoice = button.id;
    getComputerChoice();
    playRound(playerChoice, computerChoice);
});
});

// computer choice: gets a random num between 0-2, stores the number as rock, paper, scissors" 
function getComputerChoice() {
    let randnumb = Math.floor(Math.random() * 3);
    if (randnumb ==  0) {
        computerChoice = "Rock";
    }
    else if (randnumb == 1) {
            computerChoice = "Paper";
        } 
        else {
            computerChoice = "Scissors";
        }     
    return computerChoice;
}

// plays a round of the game: displays and tracks who won 
function playRound(a, b) {
    if(a == b){
        roundOutcome.innerHTML = `Draw! you both chose ${a}`;
    }
        else if (a == "Rock" && b == "Scissors" || a == "Paper" && b == "Rock" || a == "Scissors" && b == "Paper"){
            roundOutcome.innerHTML = `You win! ${a} beats ${b}`;
            playerScore++;
            pScore.innerHTML = `Player: ${playerScore}`;
        }
        else {
            roundOutcome.innerHTML = `You lose! ${b} beats ${a}`;
            computerScore++;
            cScore.innerHTML = `Computer: ${computerScore}`;
        }
    anyoneWon();
}

// declares any winners and resets the game
function anyoneWon() {
    if (computerScore >= 5){
        roundOutcome.innerHTML = `Computer is the first to reach 5 wins!`;
        reset();
    }
    else if (playerScore >= 5){
        roundOutcome.innerHTML = `Player is the first to reach 5 wins!`;
        reset();
    }
}

//resets the game
function reset() {
    playerScore = 0;
    computerScore = 0;
    cScore.innerHTML = `Computer: ${computerScore}`;
    pScore.innerHTML = `Player: ${playerScore}`;
}
