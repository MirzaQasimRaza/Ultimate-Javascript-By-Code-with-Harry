async function weatherReport(){
    let karachiWeather = new Promise((resolve,reject)=>{
       setTimeout(()=>{
        resolve("38 Deg.");
       },2000)
    })

    let swatWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("-3 Deg.");
        },7000)
    })

    console.log("Fetching Karachi Weather...");
    let karachiW = await karachiWeather;
    console.log("Karachi Weather has been fetched: " + karachiW);

    console.log("Fetching Swat Weather...");
    let swatW = await swatWeather;
    console.log("Swat Weather has been fetched: " + swatW);

    return [karachiW,swatW];

}

async function report(){
    console.log("Welcome to Weather Control Room.");
    console.log("Reporting Weather of Karachi and Swat....");
}

async function Main(){
    let a = await report();
    let b = await weatherReport();
}

Main();
