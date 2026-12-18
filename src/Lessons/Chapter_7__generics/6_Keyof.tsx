interface User {
    id: number,
    name: string,
    email: string,
    age: number,
}

type UserKeys = keyof User; // output : "id" | "name" | "email";

function getProperty<T, K extends keyof T>(object: T, key: K): T[K]{
    return object[key];
}
const user: User = {
  id: 1,
  name: "Ali",
  email: "ali@example.com",
  age: 28,
};
const userName = getProperty(user, "name");
const userAge = getProperty(user, "age");
const userEmail = getProperty(user, "email");
const userId = getProperty(user, "id");



interface ExmProduct {
    id: number,
    title: string,
    price: number,
    inStock: boolean
}

function updateProperty<T, K extends keyof T>(
    object: T,
    key: K,
    value: T[K]
){
    return {
        ...object,
        [key]: value
    }
}

const exmProduct: ExmProduct = {
    id: 1,
    title: "Laptop",
    price: 5900,
    inStock: true
}

const updatedExmProduct = updateProperty(
    exmProduct,
    "title",
    "AllInOne"
);

function updateProductProperty<T, K extends keyof T>(
    object: T,
    key: K,
    value: T[K]
){
    return {
        ...object,
        [key]: value
    }
}




// example: sorting entity based on a property 
interface SrtUser {
    id: number, 
    name: string,
    email: string,
    age: number
}

type Comparable = string | number;

function sortByProperty<
  T,
  K extends keyof T
>(
  items: T[],
  key: K & (T[K] extends Comparable ? K : never)
): T[] {
  return [...items].sort((a, b) => {
    const first = a[key] as Comparable;
    const second = b[key] as Comparable;

    if (first < second) return -1;
    if (first > second) return 1;

    return 0;
  });
}