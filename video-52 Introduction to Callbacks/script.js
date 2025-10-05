// Example of Synchronus Programming ---> line by line code execution hona

// let a = prompt("Enter your name");
// let b = prompt("Enter your age");

// console.log("Your name is " + a + " and your age is " + b);
// alert("Your name is " + a + " and your age is " + b);

// Asynchronus Programming

// console.log("Start");
// setTimeout(function(){
//     console.log("Hey I am good");
// }, 3000);
// console.log("End");

// Results ---> Start phle print hoga phir End print hoga phir setTimeout wala function run hoga
// Reason ---> asynchronus function background mein chla jata hai aur time ke according phir execute hoga.

/*  Call backs  */

function loadScript(src, callback){
    let script = document.createElement("script");
    script.src = src;
    script.onload = function() {
        console.log("Loaded script with SRC: " + src);
        callback(null,src);
    }
    script.onerror = function() {
        console.log("Error loading script with SRC: " + src);
        callback(new Error("Src got some error"));
    }
    document.body.appendChild(script);
}

function hello(error,src){
    if(error){
        console.log(error);
        return;
    }
    alert("Hello " + src);
}

function goodmorning(error,src){
    if(error){
        console.log(error);
        return;
    }
    alert("Good Morning " + src);
}

loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",hello);

