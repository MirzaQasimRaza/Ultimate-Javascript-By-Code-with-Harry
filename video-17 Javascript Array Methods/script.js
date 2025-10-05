let num = [1,2,3,34,4];
console.log(typeof num);

let b = num.toString();
console.log(b)
console.log(typeof b);

let c = num.join("and");
console.log(c)

// pop exisiting array mein sey element nikal deta hai (last element ko)

let r = num.pop(); // pop returns the pop element
console.log(num,r)

// modify original array and add element at the last

r = num.push(56);
console.log(num);

// shift = phely element ko remove kardega

r = num.shift();
console.log(num);

r = num.unshift(11);
console.log(num);