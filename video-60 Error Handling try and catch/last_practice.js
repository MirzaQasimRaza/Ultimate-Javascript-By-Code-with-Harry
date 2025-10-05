setTimeout(()=>{
    console.log("Hacking into Jack's account....");
},1000)

// console.log(jack); ----> Agey ka program run nahi hoga = red error ayega.

try{
    console.log(jack);
}
catch(error){
    console.log(error); // no red error anymore
}

try{
    setTimeout(()=>{
        console.log(jack);
    },100)
}
catch(error){
    console.log(error) // ----> Will throw red error.
}

// This program will work perfectly.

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
    console.log("Password and Username detected....");
},2000)

setTimeout(()=>{
    console.log("Cleaning files....");
},3000)

setTimeout(()=>{
    console.log("Computer hacked successfully....");
},4000)