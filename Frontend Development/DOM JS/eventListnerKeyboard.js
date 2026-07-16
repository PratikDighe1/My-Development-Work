let inp= document.querySelector('input');

inp.addEventListener('keydown', function(event){
    console.log('code= ', event.code); //arrowUp(U) arrowDown(D) arrowLeft(L) arrowRight(R)
    if(event.code == 'KeyU'){
        console.log('character moves up');
    }
    else if(event.code == 'KeyD'){
        console.log('character moves down');
    }
    else if(event.code == 'KeyL'){
        console.log('character moves left');
    }
    else if(event.code == 'KeyR'){
        console.log('charater moves right');
    }
    else{
        console.log('Invalid key Entered...');
    }
})