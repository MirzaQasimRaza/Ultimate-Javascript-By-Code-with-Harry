async function WeatherReport(){
    let karachiWeather = new Promise(function(resolve,reject){
        setTimeout(()=>{
            resolve("37 Degrees.");
        },3000)
    })

    let MurreeWeather = new Promise(function(resolve,reject){
        setTimeout(()=>{
            resolve("-8 Degrees.");
        },7000)
    })

    console.log("Fetching Karachi Weather...");
    let kW = await karachiWeather;
    console.log("Karachi weather is: " + kW);
    console.log("Fetching Murree Weather...");
    let mW = await MurreeWeather;
    console.log("Murree weather is: " + mW);

    return [kW,mW];

}

async function Introduction(){
    console.log("Hello My Name is Qasim.");
}

async function Ending(){
    console.log("Thanks for hearing today's weather report.");
}


async function main(){
    let intro = await Introduction();
    let wR = await WeatherReport();
    let end = await Ending();
}

main();