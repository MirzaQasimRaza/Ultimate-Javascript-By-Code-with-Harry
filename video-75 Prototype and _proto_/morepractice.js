let a = {
    game : "Counter-Strike",
}

let b = {
    player : (name,game)=>{
        console.log(`My name is ${name} and I play this game named ${game} `);
    }
}

b.__proto__ = a;
b.player("Qasim",game);