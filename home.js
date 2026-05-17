let boxes=document.querySelectorAll(".box"); 

let turnOfX=true; 
let gameOn=true;

let turnNum=0; 
let below=document.getElementById("below"); 

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(!box.innerText && gameOn){
            if(turnOfX){
                box.innerText="X"; 
                winCheck();
            }else{
                box.innerText="O";     
                winCheck();
            }  

            if(gameOn){
                turnOfX=!turnOfX;
            }
            
        };


    });
});

const winPatterns=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]]; 

const winCheck=()=>{ 
    turnNum+=1;
    // box.innerText="X"; 
    for(let pattern of winPatterns){
        if(boxes[pattern[0]].innerText!=""){
            if(boxes[pattern[0]].innerText ==boxes[pattern[1]].innerText && boxes[pattern[0]].innerText ==boxes[pattern[2]].innerText){ 
                console.log(`${boxes[pattern[0]].innerText} Wins!`);  

                // givin o/p on screen
                below.innerText=`${boxes[pattern[0]].innerText} Wins!`;

                gameOn=false; 
                return true;                               
            }
        }
    }
    if(turnNum==9){ 
        console.log("Match Draw!"); //if it was a win at last turn - it would have been declared above and this part wont executen (cause we already return true there!)
        below.innerText="Match Draw !"
        gameOn=false;
    }
    
}

let reset=document.getElementById("reset");

reset.addEventListener("click",()=>{
    for(let box of boxes){
        box.innerText=""; 
        
    }
    turnOfX=true; 
    gameOn=true;
    turnNum=0;  
    below.innerText="";

})