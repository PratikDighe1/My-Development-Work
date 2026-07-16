//Code to check every element's in an array are multiple of ten or not.

let arr= [50, 80, 120, 80];

let ans= arr.every( (el)=> (el%10 == 0) );
console.log(ans);
