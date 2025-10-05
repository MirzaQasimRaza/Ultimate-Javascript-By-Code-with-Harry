let promise = fetch("https://goweather.xyz/weather/London");

// AJAX = Asynchronus Javascript And XML
// response/value.json() ==> returns javascript object.
// response.text() ===> returns a string
// Can only run 1 either response.json or response.text
// Request headers ===> ko use kareingy.
// Response headers ===> ko print kareingy.

promise.then((response)=>{
    console.log(response.status);
    console.log(response.ok);
    console.log(response.headers)
    return response.json();
})
.then((response)=>{
    console.log(response);
})