async function WeatherReport(){
    let karachiWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("38 Degree");
        },4000)
    })

    let murreeWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("-8 Degree");
        },7000)
    })

    console.log("Fetching Weather of Karachi...");
    let karachiW = await karachiWeather;
    console.log("Karachi's Weather is: ",karachiW);
    
    console.log("Fetching Murree's Weather...");
    let murreeW = await murreeWeather;
    console.log("Murree's Weather is: ",murreeW);

    return [karachiW,murreeW];

}

async function cherry(){
    console.log("I am cherry and I am not a promise.");
}

async function main(){
    let report = await WeatherReport();
    let Cherry = await cherry();
}

main();