const choices = document.querySelectorAll(".choice");

const resultText = document.getElementById("result");

const userScoreText = document.getElementById("user-score");

const computerScoreText = document.getElementById("computer-score");

let userScore = 0;
let computerScore = 0;

choices.forEach(choice => {

  choice.addEventListener("click", () => {

    const userChoice = choice.dataset.choice;

    const computerChoice = getComputerChoice();

    const result = getResult(userChoice, computerChoice);

    showResult(result, userChoice, computerChoice);
  });

});

function getComputerChoice(){

  const options = ["rock", "paper", "scissors"];

  const randomIndex = Math.floor(Math.random() * 3);

  return options[randomIndex];
}

function getResult(user, computer){

  if(user === computer){
    return "draw";
  }

  if(
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ){
    return "win";
  }

  return "lose";
}

function showResult(result, userChoice, computerChoice){

  if(result === "win"){
    userScore++;
    userScoreText.innerText = userScore;

    resultText.innerText =
      `You Win! ${capitalize(userChoice)} beats ${capitalize(computerChoice)}`;
  }

  else if(result === "lose"){
    computerScore++;
    computerScoreText.innerText = computerScore;

    resultText.innerText =
      `You Lose! ${capitalize(computerChoice)} beats ${capitalize(userChoice)}`;
  }

  else{
    resultText.innerText =
      `It's a Draw! You both chose ${capitalize(userChoice)}`;
  }
}

function capitalize(word){
  return word.charAt(0).toUpperCase() + word.slice(1);
}