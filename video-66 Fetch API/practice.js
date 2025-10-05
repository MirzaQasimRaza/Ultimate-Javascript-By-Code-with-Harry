let fetchWeather = fetch("https://goweather.xyz/weather/London");

fetchWeather.then((response)=>{
    return response.json();
})
.then((response)=>{
    console.log(response);
})