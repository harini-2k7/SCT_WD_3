const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");

const restartBtn = document.getElementById("restartBtn");
const themeBtn = document.getElementById("themeBtn");

const pvpBtn = document.getElementById("pvpBtn");
const aiBtn = document.getElementById("aiBtn");

let board = ["","","","","","","","",""];
let currentPlayer = "X";

let gameActive = true;
let vsComputer = false;

let scoreX = 0;
let scoreO = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

pvpBtn.addEventListener("click", () => {
    vsComputer = false;
    restartGame();
});

aiBtn.addEventListener("click", () => {
    vsComputer = true;
    restartGame();
});

cells.forEach(cell => {
    cell.addEventListener("click", cellClicked);
});

function cellClicked() {

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();

    if(vsComputer &&
       currentPlayer === "O" &&
       gameActive){

        setTimeout(computerMove,500);
    }
}

function switchPlayer(){

    currentPlayer =
    currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function checkWinner(){

    let won = false;

    for(let pattern of winPatterns){

        const [a,b,c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){

            won = true;

            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            statusText.textContent =
            `${currentPlayer} Wins! 🎉`;

            if(currentPlayer === "X"){
                scoreX++;
                scoreXText.textContent = scoreX;
            }else{
                scoreO++;
                scoreOText.textContent = scoreO;
            }

            gameActive = false;
            break;
        }
    }

    if(won) return;

    if(!board.includes("")){

        statusText.textContent =
        "It's a Draw 🤝";

        gameActive = false;
        return;
    }

    switchPlayer();
}

function restartGame(){

    board =
    ["","","","","","","","",""];

    gameActive = true;
    currentPlayer = "X";

    statusText.textContent =
    "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("winner");

    });
}

restartBtn.addEventListener(
    "click",
    restartGame
);

themeBtn.addEventListener(
    "click",
    () => {
        document.body.classList.toggle("dark");
    }
);

function computerMove(){

    let bestMove = getBestMove();

    board[bestMove] = "O";
    cells[bestMove].textContent = "O";

    checkWinner();
}

function getBestMove(){

    for(let i=0;i<9;i++){

        if(board[i] === ""){

            board[i] = "O";

            if(isWinner("O")){
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }

    for(let i=0;i<9;i++){

        if(board[i] === ""){

            board[i] = "X";

            if(isWinner("X")){
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }

    if(board[4] === ""){
        return 4;
    }

    const corners =
    [0,2,6,8]
    .filter(i => board[i] === "");

    if(corners.length){

        return corners[
            Math.floor(
                Math.random()*corners.length
            )
        ];
    }

    const empty =
    board
    .map((v,i)=>v===""?i:null)
    .filter(v=>v!==null);

    return empty[
        Math.floor(
            Math.random()*empty.length
        )
    ];
}

function isWinner(player){

    return winPatterns.some(pattern => {

        return pattern.every(
            index =>
            board[index] === player
        );

    });
}