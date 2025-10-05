// Method - 1

async function createTodo1(){
    let options1 = {
        method : "POST",
        headers : {
            "Content-type" : "application/json",
        },
        body : JSON.stringify({
            title : "Fetch-API",
            Made_by : "Mirza Qasim Raza",
            userID : 20512,
        })
    }

    let r1 = await fetch('https://jsonplaceholder.typicode.com/posts',options1);
    let response = await r1.json();
    return response;

}

async function main1(){
    let fetchdata = await createTodo1();
    console.log(fetchdata);
}

main1();

// Method - 2

async function createTodo2(todo){
    let options2 = {
        method : "POST",
        headers: {
            "Content-type" : "application/json"
        },
        body : JSON.stringify(todo),
    }

    let r2 = await fetch('https://jsonplaceholder.typicode.com/posts',options2);
    let response = await r2.json();
    return response;

}

async function getuserID(userID){
    let getid = await fetch('https://jsonplaceholder.typicode.com/posts' + userID);
    let gi = await getid.json();
    return gi;
}

async function main2(){
    let todo = {
        name : "Mirza Qasim Raza",
        semester : "3rd",
        userID : 20512,
    }

    let todor = await createTodo2(todo);
    console.log(todor);
    console.log(getuserID(20512));
}

main2();