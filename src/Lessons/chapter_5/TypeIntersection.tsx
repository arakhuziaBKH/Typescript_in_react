type Person = {
    firstName: string,
    lastName: string,
}
type JobInfo = {
    jobTitle: string,
    salary: number
}
type AccountInfo = {
    username: string,
    isActive: boolean
}
type PersonalInfo ={
    email: string,
    phone: string,
}

type Employee = {
    id: number
}
    & Person 
    & JobInfo 
    & AccountInfo 
    & PersonalInfo ;

const employee: Employee = {
    id: 1,
    
    firstName: "Ali Mohammad",
    lastName: "Bakhtiari",
    
    jobTitle: "Senior web developer",
    salary: 5000,
    
    email: "ali@gmail.com",
    phone: "09102558571",
    
    username: "arakhuzia",
    isActive: true
    
}

type Admin = {
    id: number | string,
    permissions: string[]
}
type User = {
    id: number | string,
    name: string,
}

type AdminUser = {
    isActive: boolean,
} & Admin & User;

const adminUser: AdminUser = {
    id: 3,
    permissions: ["edit", "create", "delete"],
    name: "Ali",
    isActive: true
}
const adminUser2: AdminUser ={
    id: "USR-2",
    permissions: ["create", "edit"],
    name: "Ahmad",
    isActive: false
}


// Type intetsection with interface 
interface AdminInterface  {
    id: number | string
    permissions: string[],
}
interface UserInterface {
    name: string,
    role: string,
    isActive: boolean
}

interface AdminUserInterface extends AdminInterface, UserInterface  {
    mobile: string,
    address: {
        country: string,
        city: string,
        postalCode: number
    } 
}

const userAdmin: AdminUserInterface ={
    id: 4,
    permissions: ["edit", "create"],
    name: "ahmad",
    role: "manager",
    isActive: true,
    mobile: "09192558571",
    address: {
        country: "Iran",
        city: "Tehran",
        postalCode: 11223344
    }
}

type TestOne = {
    id: number,
    title: string
}

type TestTow = {
    quantity: number,
    isActive: boolean
}

function printInfo (data: TestOne | TestTow): void{
    if("title" in data){
        console.log(data.title)
    }
    else{
        console.log(data.quantity)
    }
}
printInfo({id: 1, title: "Test one"});