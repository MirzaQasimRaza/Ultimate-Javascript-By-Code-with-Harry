// const regexr = "";
const regex = /very/g // This is called regular expression jiski wajah sey ap ek word ko harjah iske characters change karsakte hain.
const text = "Qasim is a very very very nice boy";
// console.log(text.replace("very","VERY")); This will change only one very at the start.
console.log(text.replace(regex,"VERY"));

// replace all the spaces with dashes

const result1 = "Qasim is a dev".replace(/\s/g,"-");
console.log(result1);

// Extract all numbers from a string
const result2 = "My number is 03001234567".match(/\d+/g);
console.log(result2);

// Test if string contains qasim
const result3 = /qasim/i.test("My name is Qasim"); // /word/i means to ignore case sensitivity like lowercase and uppercase
console.log(result3);

const email = "test@gmail.com";
const isValid = /^\S+@\S+\.\S+$/.test(email);
console.log(isValid);