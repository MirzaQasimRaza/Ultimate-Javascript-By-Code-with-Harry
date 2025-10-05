let a = {
    name1 : "Qasim",
    language : "JavaScript",
    run : () =>{
        alert("self run");
    }
}

console.log(a);



let p = {
    run : ()=>{
        alert("run");
    }
}

// a.run() nahi hoga run

p.__proto__ = {
    name2 : "Jackie",
}

a.__proto__ = p;
a.run();
console.log(a.name2)

