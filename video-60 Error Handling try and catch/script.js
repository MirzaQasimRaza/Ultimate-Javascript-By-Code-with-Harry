setTimeout(()=>{
    console.log("Hacking wifi... Please wait...");
},1000)

// console.log(John) ---> Error show karega aur age ka setTimeout print nahi hone dega.
// agr ap chahte hain ke error bhale ajaye lekin apki script run hoti rahe tou phir below kaam kareingy.


try{
    setTimeout(()=>{
        // console.log(John); baghair try catch ke red wala error dega. ---> Check notes
        try{
            console.log(John);
        }
        catch(error){
            console.log(error);
        }
    },100)
    // console.log(John);
}
catch(error){
    console.log(error);
}

setTimeout(()=>{
    console.log("Fetching username and password... Please wait...");
},2000)

setTimeout(()=>{
    console.log("Hacking John's facebook id... Please wait...");
},3000)

setTimeout(()=>{
    console.log("Username and password of John (+443221000053) fetched... ");
},4000)

