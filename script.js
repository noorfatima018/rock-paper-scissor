let youscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#you-score");
const compscorepara=document.querySelector("#comp-score");


const drawgame=()=>{
     msg.innerText="Game was Draw. play Again";
     msg.style.backgroundColor="#867474ff";
}

const showwinner=(userwin)=>{
    if(userwin){
        youscore++;
        userscorepara.innerText=youscore;
        msg.innerText="you Win!";
        msg.style.backgroundColor="green";
    }
    else{
         compscore++;
        compscorepara.innerText=compscore;
         msg.innerText="you lose.";
         msg.style.backgroundColor="red";
    }
}

const gencomputerchoice=()=>{
    const options=["rock" , "paper" , "scissors"];
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}



const playgame = (userchoice) =>{
 
  // generate computer choice
  const compchoice=gencomputerchoice();
  

  if(userchoice==compchoice){
    // game draw
    drawgame();}
  else{
     let userwin=true;

    if(userchoice=="rock"){
        // scissor, paper
        userwin=compchoice=="paper"? false:true;  
  }
  else if(userchoice="paper") {
    // scissor , rock
    userwin=compchoice=="scissors"?false:true;
  } else{
    userwin=compchoice=="rock"?false:true;
  }
  showwinner(userwin);
}
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    })
})

