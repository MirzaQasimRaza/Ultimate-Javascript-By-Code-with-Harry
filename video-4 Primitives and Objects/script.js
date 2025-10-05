// nn bb ss u  ---> Null Number Boolean BigInt String Symbol Undefined

let a = null;
let b = 123;
let c = true;
let d = BigInt(567) + BigInt(3);
let e = Symbol("I am a Symbol");
let f = undefined;

console.log(a,b,c,d,e,f);
console.log(typeof a,typeof b,typeof c,typeof d,typeof e,typeof f);

// Objects 

const obj = {
    name: "Harry",
    ID: 20512,
}

console.log(obj)

/* QUICK QUIZ Write a javascript program to store name,phonenumber and marks of a student using objects */

const object = {
    name : "Qasim",
    phone_number : "0348-3003629",
    marks : 50,
    isStudent : true,
}

console.log(object)
console.log(object[isStudent])