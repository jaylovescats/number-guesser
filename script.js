let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:
function generateTarget () {
  return Math.floor(Math.random() * 10);
}


const compareGuesses = (userGuess, computerGuess, targetNumber) => {
  let userDistance = Math.abs(targetNumber - userGuess);
  let computerDistance = Math.abs(targetNumber - computerGuess);
  if (userDistance >= computerDistance) {
    return true;
  } else if (computerDistance >= userDistance) {
    return false;
  } else {return 'human player wins'};
};

function updateScore (winner) {
  if (winner === 'human') {
    humanScore ++;
  } else {computerScore ++;}
};

let advanceRound = function () {
  currentRoundNumber++;
}