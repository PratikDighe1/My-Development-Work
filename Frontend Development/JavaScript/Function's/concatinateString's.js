// Code for concatinate string's from array of string's.

function concatString(arr){
    let str;
    for(let i=0; i<arr.length; i++){
        str = str + arr[i];
    }
    return str;
}

let string= concatString(['pratik','Sandip', 'Dighe']);
console.log(string);