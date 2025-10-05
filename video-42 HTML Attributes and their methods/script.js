// using attribute method to check the class of an element with help of id

// let a = first.getAttribute("class");

let first = document.getElementById("first");

console.log(first); // returns the class inside of element which has id of first

console.log(first.hasAttribute("class")); // returns true because it has attribute class
console.log(first.hasAttribute("style")); // returns false because it doesnt have attribute style

// setAttribute ---> If attribute already exist(class,style etc), will update it otherwise will create it

first.setAttribute("class","value");
// first.setAttribute("style","background-color: red");
console.log(first.hasAttribute("class"));

// remove attribute

first.removeAttribute("class");
console.log(first.hasAttribute("class")); // returns false

// attributes

console.log(first.attributes);

// use of data - attributes

console.log(first.dataset);
console.log(first.dataset.game); // returns mario
console.log(first.dataset.player); // returns qasim 
