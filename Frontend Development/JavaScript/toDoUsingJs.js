//System for functioning the to-do app
let todo= [];

let req= prompt("please enter your request:");

while(true){
    if(req == 'quit'){
        console.log('Quitting the app.');
        break;
    }
    else if(req == 'list'){
        console.log('-----------------');
        for(task of todo){
            console.log(task);
        }
        console.log('-----------------')
    }
    else if(req == 'add'){
        let task= prompt('please enter the task which you want to add');
        todo.push(task);
        console.log('task is added...');
    }
    else if(req == 'delete'){
        let el= prompt('enter the task which you want to delete:');
        let idx= todo.indexOf(el);
        todo.splice(idx,1);
        console.log('Task deleted...');
    }
    req= prompt("please enter your request:");
}