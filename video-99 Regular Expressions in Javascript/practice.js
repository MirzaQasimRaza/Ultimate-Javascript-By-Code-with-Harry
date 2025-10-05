// Replace all 
const regx1 = /very/g;
const result1 = "Qasim is a very very very very nice student";
console.log(result1.replace(regx1,"VERY"));

// replace all the spaces with dashes

const result2 = "Qasim is a dev".replace(/\s/g,"-");
console.log(result2);

// extract all the numbers from the string
const result3 = "Qasim's number is 0300-1234567".match(/\d+/g);
console.log(result3);

// test if string contains particular character/characters
const result4 = /qasim/i.test("My name is Qasim");
console.log(result4);

// test for valid email
const email = "qasim123@gmail.com";
const isValid = /^\S+@\S+\.\S+$/.test(email);
console.log(isValid);
