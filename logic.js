let computerScore = 0;
let humanScore = 0;

function getComputerChoice() {
  // Computer chooses one of three string values randomly
  let min = 0;
  let max = 2;
  let num = Math.floor(Math.random() * (max - min + 1)) + min;

  let choice = num === 0 ? "rock" : num === 1 ? "paper" : "scissors";

  console.log(`getComputerChoice(): Computer has selected ${choice}!`);
  return choice;
}

function getHumanChoice() {
  // Prompt user for one of the three valid string values
  let choice = prompt(`Pick one of three options: 
    1. rock
    2. paper
    3. scissors`);
  choice = choice.toLowerCase();
  console.log(`getHumanChoice(): User has selected ${choice}!`);
  return choice;
}

function playGame() {
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log(`User and computer both choose ${humanChoice}! Tie!`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      console.log(
        `User selects ${humanChoice} and computer selects ${computerChoice}! User wins!`
      );
      humanScore++;
    } else {
      console.log(
        `User selects ${humanChoice} and computer selects ${computerChoice}! Computer wins!`
      );
      computerScore++;
    }
    return;
  }
  let numRounds = 5;
  for (let i = 0; i < numRounds; i++) {
    console.log(`Round #${i + 1}!`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }
  console.log(`Game statistics: 
    User wins: ${humanScore}
    User losses: ${computerScore}
    User ties: ${numRounds-humanScore-computerScore}`);
}

playGame();
