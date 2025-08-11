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
