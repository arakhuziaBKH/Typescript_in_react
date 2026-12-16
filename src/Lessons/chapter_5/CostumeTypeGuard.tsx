// Costume type guard : 
// Custom Type Guard یک تابع معمولی JavaScript است که داخل آن یک یا چند بررسی زمان اجرا (Runtime Check) انجام می‌دهیم؛ اما در TypeScript، خروجی آن را به شکل خاصی تعریف می‌کنیم تا کامپایلر بتواند نوع داده را محدود کند.
// Strocture :
// function isSomething(value: unknown): value is SomeType // type predicate
// {
  // Runtime checks
// }


// Exsmple : 
function isString(value: unknown): value is string {
  return typeof value === "string";
}

const value: unknown = "Hello Typescript World"
console.log(isString(value));

// Real world Example
interface User  {
    id: number,
    name: string,
    email: string,
    isActive: boolean
}

function isUser(value: unknown): value is User{
    if(typeof value !== "object" || value === null){
        return false;
    }

    if(!("id" in value)){
        return false
    }

    if(!("name" in value)){
        return false;
    }

    if(!("email" in value)){
        return false
    }

    if(!("isActive" in value)){
        return false;
    }

    return (
        typeof value.id === "number" &&
        typeof value.name === "string" &&
        typeof value.email === "string" &&
        typeof value.isActive === "boolean"
    );
}
const data: unknown = {
  id: 1,
  name: "Ali",
  email: "ali@example.com",
  isActive: true,
};

if (isUser(data)) {
  console.log(data.name);
  console.log(data.email);
  console.log(data.id);
}

// Type guard in type union
interface Admin {
    id: number,
    name: string,
    role: "Admin",
    permissions: string[]
}
interface Costumer {
    id: number,
    name: string,
    role: "Costumer",
    purchaces: number
}
type Account = Admin | Costumer;

function isAdmin(account: Account): account is Admin {
    return account.role === "Admin";
}

function showAccount (account: Account){
    if(isAdmin(account)){
        console.log(account.permissions);
    }else{
        console.log(account.purchaces)
    }
}

// Costume type Guard in arrays and filter()
const values: unknown[] = [
  {
    id: 1,
    name: "Ali",
    email: "ali@example.com",
    isActive: true,
  },
  "Hello",
  100,
  {
    id: 2,
    name: "Sara",
    email: "sara@example.com",
    isActive: false,
  },
  {
    id: "three",
    name: "Reza",
    email: "reza@example.com",
    isActive: true,
  },
];

const users = values.filter(isUser);


// creating Type Guard for API datase
async function getUser(): Promise<User | null>{
    const response = await fetch("https://www.jsonplaceholder.typicode.com/users");

    if (!response.ok){
        throw new Error("Something went wrong with fetching data");
    }

    const data: unknown = await response.json();

    if(!isUser(data)){
        return null
    }

    return data;
}