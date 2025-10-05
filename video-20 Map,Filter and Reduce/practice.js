// map method

let arr1 = [4,2,1,3,5];

let a = arr1.map((value,index,array)=>{
    return value+1;
})

console.log(a);

// filter method

let arr2 = [3,4,10,12,18];

let b = arr2.filter((value)=>{
    return value<10;
})

console.log(b);

// reduce method

let arr3 = [1,2,3,4,5];

let c = arr3.reduce((a,b)=>{
    return a+b;
})

console.log(c);