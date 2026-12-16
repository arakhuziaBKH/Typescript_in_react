interface User  {
    id: number,
    name: string,
    email: string,
    isActive: boolean
}

interface Costumer extends User {
    totalOrders: number,
    previlages: string[]
}
const costumer: Costumer = {
    id: 1,
    name: "Ali",
    email: "aryanabkh@gmail.com",
    isActive: true,
    totalOrders: 4,
    previlages: ["create", "edit"]
}


// multi extends interface 
interface PersonalInfo {
    fname: string,
    lname: string,
    age: number
}

 interface ContactInfo {
     email: string,
     phone: string,
 }

interface TestCostumer extends PersonalInfo, ContactInfo {
    costumerId: number,
    totalOrders: number,  
}

const testCostumer: TestCostumer = {
    fname: "Ali",
    lname: "Bakhtiari" ,
    age: 34,
    email: "aryanabkg@gmail.com",
    phone: "09192558571",
    costumerId: 2,
    totalOrders: 6
}