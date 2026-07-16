let arr= [7,9,0,-2];
let n= prompt('Enter the number(1-4):');
if(n!=0 && n<=arr.length){
    let slice= arr.slice(0,n);
    console.log(`the first ${n} numbers are ${slice}`);
}
else{
    console.log('Number is not present.')
}