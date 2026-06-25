let button=document.querySelectorAll(".box");
let resetButton=document.getElementById("resetButton");
let winnerDisplay=document.getElementById("winner");
let currentPlayer="O";
let gameActive=true;
let count=0;
button.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
        if(box.textContent=="" && gameActive){
            box.textContent=currentPlayer;
            if(box.textContent=="O"){
                box.style.color="blue";
                box.style.backgroundColor="lightblue";
            }
            else{
                box.style.color="red";
                box.style.backgroundColor="lightcoral";
            }
            if(checkWin()){
                winnerDisplay.textContent="Winner: "+ currentPlayer;
                // alert(`Player ${currentPlayer} wins!`);
                gameActive=false;
            }
            else if(checkDraw()){
                winnerDisplay.textContent="It's a draw!";
                // alert("It's a draw!");
                gameActive=false;
            }
            else{
                currentPlayer=currentPlayer=="X"?"O":"X";
            }
        }
    });
});

function resetGame(){
    button.forEach((box)=>{
        box.textContent="";
        winnerDisplay.textContent="";
        box.style.backgroundColor="";

    });
}
resetButton.addEventListener("click",()=>{
    resetGame();
    currentPlayer="O";
    count=0;
    gameActive=true;
    winnerDisplay.textContent="";
});

function checkWin(){
    const winConditions=[
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // columns
        [0,4,8],[2,4,6] // diagonals
    ];
    for(const condition of winConditions){
        const [a, b, c] = condition;
        if(button[a].textContent && button[a].textContent === button[b].textContent && button[a].textContent === button[c].textContent){
            return true;
        }
    }
    return false;
}


function checkDraw(){
    if(count===9 && !checkWin()){
        return true;
    }
}