// Method - 1

async function createTodo1(){
    let options1 = {
        method : "POST",
        headers : {
            "Content-Type" : "application/json",
        },
        body : JSON.stringify({
            title : "Fetch-API-1",
            createdBy : "Mirza Qasim Raza",
            userID : 20512,
            email : "qasim@gmail.com",
        })
    }

    let p = await fetch('https://jsonplaceholder.typicode.com/posts',options1);
    let response = p.json();
    return response;

}

async function main1(){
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

async function getID(userID){
    let id = await fetch(`https://jsonplaceholder.typicode.com/posts/${userID}`);
    let getid = await id.json();
    return getid;
}

async function main2(){
    let todo = {
        title : "Fetch-API-2",
        createdBy : "Mirza Qasim Raza",
        userID : 20512,
        gmail : "Qasim@gmail.com",
        course : "Javascript",
    }

    let getTodo = await createTodo2(todo);
    console.log(getTodo);
    let FetchUserID = await getID(10);
    console.log(FetchUserID);
}

main2();