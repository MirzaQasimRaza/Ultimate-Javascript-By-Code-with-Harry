const f = () =>{

    try{
        let a = 0;
        // console.log(p);
        console.log("Program ran successfully.");
        return;
    }
    catch(error){
        console.log("I am an error");
        console.log(p);
    }
    finally{
        console.log("I am finally and I always run.");
    }
}

f();