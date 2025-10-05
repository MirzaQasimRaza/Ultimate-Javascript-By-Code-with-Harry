let num = [1,2,3,4,5,6,7,8,9];
delete num[0]
console.log(num);
console.log(num.length); // Bhaley delete hojaye lekin memory mein uski location allocate hogae hogi so 9

let a1 = [1,2,3]
let a2 = [4,5,6]
let a3 = [7,8,9]

console.log("Array after concatination")
console.log(a1.concat(a2,a3)) // returns a new array does not change exisiting array

// Sorts array alphabetically

let numbers = [32,22,11,5,2,3,1]
console.log(numbers.sort());

// sorting arrays in ascending order --> below is the solution

const compare = (a,b) => {
    return a-b;
}
console.log("Array sorted in ascending order");
console.log(numbers.sort(compare)); // Agar decending order mein chahiye sorting tou b-a kardo

// reverse

console.log(numbers.reverse())

// splice and slice

let numbers1 = [551,22,3,14,5,6,7,8,229];
console.log("Using splice in array");
let deletedValues = numbers1.splice(2,3,1024,1025,1026,1027); // 3 ka matlab hai usko mila kar agey ke 3 elements jesey yahan 3 sey lekar 14,5 tak
console.log(numbers1); // Original Array ko modify karta hai
console.log(deletedValues) // jo values delete kardi thi woh ajayein gi.

// slice ---> Creates a new array

let array = [1,2,3,4,5];

let newArray = array.slice(2);
console.log("The new array after using slice function is ",newArray);


