let num = [3,5,1,2,4]

for(let i=0; i<num.length; i++){
    console.log(num[i])
}

// Using forEach loop ---> Calls a function, once for each element in an array

console.log("Using For Each Loop");
num.forEach((element)=>{
    console.log(element*element);
})

// Array.from() HTML Collection ko array mein convert karne keliye use hota hai

let name1 = "Qasim";
let arr = Array.from(name1);
console.log(arr);

// For-of loop

for(let i of num){
    console.log(i);
}

// For-in loop

for(let item in num){
    console.log("Key" ,item," Values " , num[item])
}