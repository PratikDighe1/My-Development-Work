// code for guessing favorite movie
let movie= "avatar";
let guess= prompt("Guess movie name:");
//using while loop
while((guess!=movie)&&(guess!="quite")){
    console.log(`Your Entered Movie name ${guess} is Wrong.`);
    console.log("Enter again...");
    guess= prompt('Guess the movie name:');
}
if(guess==movie){
    console.log("Congratulation! your entered movie name is correct.");
}
else{
    console.log(`Thank you for using our System.\nOur movie name was an ${movie}.\nVisit again.`)
}