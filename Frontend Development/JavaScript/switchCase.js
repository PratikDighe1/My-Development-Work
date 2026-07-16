//code to check trafic light color to demonstrate their associative condition's
let color=`red`;
//switch
switch(color){
    case `red`:
        console.log(`Stop! the color of signal is red.`);
        break;
    case `yellow`:
        console.log(`Slow down! the color of signal is yellow.`);
        break;
    case `green`:
        console.log(`Go! the color of signal is green.`);
        break;
    default:
        console.log(`light has been broken...`);
}
alert(`somethimg is wrong!`)