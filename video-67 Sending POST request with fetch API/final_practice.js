// Method - 1

async function createTodo1(){
    let options = {
        method : "POST",
        headers : {
            "content-type" : "application/json",
        },
        body : JSON.stringify({
            title : "Fetch-API",
            Made_By : "Mirza Qasim Raza",
            userID : 20512,
            TimeCreated : "10:44 AM",
        })
    }

    let p = await fetch('https://jsonplaceholder.typicode.com/posts',options);
    let getData = await p.json();
    return getData;
}

const main1 = async() =>{
    let execute = await createTodo1();
    console.log(execute);
}

main1();

// Method - 2

async function createTodo2(todo){
    let options2 = {
        method : "POST",
        headers : {
            "Content-Type" : "application/json",
        },
        body : JSON.stringify(todo),
    }

    let p = await fetch('https://jsonplaceholder.typicode.com/posts',options2);
    let response = await p.json();
    return response;
}

async function getuserID(userID){
    let getID = await fetch(`https://jsonplaceholder.typicode.com/posts/${userID}`);
    let getid = await getID.json();
    return getid;
}

async function main2(){
    let todo = {
        title : 'Fetch-API2',
        createdBy : "Mirza Qasim Raza",
        userID : 50,
    }
    let executeTodo = await createTodo2(todo);
    console.log(executeTodo);
    let userid = await getuserID(50);
    console.log(userid);
}

main2();