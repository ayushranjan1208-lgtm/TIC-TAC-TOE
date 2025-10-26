let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector(".reset");
let new_btn = document.querySelector("#new");
let msg_container = document.querySelector(".msg-box");
let msg = document.querySelector("#msg");

let turnO = true;
let click = 0;
let winning_cond = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click",function(){
        if(turnO){
            box.innerText = "O";
            turnO = false;
        } else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        click++;
        let check = checkWinner();
        if(click===9 && check===false){
            drawMessage();
        }
    })
});

function showWinner(winner){
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disableboxes();
}

function drawMessage(){
    msg.innerText = `Draw`;
    msg_container.classList.remove("hide");
    disableboxes();
}
const checkWinner = () => {
    for (let cond of winning_cond){
        let val1=boxes[cond[0]].innerText;
        let val2=boxes[cond[1]].innerText;
        let val3=boxes[cond[2]].innerText;
        if(val1!="" && val2!="" && val3!=""){
            if(val1==val2 && val2==val3){
                showWinner(val1);
                return true;
            }
        }
    }
    return false;
}

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
    }
}

const resetGame = () => {
    turnO=true;
    click=0;
    enableboxes();
    for(let box of boxes){
        box.innerText = "";
    }
    msg_container.classList.add("hide");
}

reset_btn.addEventListener("click",resetGame);
new_btn.addEventListener("click",resetGame);
