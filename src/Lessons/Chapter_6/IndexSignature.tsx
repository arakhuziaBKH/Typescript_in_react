// Index Signature روشی برای تعریف نوع کلیدها و مقادیر یک Object است، زمانی که نام کلیدها از قبل مشخص نیست.
// Structure: 
type Example = {
    [key: string]: number
}

// example :
type UsersScores ={
    [usernane: string]: number
}
const usersScores: UsersScores = {
    "Ali": 9,
    'reza': 7
}

type ErrorMessages = {
  [code: number]: string;
};
const errors: ErrorMessages = {
  400: "Bad Request",
  401: "Unauthorized",
  404: "Not Found",
  500: "Internal Server Error",
};


// Union usage in indexing signature 
type Settings = {
    [setting: string]: string | number | boolean | object
}
const settings: Settings = {
  language: "fa",
  fontSize: 16,
  darkMode: true,
  notifications: false,
  styles: {}
};

// unknown in indexing signature 
type Metadata = {
  [key: string]: unknown;
};
const metadata: Metadata = {
  title: "Laptop",
  price: 1200,
  active: true,
  tags: ["electronics", "computer"],
};
const value = metadata["price"];
// خطای TypeScript
value.toFixed(2); // Error , needs type narrowing
if (typeof value === "number") {
  console.log(value.toFixed(2));
}


type TestProduct = {
    appName:string,
    version: string,

    [key: string]: string
}

const testApp: TestProduct = {
    appName: "TestApp",
    version: "v.1.2",

    maxUser: 100 // Error
}

type AppConfig = {
    name: string,
    price: number, //Error

    [key: string]: string
}

type AppConfigs = {
    name: string,
    price: number,
    isActive: boolean,

    [key: string]: string | number | boolean
}

const appConfigs: AppConfigs = {
    name: "test",
    price: 2000,
    isActive: true,
    isAvailable: true,
    status: "Active"
}

// Record utility type
// Structure 
// Record <Key,Value> == {[Key: Value]}
type RecordUtility = Record <string , number>;
const recordUtility: RecordUtility = {
    first: 1,
    second: 2,
    third: 3
}

type Roles = "Admin" | "Manager" | "Costumer";
type RolePermissions = Record <Roles, boolean>;
const permissions: RolePermissions = {
    Admin: true,
    Manager: true,
    Costumer: true
}
