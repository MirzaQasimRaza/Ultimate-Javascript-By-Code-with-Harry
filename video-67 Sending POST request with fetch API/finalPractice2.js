async function createTodo1(){
    let options1 = {
        method : "POST",
        headers : {
            "Content-Type" : "application/json",
        },
        body : JSON.stringify({
            title : "Fetch-API-1",
            createdBy : "Qasim",
            Id: 20512,
        })
    }

    let response = await fetch('https://jsonplaceholder.typicode.com/posts',options1);
    let getData = await response.json();
    return getData;
}

async function main1(){
    let value = await createTodo1();
    console.log(value);
}

main1();

async function createTodo2(todo){
    let options2 = {
        method : "POST",
        headers : {
            "Content-Type" : "application/json",
        },
        body : JSON.stringify(todo),
    }

    let response = await fetch('https://jsonplaceholder.typicode.com/posts',options2);
    let getData = response.json();
    return getData;
}

async function getUserID(userID){
    let getID = await fetch(`https://jsonplaceholder.typicode.com/posts/${userID}`);
    let id = await getID.json();
    return id;
}

async function main2(){
    let todo = {
        title : "Fetch-API-2",
        createdby : "Mirza Qasim Raza",
        Id : 20512,
        email : "qasim@gmail.com",
    }

    let data = await createTodo2(todo);
    console.log(data);

    let getID = await getUserID(57);
    console.log(getID);

}

main2();

// PUT REQUEST

async function updateTodo(userID, updatedTodo) {
  let options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTodo),
  };

  let p = await fetch(`https://jsonplaceholder.typicode.com/posts/${userID}`, options);
  let value = await p.json();
  return value;
}

async function main3() {
  let updatedTodo = {
    id: 1, // keep the same ID when updating
    title: "Updated Fetch-API-3",
    createdBy: "John Doe",
    email: "JohnDoe69@gmail.com",
  };

  let value = await updateTodo(1, updatedTodo);
  console.log("PUT Response:", value);
}

main3();

/*

 --------> Inline object creation for fetch

    fetch("https://api.example.com/todos/1", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: 1,
    title: "Buy bread",
    completed: false
  })
});

*/