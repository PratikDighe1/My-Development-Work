// callBack hell using promises.

function savetoDB(data){
    return new Promise((resolve, reject)=> {
        let internetSpeed= Math.floor(Math.random() * 10) + 1;
        if(internetSpeed > 4){
            resolve('success: data was saved.');
        }
        else{
            reject('failure: weak connection! data was not saved.');
        }
    });
}

savetoDB('apna college')                          // req=> promise object.   //call1
    .then( ()=> {                          
        console.log('data1 saved.');
        return savetoDB('hello world.');
    })
    .then( ()=> {
        console.log('data2 saved.');
        return savetoDB('rajat');
    })
    .then( ()=> {
        console.log('data3 saved.');
    })   
    .catch( ()=> {                                // Common catch block for both call's.
    console.log('promise was rejected.');
    }
);