// Escape Sequence Characters lagte 2 han lekin hotey 1 hain.

let name1 =  "Qasim"
console.log(name1.length);
console.log(name1.toUpperCase());
console.log(name1.toLowerCase());
console.log(name1.slice(2,4));
console.log(name1.slice(2));
console.log(name1.replace("Q","K"));

let name2 = "Bhai"
console.log(name1.concat(name2,"Yes"));
console.log(name1.concat(" is your ") + name2);

let name3 = "    QasimWithTrimMethod";
console.log(name3.trim());


// Important Note ---: Strings are immutable

let fr = "Hashmi"
fr[0] = "Q"
let fr1 = "Hasmi" + "Rashmi" + "Pashmi";
console.log(fr[0]);

for(let i=0; i<fr.length; i++){
    console.log(fr[i]);
}

console.log(fr1);