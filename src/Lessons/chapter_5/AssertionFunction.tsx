function assertIsString(value: unknown): asserts value is string {
    if(typeof value !== "string"){
        throw new Error("value must be a string")
    }
}

const value: unknown = "Hello React+Typescript";
console.log(assertIsString(value));


// Create Assert function for a real model
interface User {
    id: number,
    name: string,
    email: string,
    isActive: boolean
}

function assertIsUser(value: unknown): asserts value is User {
    if(typeof value !== "object" || value === null){
        throw new Error("User must be an object");
    }

    if(Array.isArray(value)){
        throw new Error("User cannot be an array")
    }

    if(
        !("id" in value) || 
        !("name" in value) ||
        !("email" in value) ||
        !("isActive" in value)
    ){
        throw new Error ("Object properties are missing");
    }

    if (
    typeof value.id !== "number" ||
    typeof value.name !== "string" ||
    typeof value.email !== "string" ||
    typeof value.isActive !== "boolean"
  ) {
    throw new Error("User properties have invalid types");
  }
}


const data: unknown = {
  id: 1,
  name: "Ali",
  email: "ali@example.com",
  isActive: true,
};

assertIsUser(data);

console.log(data.name);
console.log(data.email);
console.log(data.id);


/// when the data us invalid
const data2: unknown = {
  id: "one",
  name: 100,
  email: null,
  isActive: "yes",
};
assertIsUser(data);
console.log(data.name);





// Assert Condition 
function assert(condition: unknown, message: string): asserts condition{
    if(!condition){
        throw new Error(message)
    }
}

// exsmple :
interface Usr {
    id: number,
    name: string
}

function getUser(usr: Usr | null): string{
    assert(usr !== null, "user not found");

    return usr.name;
}

// type assertion operator = as
type Test = {
    id: number,
    title: string,
    iaActive: boolean
}

const test: unknown = {
    id: 1,
    name: "Ali",
    isActive: true
}
const testData = test as Test;



// Type guard
function printValue(value:  string | number){
    if(typeof value === "string"){
        console.log(value.toUpperCase());
    }else{
        console.log(value.toFixed(2));
    }
}

//  costume type guard 
interface TestUser {
    id: number,
    name: string,
    email: string
}

function isUser(value: unknown): value is TestUser{
    if(typeof value !== "object" || value === null){
        return false
    }

    if(
        !("id" in value) ||
        !("name" in value) ||
        !("email" in value)
    ){
        return false
    }

    return (
        typeof value.id === "number" &&
        typeof value.name === "string" &&
        typeof value.email === "string"
    )
}

if(isUser(test)){
    console.log(test.name)
}else{
    console.log("Invalid user")
}


// Assertion Function 
function assertIsTestUser(value: unknown): asserts value is TestUser{
    if(typeof value !== "object" || value === null){
        throw new Error("User must be an object");
    }

    if(
        !("id" in value) ||
        !("name" in value) ||
        !("email" in value)
    ){
        throw new Error("User properties are misding");
    }

    if(
        typeof value.id !== "number" ||
        typeof value.name !== "string" ||
        typeof value.email !== "string"
    ){
        throw new Error("Invalid User properties")
    }
}


// examples 

// type assertion
async function getTestUser(): Promise<TestUser | null>{
    const response = await fetch("api/users");

    if(!response.ok){
        throw new Error("Something went wrong fetching data")
    }

    const data: unknown = await response.json()

    return data as TestUser;
}


// tyope guard
async function getTestUser2(): Promise<TestUser> {
  const response = await fetch("/api/users/1");

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  const data: unknown = await response.json();

  if (!isUser(data)) {
    throw new Error("Invalid user data");
  }

  return data;
}



// assertion Function
async function getTedtUser3(): Promise<TestUser> {
  const response = await fetch("/api/users/1");

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  const data: unknown = await response.json();

  assertIsUser(data);

  return data;
}