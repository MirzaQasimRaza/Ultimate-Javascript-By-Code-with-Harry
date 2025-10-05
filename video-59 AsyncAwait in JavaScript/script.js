async function Qasim(){
let karachiWeather = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("38 Deg");
    },2000)
})

let murreeWeather = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("-5 Deg");
    },7000)
})

    // karachiWeather.then(alert);
    // murreeWeather.then(alert);

    console.log("Fetching Karachi Weather please wait...");
    let karachiW = await karachiWeather;
    console.log("Karachi Weather has been fetched : " + karachiW);

    console.log("Fetching Murree Weather please wait....");
    let murreeW = await murreeWeather;
    console.log("Murree Weather has been fetched : " + murreeW);

    return [karachiW,murreeW];

}

async function cherry(){
    console.log("Hey I am cherry and I am waiting");
}

const main1 = async () => {

    console.log("Welcome to weather control room");
    // let a = Qasim();
    // console.log(a); // wait karna phir fulfilled show hoga.
    
    let a = await Qasim();
    let b = await cherry();
    
    // a.then((value)=>{
    //     console.log(value);
    // }) -----> Yeh comment isliye kiya hai kyunke ab a mein value ajaye gi not promise
    // .then wala kaam tab karte hain jab promise return karna hota hai

}

// Note --> Agar ap cherry function ko without async ke run karo gey tou woh async function ke beech mein hi execute hojayega

main1();