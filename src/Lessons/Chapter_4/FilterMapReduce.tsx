const prices: number[] = [1_000, 25_400, 210_000, 32_600];
const doubledPrice = prices.map((price) => price * 2)

type User = {
    id: number,
    name: string,
    email: string,
    isActive: boolean
}

const users: User[] = [
    {id: 1, name: "Ali", email: "ali@gmail.com", isActive: true},
    {id: 2, name: "Reza", email: "reza@gmail.com", isActive: true},
    {id: 3, name: "Ahmad", email: "ahmad@gmail.com", isActive: false}
];

const usersStatuses = users.map((user) => user.isActive);


// Converting one object to another one
    type Product = {
        id: number,
        title: string,
        price: number,
        stock: number
    }

const products: Product[] = [
    {id: 1, title: "Laptop", price: 5000, stock: 10},
    {id: 2, title: "Optical Mouse", price: 1000, stock: 5},
    {id: 3, title: "Monitor", price: 1500, stock: 7}
];

const convertedProduct = products.map((product) => {product.id, product.title})

// Generic with MAP() 
    // generic map() signature 
        //map<U>(callback: (value: T) => U): U[];
        const numbers: number[] = [1, 2, 3];
        const names = numbers.map((item) => {
          return `Number ${item}`;
        });


// filter method 
const nums: number[] = [1,2,3,4,5,6,7,8,9,10];
const evenNums: number[] = nums.filter((num) => num % 2 === 0);

const prices2: number[] = [1200, 5090, 2000, 4609, 7860];
const expensivePrices: number[] = prices2.filter((price) => price >= 1000);

type Product2 = {
    id: number;
    title: string;
    price: number;
    stock: number;
    isAvailable: boolean
}

const productsT: Product2[] = [
    {id: 4, title: "Smart Phone", price: 4300, stock: 15, isAvailable: true},
    {id: 5, title: "Mouse Pad", price: 300, stock: 25, isAvailable: false},
    {id: 6, title: "Modem", price: 400, stock: 5, isAvailable: true},
    {id: 7, title: "Webcam", price: 430, stock: 10, isAvailable: false}
];

const availableProds = productsT.filter((prod) => prod.isAvailable === true);


// type predicate
type User2 = {
  id: number;
  name: string;
  email?: string;
};

const users2: User2[] = [
  { id: 1, name: "Ali", email: "ali@example.com" },
  { id: 2, name: "Sara" },
  { id: 3, name: "Ahmad", email: "ahmad@example.com" },
];
const userWithEmail = users2.filter(
    (user): user is User2 & {email: string} =>
    typeof user.email === "string");


// reduce method 
const prcs: number[] = [100,200, 300 , 400];
const totalPrcs = prcs.reduce((sum, prc) => sum + prc);


// calculating products total prices
const totalPrices = products.reduce((total, product) => total + product.price, 0)