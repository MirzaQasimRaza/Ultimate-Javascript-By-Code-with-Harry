let promise = new Promise(function(resolve,reject){
    alert(" I am an alert inside of promise");
})


console.log("Hello 1");

setTimeout(function(){
    console.log("Hello 2 in 2 seconds");
},2000)

console.log("My name is " + " Hello 3 ");