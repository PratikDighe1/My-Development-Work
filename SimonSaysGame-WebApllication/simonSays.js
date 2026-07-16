let gameSeq= [];
let userSeq= [];


let started= false;
let level= 0;

document.addEventListener('keypress', function(){
    if(started == false){
        console.log('game is started');
        started= true;

        levelUp();
    }
});

let h2= document.querySelector('h2');
function levelUp(){
    level++;
    h2.innerText= `Level ${level}`;

    let randIdx= Math.floor(Math.random()*3)+1;
    let randBtn= document.querySelector(`.c${randIdx}`);
    gameSeq.push(`c${randIdx}`);
    console.log(gameSeq)
    btnFlash(randBtn);
}

function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    }, 250);
}

let allBtn =document.querySelectorAll('.btn');
for(btn of allBtn){
    btn.addEventListener('click', btnPress);
}

function btnPress(){
    console.log(this);
    let btn= this;
    btnFlash(btn);

    btnId= btn.getAttribute('id');
    userSeq.push(btnId);
    console.log(userSeq);

    if(gameSeq.length == userSeq.length){
        for(let i=0; i<gameSeq.length; i++){
                if(gameSeq[i] != userSeq[i]){
                    resetGame();
                }
        }
        userSeq=[];
        levelUp();
    }
}
 
function resetGame(){
    setTimeout(function(){
        h2.innerText= "Prees any key to start the Game";
    }, 3000);

    gameSeq=[];
    userSeq=[];
    level=0;
    started=false;

    h2.innerText= `OOP'S Somethig's get wrong. Try Again.`;
}



