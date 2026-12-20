


// Generic in arrays and nested objects 
const numbers: number[] = [10, 20, 30, 40, 50];
const strings: string[]= ["Ali", "Reza", "Ahmad", "Sara"];
interface User {
    id: number,
    name: string,
    age: number
}
interface Product {
    id: number,
    title: string,
    price: number
}
interface Order {
    id: number,
    userId: number,
    total: number
}

function getFirst<T>(items: T[]): T | undefined {
    return items[0]
}

const firstNumber = getFirst<number>(numbers);
const firstString = getFirst<string>(strings);
const firstBoolean = getFirst<boolean>([true, false]);
const firstUser = getFirst<User>(
    [
        {
            id: 1,
            name: "Reza",
            age:28
        },

        {
            id: 2,
            name: "Ahmad",
            age: 32
        }
    ]);


interface HasId {
    id: number
}
function getById<T extends HasId>(
    items: T[],
    id: number
): T | undefined{
    return items.find((item) => item.id === id)
}

const user = getById([
    {
        id: 1,
        name: "Ahmad",
        age: 30
    },
    {
        id: 2,
        name: "Reza",
        age: 25
    }
], 1);

const product = getById<Product>(
  [
    { id: 10, title: "Laptop", price: 1200 },
    { id: 11, title: "Mouse", price: 30 },
  ],
  10
);

const order = getById<Order>(
  [
    { id: 100, userId: 3, total: 500, },
  ],
  100
);


interface DataContainer<T> {
    data: T,
    loading: boolean,
    error: string | undefined
}

interface UserProfile {
  firstName: string;
  lastName: string;
  age: number;
}

interface Address {
  city: string;
  country: string;
  postalCode: string;
}

interface UserSettings {
  theme: "light" | "dark";
  notifications: boolean;
}

interface UserTest {
  id: number;
  profile: UserProfile;
  address: Address;
  settings: UserSettings;
}

const userTest: UserTest = {
  id: 1,

  profile: {
    firstName: "Ali",
    lastName: "Ahmadi",
    age: 28,
  },

  address: {
    city: "Tehran",
    country: "Iran",
    postalCode: "1234567890",
  },

  settings: {
    theme: "dark",
    notifications: true,
  },
};

const userContainer: DataContainer<UserTest> = {
  data: userTest,
  loading: false,
  error: null,
};


// Generics inside Generic
interface OrderItem {
  productId: number;
  title: string;
  quantity: number;
  unitPrice: number;
}

interface Order {
  id: number;
  customerName: string;
  items: OrderItem[];
  totalPrice: number;
}

interface Pagination {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

interface PaginatedData<T> {
  items: T[];
  pagination: Pagination;
}


interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}

type OrdersApiResponse = ApiResponse<PaginatedData<Order>>;



// Generic in nested arrays
interface HasItem<T> {
    items: T[];
}

function flattenItems<T>(groups: HasItem<T>[]): T[]{
    return groups.flatMap((group) => group.items);
}

interface ProductGroup {
  id: number;
  name: string;
  items: Product[];
}

const productGroups: ProductGroup[] = [
  {
    id: 1,
    name: "Electronics",
    items: [
      {
        id: 10,
        title: "Laptop",
        price: 1200,
      },
    ],
  },
];

const allProducts = flattenItems(productGroups);





// Generic in n nested Arrays 
interface HasItems<T> {
    items: T[]
}

function flattenItemsTest<T>(groups: HasItems<T>[]): T[]{
    return groups.flatMap((group) => group.items)
}

interface ProductGroup {
  id: number;
  name: string;
  items: Product[];
}
const productGroupsTest: ProductGroup[] = [
  {
    id: 1,
    name: "Electronics",
    items: [
      {
        id: 10,
        title: "Laptop",
        price: 1200,
      },
    ],
  },
];

const allProductsTest = flattenItems(productGroups);


