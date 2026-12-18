interface Box<T = string> {
    value: T
}
const firstBox: Box = {
    value: "hello box"
}

const secondBox: Box<number> = {
    value: 100
}
const thirdBox: Box<boolean> = {
    value: false
}

// Default generic parameters in type Alias
type DataState <T = string> = {
    data: T,
    loading: boolean,
    error: string | null
}

// without generic 
const messageState: DataState = {
  data: "Data loaded successfully",
  loading: false,
  error: null,
};

// with generic 
interface User {
  id: number;
  name: string;
  email: string;
}

const userState: DataState<User> = {
  data: {
    id: 1,
    name: "Ali",
    email: "ali@example.com",
  },
  loading: false,
  error: null,
};

interface Product {
  id: number;
  title: string;
  price: number;
}
const productsState: DataState<Product[]> = {
  data: [
    {
      id: 1,
      title: "Laptop",
      price: 1200,
    },
  ],
  loading: false,
  error: null,
};



// Default generic parameters in interfaces 
interface ApiResponse<T = unknown> {
    data: T,
    success: boolean,
    message: string
}
const response: ApiResponse = {
  data: {
    id: 1,
    name: "Ali",
  },
  success: true,
  message: "User fetched successfully",
};


// Default generic parameters in generic function 
function createValue<T = string>(value: T): T {
    return value
}

createValue('Ali');
createValue<boolean>(false);
createValue<number>(100);


function createDefaultValue<T = string>(): T | undefined{
    return undefined
}

createDefaultValue() // string | undefined
createDefaultValue<number>() // number | undefined
createDefaultValue<boolean>() // boolean | undefined
createDefaultValue<null>() // null | undefined

interface ApiResult<T, Error = string> {
    data: T,
    error: Error
}
interface ApiError {
    code: number,
    message: string
}

type UserResult = ApiResult<User>

type ProductResult = ApiResult<User, ApiError>




// Composing Default generic parameters with generic constaint 
interface HasInitials {
    id: number,
    createdAt: Date,
    updatedAt: Date | null,
    deletedAt: Date | null
}
interface User extends HasInitials {
    name: string,
    email: string,
    age: number
}

interface EntityStore<T extends HasInitials = User> {
    items: T[],
    selectedId: number | null
}const userStore: EntityStore = {
  items: [
    {
      id: 1,
      name: "Ali",
      email: "ali@example.com",
      age: 34,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: new Date(),
    },
  ],
  selectedId: 1,
};