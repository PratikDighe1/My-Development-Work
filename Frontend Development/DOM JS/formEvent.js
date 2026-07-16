let form= document.querySelector('form');

form.addEventListener('submit', function(event){
    event.preventDefault();
    console.log('form is submited');

    let inp= document.querySelector('input');
    console.log(inp.value);
})