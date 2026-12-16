type UserId = number;
type Username = string;
type Email = string;
type UserStatus= boolean;
type DisplayUser = () => string

interface User {
    id: UserId;
    username: Username;
    email: Email,
    isActive: UserStatus
    displayUser: DisplayUser
}

const user: User = {
    id: 1,
    username: "Ali",
    email: "aryanabkh@gmail.com",
    isActive: true,

    displayUser: () =>{
        return `
           Id: ${this.id} \n 
           Username:  ${this.username} \n
           Email:  ${this.email} \n 
            Status: ${this.idActive}
        `
    }
}


type MathOperation = (numA: number, numB: number) => number
const addition: MathOperation = (numA, numB) => numA + numB;
const multiplication: MathOperation = (numA, numB) => numA * numB;