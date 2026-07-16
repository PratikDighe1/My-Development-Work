
function savetoDB(data, success, failure){
    let internetSpeed= Math.floor(Math.random()*10)+1;

    if(internetSpeed > 4){
        success();
    }
    else{
        failure();
    }
}

savetoDB('apna college', 
    ()=>{
        console.log('Success: your data was saved.');
        savetoDB('hello world',
            ()=> {
                console.log('Success2: your data2 was saved.');
            },
            ()=> {
                console.log('weak connection. data was not saved');
            }
        );
    }, 
    ()=>{
        console.log('weak connection. data was not saved');
    });

    // callBack nesting => callBack hell