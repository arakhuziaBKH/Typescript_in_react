// union tyle in variable declaration
let userId: number | string ;

// type union in function parameters
function getUser(id: number | string): void{
    console.log(`user id is: ${id}`)
}
getUser(10);
getUser("110");

// union type in function return
function getValue(): number| string{
    const success = Math.random() >= 0.5 ;
    if(success){
        return "success";
    }
}


// union type in object type
type User = {
    id: number | string;
    name: string,
    email: string;
    role: string;
    status: boolean
}

const user: User = {
    id: "USR-1000",
    name: "Ali",
    email: "aryanabkh@gmail.com",
    role: "Admin",
    status: true
}

const user2: User = {
    id: 2,
    name: "Ahmad",
    email: "ahmad@gmail.com",
    role: "user",
    status: false
}
