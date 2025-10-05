let marks_class_12 = [91,82,63,84,false,"Not Present"];
console.log(marks_class_12);
console.log(marks_class_12[0]);
console.log(marks_class_12[1]);
console.log(marks_class_12[2]);
console.log(marks_class_12[3]);
console.log(marks_class_12[4]);
console.log(marks_class_12[5]);
console.log(marks_class_12[6]); // undefined ayega kyunke kuch hai hi nahi

// Length 
console.log("The length of marks_class_12 array is: ",marks_class_12.length);

// Fun Fact ---> Length 1 2 3 sey start hota hai aur ginti 0 1 2 3 sey start hoti hai

marks_class_12[6] = 86; // Adding new value to the array
marks_class_12[0] = 96; // Changing value of index 0
console.log(marks_class_12);
console.log(typeof marks_class_12); // Type of array is object

// Printing array elements using for loop
console.log("Array Elements using For Loop");
for(let i=0; i<marks_class_12.length; i++){
    console.log(marks_class_12[i]);
}