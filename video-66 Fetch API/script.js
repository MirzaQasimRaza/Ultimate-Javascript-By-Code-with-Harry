let p = fetch("https://goweather.xyz/weather/Miami");

p.then((response)=>{
    console.log(response.status); // return 200
    console.log(response.ok); // return true
    console.log(response.headers);
    return response.json();
})
.then((response)=>{
    console.log(response);
})

// request.header

let res = fetch(url,{
    headers: {
        authentication: "Seed",
    }
})