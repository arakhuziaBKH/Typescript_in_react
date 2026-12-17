function combine<T, U>(first: T, second: U): [T, U]{
    return [first, second]
}
const result = combine<number, string>(1, "Ali");


function mix<T, U>(first: T, second: U): [T, U]{
    return [first,second]
}

interface User {
    id: number,
    name: string,
    email: string
}
interface Product {
    id: number,
    title: string,
    price: number
}

function createPair<T, U>(
    first: T,
    second: U
): {
    first: T,
    second: U
}{
    return {
        first,
        second
    }
}
const user = {
  id: 1,
  name: "Ahmad",
  email: "ahmad@example.com"
};

const product = {
  id: 10,
  title: "Laptop",
  price: 1200
};

const resultTest = createPair(
  user,
  product
);


// Converting to values to one object 
function createObject<T,U>(key: T, value: U){
    return {
        key,
        value
    }
}
const result = createObject(
  "username",
  "Ahmad"
);

const productData = createObject(
  "product",
  {
    id: 10,
    title: "Laptop",
    price: 1200
  }
);



// Multiple Generic property in in a Generic Function 
type Pair<T, U> = {
    first: T,
    second: U
}

const userAndProduct: Pair<User, Product> = {
    first: {
    id: 1,
    name: "Ahmad",
    email: "ahmad@example.com"
  },

  second: {
    id: 10,
    title: "Laptop",
    price: 1200
  }
}

type OperationResult<T, E> = {
    data: T,
    error: E,
    success: boolean
}

interface ApiError {
    code: number, 
    message: string
}
const operationResult: OperationResult<User, ApiError> = {
    data: {
        id: 6,
        name: "Ahmad Reza",
        email: "ahmadReza@example.com"
    },
    error: {
        code: 200,
        message: 'operation was successful',
    },
    success: true
}


// Multiple generics in genetic interface 
interface TestPair<T, U> {
    first: T,
    second: U
}

const testPair: TestPair<string, number> = {
    first: "Ali",
    second: 300
}

// Example 
interface GGIUser {
    id: number,
    name: string
}
interface GGIProduct{
    id: number,
    title: string,
    price: number
}

interface Relation<T, U> {
    first: T,
    second: U
}

const relation: Relation<GGIUser, GGIProduct> = {
    first: {
        id: 7,
        name: "mansour"
    },
    second: {
        id: 4,
        title: "Optic Mouse",
        price: 2500
    }
}


// Three or more generics 
type Triple<T, U, V> = {
  first: T;
  second: U;
  third: V;
};
const data: Triple<string, number, boolean> = {
  first: "Age",
  second: 25,
  third: true
};

interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
}

interface Order {
  id: number;
  total: number;
}

type DashboardData<T, U, V> = {
  users: T[];
  products: U[];
  orders: V[];
};


const dashboard: DashboardData<User, Product, Order> = {
  users: [
    { 
        id: 1,
        name: "Ahmad",
        email: "ahmad@gmail.com"
    }
  ],

  products: [
    { id: 10, title: "Laptop", price: 5000 }
  ],

  orders: [
    { id: 100, total: 2500 }
  ]
};



// Related to eachother generics 
interface ApiResponse<T, U> {
  data: T;
  metadata: U;
}
interface RTEGUser {
  id: number;
  name: string;
}

interface PaginationMetadata {
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

const response: ApiResponse<
  RTEGUser[],
  PaginationMetadata
> = {
  data: [
    {
      id: 1,
      name: "Ahmad"
    },
    {
      id: 2,
      name: "Ali"
    }
  ],

  metadata: {
    currentPage: 1,
    totalPages: 5,
    totalItems: 50
  }
};