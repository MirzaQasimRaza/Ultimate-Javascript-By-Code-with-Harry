/*
let options = {
    method: "POST",
    headers: {
        "Content-type": "application/json"
    }, // object hai

    // JSON.stringify ---> Object ko string mein convert kardeta hai
    // JSON.parse ---> JSON string to object mein convert kardeta hai
    body: JSON.stringify({ 
    title: 'foo',
    body: 'bar',
    userId: 1,
    }),

}

fetch('https://jsonplaceholder.typicode.com/posts', options)
    .then((response) => response.json())
    .then((json) => console.log(json));
*/

// Method ----> 1

// async function createTodo(){
//     let options = {
//         method : "POST",
//         headers : {
//             "Content-type" : "application/json",
//         },

//         body : JSON.stringify({
//             title : "Qasim",
//             body : "Bhai",
//             id : 20512,
//         })
//     }

//     let p = await fetch('https://jsonplaceholder.typicode.com/posts',options);
//     let response = await p.json();
//     return response;
// }

// async function main(){
//     let todo = await createTodo();
//     console.log(todo);
// }

// Method ----> 2

async function createTodo(todo){
    let options = {
        method : "POST",
        headers : {
            "Content-type" : "application/json",
        },

        body : JSON.stringify(todo)
    }

    let p = await fetch('https://jsonplaceholder.typicode.com/posts',options);
    let response = await p.json();
    return response;
}

async function getTodo(id){
    let response = await fetch('https://jsonplaceholder.typicode.com/posts/' + id);
    let r = await response.json();
    return r;
}

async function main(){
    let todo = {
        title : "Qasim",
        body : "Bhai",
        id : 20512,
    }
    let todor = await createTodo(todo);
    console.log(todor);
    console.log(await getTodo(101));
}

main();