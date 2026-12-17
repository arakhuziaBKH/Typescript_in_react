// Generic Function تابعی است که یک یا چند پارامتر نوع (Type Parameter) دریافت می‌کند و بر اساس آن‌ها، نوع پارامترها و خروجی تابع را مشخص می‌کند.
// Example : 
function identity<T>(value: T): T {
    return value;
}


// Auto inference generic function 
function autoInferFunc<T>(value: T): T{
    return value
}
autoInferFunc(100);
autoInferFunc("Ali");
autoInferFunc(true)
autoInferFunc({id: 1, name:"Ali", isActive: true})

// Explicit type Argument
function explArgFunc<T>(value: T): T {
    return value
}
explArgFunc<string>("Ali");
explArgFunc<number>(1009);
explArgFunc<boolean>(false);
explArgFunc<object>({
    id: 2,
    name: "Ahmad",
    isActive:false
});


// Real life Example 
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

interface Product {
  id: number;
  title: string;
  price: number;
  inStock: boolean;
}

interface Order {
  id: number;
  userId: number;
  totalPrice: number;
  status: "pending" | "completed" | "cancelled";
}

function returnData<TData>(data: TData): TData {
    return data;
}

const user: User = {
  id: 1,
  name: "Ahmad",
  email: "ahmad@example.com",
  isActive: true,
};

const product: Product = {
  id: 101,
  title: "Laptop",
  price: 1200,
  inStock: true,
};

const order: Order = {
  id: 5001,
  userId: 1,
  totalPrice: 1200,
  status: "completed",
};

const returnedUser = returnData(user);

const returnedProduct = returnData(product);

const returnedOrder = returnData(order);



// Generic Function And Arrays
function getFirstItem<T>(items: T[]): T | undefined {
    return items[0]
}
const numArr: number[] = [1,2,3,44,55];
const strArr: string[] = ["Ali", "Ahmad", "Reza"];
const users: User[] = [
  {
    id: 1,
    name: "Ahmad",
    email: "ahmad@example.com",
    isActive: true,
  },
  {
    id: 2,
    name: "Ali",
    email: "ali@example.com",
    isActive: false,
  },
];

const firstUser = getFirstItem(users);
getFirstItem(numArr);
getFirstItem(strArr);

function getLastItem<T>(items:T[]): T | undefined {
    return items[items.length -1]
}
getLastItem(numArr);
getLastItem(strArr);
getLastItem(users);

// reverse Array items 
function reverseArray<TData>(arr: TData[]): TData[] {
    return [...arr].reverse();
}
reverseArray(numArr);
reverseArray(strArr);



// wrapping values in an array 
function wrapInArray<T>(value:T): T[] {
    return [value]
}
wrapInArray("ali") // ["ali"]
wrapInArray(100) // [100]


// mixing values into array
function addToArray<T>(arr: T[], newValue: T): T[]{
    return [...arr, newValue]
}
addToArray(numArr, 109)
addToArray(strArr, "Masoud");
addToArray(users,{
    id: 4,
    name: "Madoud",
    email: "masoud@gmail.com",
    isActive: true
});



// generic function and function type 
function execute<T>(
    value: T,
    callback: (value:T) => void
): void {
    callback(value)
}
execute("Ali Mohammad", (value) => console.log(value.toUpperCase()));

execute(100, (val) => {
    console.log(val.toFixed(2));
});


// Generic function and promises 
async function createPromise<T>(value: T): Promise<T>{
    return value;
}

const newPromise = createPromise("Ahmad");
const userPromise = createPromise(users)

async function showUsers(){
    const result = await createPromise(users);

    result.map((user) => {
        console.log(user.name);
        console.log(user.email);
    });
}


// Generic Function with arrow function 
// Structure 
const grnArrowFunc = <T,>(value: T):T => {
    return value
};
const stringArrowGeneric = grnArrowFunc("Ali");
const numArrowGeneric = grnArrowFunc(100);
const boolArrowGeneric = grnArrowFunc(true);
