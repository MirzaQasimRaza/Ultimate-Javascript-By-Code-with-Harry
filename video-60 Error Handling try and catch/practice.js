setTimeout(()=>{
    console.log("Hacking wifi... Please wait....");
},1000)

// console.log(Qasim) ---> will stop the program after first setTimeout.

// Below program will work

// try{
//     console.log(Qasim);
// }
// catch(error){
//     console.log(error);
// }

// Below Program will throw red error.

// try{
//     setTimeout(()=>{
//         console.log(Qasim);
//     },100)
// }
// catch(error){
//     console.log(error);
// }

// Below Program will work perfectly and will not throw red error

try{
    setTimeout(()=>{
        try{
            console.log(Qasim);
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
    console.log("Fetching username and password... Please wait....");
},2000)

setTimeout(()=>{
    console.log("Username and password of Qasim detected....");
},3000)

setTimeout(()=>{
    console.log("Qasim's username and password is hacked....");
},4000);