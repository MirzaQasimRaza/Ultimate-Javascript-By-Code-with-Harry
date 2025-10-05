class Employee {
    logIn(){
        console.log(`Employee has logged in.`);
    }

    logOut(){
        console.log(`Employee has logged out.`);
    }

    requestLeave(leaves){
        console.log(`Employee has requested for ${leaves} leaves`);
    }
}

class Programmer extends Employee {
    requestCoffee(x){
        console.log(`Employee has requested ${x} coffees.`);
    }

    // Override
    requestLeave(leaves){
        // console.log(`Employee has requested for ${leaves+1} leaves (One extra)`);
        super.requestLeave(4);
        console.log("One extra is leave is given by the company.");
    }
}

const employee = new Employee();

employee.logIn();
employee.requestLeave(3);

const programmer = new Programmer();
programmer.logIn();
programmer.requestLeave(3);