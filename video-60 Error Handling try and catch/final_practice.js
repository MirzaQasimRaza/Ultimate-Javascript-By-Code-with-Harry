setTimeout(()=>{
    console.log("Hacking into Jack's Computer.");
},1000)

// console.log(Jack);

try {
    console.log(jack);
}
catch(error){
    console.log(error);
}

try{
    setTimeout(()=>{
        console.log(jack);
    },100)
}
catch(error){
    console.log(error);
}

try{
    setTimeout(()=>{
        try{
            console.log(jack);
        }
        catch(error){
            console.log(error);
        }
    },100)
}
catch(error){
    console.log(error);
}

setTimeout(()=>{
    console.log("Username and password detected....");
},2000)

setTimeout(()=>{
    console.log("Deleting files from the computer...");
},3000)

setTimeout(()=>{
    console.log("Computer is hacked successfully.");
},5000)