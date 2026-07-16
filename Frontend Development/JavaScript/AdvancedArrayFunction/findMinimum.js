// code to find min number from array using reduce function.

let arr= [2, 4, 3, 4, 3, 4];

let min= arr.reduce( (res=arr[0], el)=> {
    if(el>res){
        return res;
    }
    else{
        return el;
    }
});