// Litrral types 
    let role: "admin" = "admin";
    let dice: 5 = 5;
    let bool: true = true;

    type HttpRedponseCode = 200 | 201 | 404;
    let response: HttpRedponseCode = 200;
    response = 404
    // response = 450 // Error

// Unoion types with literal types 
type RequestStatus = "Loading" | "Success" | "Error";


// Type Litral in objects
type  User = {
    id: number ,
    name: string,
    role: "Admin" | "user" | "Guest",
    isActive: true | false 
}