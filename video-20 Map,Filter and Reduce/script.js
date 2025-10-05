// creates a new array by performing some operations on the elements of an array

// When we use forEachLoop? ---> jab existing array mein koi operation perform karna hota hai
// When we use map? ---> jab new array create karna hota hai existing array mein operation karke

let arr = [45,23,21];

let a = arr.map((value,index,array)=>{
    console.log(value,index,array);
    return value + 1;
})

console.log(a) // Original Array Does Not Modify

// Filter Method ---> Also creates a new array. Filters an array with values that passes a test.

let arr2 = [45,23,21,0,3,5];

let b = arr2.filter((value)=>{
    return value<10;
})

console.log(b); // Original Array Does Not Modify

// Reduce Method ---> Reduces an array to a single value

let arr3 = [1,8,7,11];

let c = arr3.reduce((a,b)=>{
    return a+b;
})

console.log(c);