function loadScript(src,callback){
    let script = document.createElement("script");

    script.src = src;

    script.onload = function(){
        console.log("Script is loaded with SRC: " + src);
        callback(null,src);
    }

    script.onerror = function(){
        console.log("Error in SRC: " + src);
        callback(new Error("Error in loading script"));
    }

    document.body.appendChild(script);

}

function Hi(error,src){
    if(error){
        console.log(error);
        return;
    }
    else{
        alert("Hi: " + src);
    }
}

function Hello(error,src){
    if(error){
        console.log(error);
        return;
    }
    else{
        alert("Hello: " + src);
    }
}

loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",Hi,Hello);