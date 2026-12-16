// Optional property
type User = {
    id: number,
    name: string,
    email: string,
    phone: string,
    description?: string
}
const user: User = {
    id: 1,
    name: "Ali",
    email: "ali@gmail.com",
    phone: "0912345678",
}

// Readonly proprty 
interface Product {
    readonly id: number,
    title: string,
}
const product: Product = {
    id: 1,
    title: "test"
}
product.id = 2 // Error : cannot reassign readonly proprty

// readonly in arrays
const roles: readonly string[] = [
    "Admin",
    "employee",
    "manager",
    "user"
]
roles.push("Supervisor"); //Error
roles[1] = "editor" // Error


const types: ReadonlyArray <string> = [
    "Box",
    "Weighting",
    "Pairs"
]


// readonly tuples
type Coordinates = readonly [number, number];

const location: Coordinates = [35.265, 32.567];