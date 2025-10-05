let a = 1;
let b = 2;
let c = 3;

function onePlusAvg(a,b){
    console.log("Done");
    return 1 + (a+b)/2;
}

const sum = (a,b) =>{
    return a+b;
}

console.log("One plus average of a+b is : " + onePlusAvg(a,b));
console.log("One plus average of b+c is: " + onePlusAvg(b,c));
console.log("The sum of a + b is: " + sum(a,b));