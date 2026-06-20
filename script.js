let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");

const genCompChoice=()=>{
    const options =["rock","paper","scissor"];
    const random = Math.floor(Math.random()*3);
    return options[random];

}
const drawGame=()=>{
    console.log("Game was draw");
    msg.innerText = "Game was draw. Play Again";
    msg.style.backgroundColor = "#99aef5";
}

const showWinner = (userWin, userChoice, computerChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you win");
        msg.innerText = `You Win ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "lightgreen";
    }else{
        computerScore++;
        computerScorePara.innerText = computerScore;
        console.log("you lose");
        msg.innerText=`You Lose ${computerChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}


const playGame=(userChoice)=>{
    console.log("user choice =",userChoice);//user choice 
    const computerChoice = genCompChoice()
    console.log("Comp choice =",computerChoice);//computer choice

    if(userChoice === computerChoice){
        const draw = drawGame();
        return draw;
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = computerChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = computerChoice === "scissor" ? false : true;
        }else{
            userWin = computerChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,computerChoice);
    }
    
}

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    
        
    });
});