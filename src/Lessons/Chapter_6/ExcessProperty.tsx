// object literal 
type User = {
    id: number,
    name: string,
    email: string
}

const user: User = {
    id: 1,
    name: "Ali",
    email: "a@b.com",
    age: 28 // Error
}

// proxy variable
const userData = {
    id: 2,
    name: "Reza",
    email: "r@z.com",
    age: 32
}
const user2: User = userData;

// Excess proprty checking in method arguments 
interface Product {
    id: number,
    title: string,
    price: number,
}

function printProduct(product: Product): void {
    console.log(product.title)
}

printProduct({
    id: 1,
    title: "test",
    price: 2000,
    category: "testcategory" // error
});

const testProduct = {
    id: 2,
    title: "testProduct",
    price: 3000,
    cattegory: "TestCategory"
}

printProduct(testProduct)



// Satisfies 
interface TestUser {
    id: number,
    name: string,
    email: string
}

const testUset = {
    id: 3,
    name: "TestUser",
    email: "testUser@gmail.com"
}satisfies TestUser;