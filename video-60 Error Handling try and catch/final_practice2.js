setTimeout(()=>{
    console.log("Hacking into your PC.");
},1000)

// console.log(jack); ===> Yeh program break kardega

try{
    console.log(jack);
}catch(error){
    console.log(error);
}

try{
    setTimeout(()=>{
        console.log(jack); // yeh red error throw karega
    },100)
}catch(error){
    console.log(error);
}

try{
    setTimeout(()=>{
        try{
            console.log(jack); // yahan red error nahi ayega kyunke try ke andar hai yeh.
        }catch(error){
            console.log(error);
        }
    },100)
}catch(error){
    console.log(error);
}

setTimeout(()=>{
    console.log("Deleting all files...");
},2000)

setTimeout(()=>{
    console.log("Taking control of the PC...");
},3000)

setTimeout(()=>{
    console.log("PC has been hacked successfully...");
},4000)