let userScore = 0;
let compScore = 0;

const choices=document.querySelectorAll(".choice");
const Userscore=document.querySelector("#user-score")
const Compscore=document.querySelector("#comp-score")

const genCompChoice=()=>{
    const options =["rock","paper","scissors"];
   const randIdx= Math.floor(Math.random()*3);
   return options[randIdx];
}
const drawGame=()=>{
    console.log("Game was Draw");
     msg.innerText="Game was Draw,Play Again.";
      msg.style.backgroundColor="black";
}


const showWinner=(userWin,userChoice,compchoice)=>{
if (userWin){
    userScore++;
    Userscore.innerText=userScore;
    console.log(`You Won! ${userChoice} beats ${compchoice}`);
    msg.innerText="You Won";
    msg.style.backgroundColor="green";
}else{
    compScore++;
    Compscore.innerText=compScore;
    console.log(`You Loose! ${compchoice} beats your ${userChoice}`);
    msg.innerText="You Loose";
     msg.style.backgroundColor="red";
}
};




const playGame=(userChoice)=>{
    console.log("user choice =",userChoice);
    const compchoice= genCompChoice();
    console.log("computer Choice=",compchoice) 


    if(compchoice===userChoice){
    drawGame();}
    else{
        let userWin=true;

        if(userChoice==="rock"){
          userWin=  compchoice==="paper"?false:true;//scissors ,paper
        }else if(userChoice==="paper"){
         userWin= compchoice==="scissors"?false:true;
        }else(userChoice==="scissor")
          {  userWin= compchoice==="rock"?false:true;
        }

        showWinner(userWin,userChoice,compchoice);

    }

};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice= choice.getAttribute("id");
        playGame(userChoice);
    })
})


