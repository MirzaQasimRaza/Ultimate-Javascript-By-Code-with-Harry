async function weather(){
    let karachiWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("35 Degree's");
        },3000)
    })

    let IslamabadWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("25 Degree's");
        },7000)
    })

    let kw = await karachiWeather;
    console.log("Karachi Weather is: " + kw);
    let is = await IslamabadWeather;
    console.log("Islamabad Weather is: " + is);

    return [kw,is];

}

async function Introduction(){
    // console.log("My name is Qasim and today I will report you about the weather of Karachi and Islamabad");
    let start = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("My name is Qasim and today I will report you about the weather of Karachi and Islamabad");
        },1500)
    })

    let st = await start;
    console.log("Hello, " + st);

}

async function End(){
    // console.log("Thank you for listening.");
    let forending = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Thank you for listening");
        },9000)
    })

    let forend = await forending;
    console.log("That's for today. " + forend);
}

async function main(){
    let intro = await Introduction();
    let weatherReport = await weather();
    let ending = await End();
}

main();