// Print `Hello Word` 5 Times Using SetInterval() and SetTimeOut() function.

let id= setInterval( () => {
    console.log('Hello world');
}, 2000);

setTimeout( () => {
    clearInterval(id);
    console.log('interval run are stopped.');
}, 10000);