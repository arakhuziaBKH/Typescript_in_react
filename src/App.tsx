function identity <T, U> (value: T, data: U){
  if (typeof value == "string" && typeof data == "number"){
    return `hello ${value} and ${data}`;
  }
}

const SaySomething = <T,> (value: T): T => value;

const sayHello = SaySomething<string>("Hello");
const sayNumber = SaySomething<number>(433);

// generis in arrays
function getFirstItem<T>(items: T[]): T{
  return items[0];
}
console.log(getFirstItem<number>([22,33,44]));
console.log(getFirstItem<string>(["Aa", "Bb", "Cc"]));

function getLastItem<T>(items: T[]): T{
  return items[items.length - 1];
}
console.log(getLastItem<object>([{a:"A"}, {b:"B"}, {c:"C"}]));

// converting a value to an array
const convertingValueToArray = <T,>(value: T): T[] => [value];

// functuon to search in an array 
function findItem<T>(
  items: T[],
  callback: (item: T) => boolean
  ): T | undefined{
  return items.find(callback);
}
const users =[
  {id: 1, name: "Ali"},
  {id: 2, name: "Ahmad"},
  {id: 3, name: "Reza"}
];

const User = findItem(
  users,
  (item)=> item.id == 2
)


// generic arrays
    //method the first
      const scores: number[] = [20, 18, 15, 12,];
    //method the second
      const names: Array<string> = ["Ali", "Ahmad ", "Reza"];

// Union Type arrays
  const values: (string | number)[] = [
    "Ali",
    25,
    "Sara",
    35
  ];

const mixedValues: (string | number)[] = [
  "sara",
  100,
  "sport"
]

const oneTypeValueAccetedInArray: string[] | number[] = [
  1,
  2,
  3,
];

//readonly arrays
const readonlyArray: readonly number[] = [
  1,2,3,4,5
];
const numbers: ReadonlyArray <number> = [1,2,3,4,5,6];


//Generic types 
  type Box<T> = {
    value: T;
  }
type NumberBox = Box<number>;
type StringBox = Box<string>;
type UserBox = Box<{id: number, name: string}>
// Usage
    const numberBox: NumberBox = {value: 100}
    const stringBox: StringBox = {value: "ali"}
    const userBox: UserBox = {
      value:{
      id: Date.now(),
      name: "ali"
    }}


// Generic Response 
    type ApiResponse<T> = {
      message: string;
      success: boolean;
      data: T;
    }

  type User = {
    id: number;
    name: string;
    email: string
  }

  type Product = {
    id: number;
    title: string;
    price: number
  }


  type UsersApiResponse = ApiResponse<User[]>
  type UserApiResponse = ApiResponse<User>

  type ProductsApiResponse = ApiResponse<Product[]>
  type ProductApiResponse = ApiResponse<Product>

  const userResponse: UserApiResponse = {
    message: "user created successfully",
    success: true,
    data:
      {
        id: 1,
      name: "Ali",
      email: "arysnabkh@gmail.com"
      }
  }

  const usersResponse: UsersApiResponse = {
    success: true,
    message: "users get Fetched",
    data: [
      {
        id: 2,
        name: "Reza",
        email: "reza@gmail.com"
      },
      {
        id: 3,
        name: "naser",
        email: "naser@gmail.com"
      }
    ]
  }


const productResponse: ProductApiResponse = {
    message: "user created successfully",
    success: true,
    data:
      {
        id: 1,
      title: "Laptop",
      price: 3000
      }
  }

  const productsResponse: ProductsApiResponse = {
    success: true,
    message: "users get Fetched",
    data: [
      {
        id: 2,
        title: "Lg Printer",
        price: 1500
      },
      {
        id: 3,
        title: "canon scaner",
        price: 2000
      }
    ]
  }

// Advanced ApiResponse Generic Types
type AdvApiResponse <TData, TError = null> = {
  success: boolean;
  data: TData | null ;
  error: TError
}

type AdvUser = {
  id: number;
  name: string
}

type ApiError ={
  code: number;
  message: string
}

type advApiResponse = AdvApiResponse<AdvUser>;
type userErrprResponse = AdvApiResponse<AdvUser, ApiError>

export default function App(){
  console.log(identity<string, number>("ali", 233));

  return (
    <p>hi</p>
  );
}