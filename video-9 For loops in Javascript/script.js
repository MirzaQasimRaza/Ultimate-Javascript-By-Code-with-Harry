let sum = 0;
let n = prompt("Enter the value of n");
n = Number.parseInt(n);

for(let i=1; i<3; i++){
    sum += i;
}

console.log("The sum of first " + n + " nature numbers is: " + sum);