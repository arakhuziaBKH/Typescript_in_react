// Generic type 
// Generic Type یک الگوی عمومی برای تعریف نوع داده است که نوع واقعی اطلاعات آن هنگام استفاده مشخص می‌شود.
type Box<T> = {
    value: T
}

const nameBox: Box<string> = {
    value: "Ali"
}
const numberBox: Box<number> = {
    value: 100
}

interface User {
    id: number,
    name: string,
    email: string,
    isActive: boolean
}

const userBox: Box<User> = {
    value: {
        id: 1,
        name: "Ali",
        email: "aryanabkh@gmail.com",
        isActive: true
    }
}


// Real World Example: 
interface UserTest {
  id: number;
  name: string;
  email: string;
}

interface ProductTest {
  id: number;
  title: string;
  price: number;
}

interface OrderTest {
  id: number;
  total: number;
  status: "pending" | "completed";
}

type RecordData<T> = {
    data: T,
    createdAt: Date
}

const userRecord: RecordData<UserTest> = {
  data: {
    id: 1,
    name: "Ahmad",
    email: "ahmad@example.com"
  },
  createdAt: new Date()
};

const productRecord: RecordData<ProductTest> = {
  data: {
    id: 10,
    title: "Laptop",
    price: 1200
  },
  createdAt: new Date()
};

const orderRecord: RecordData<OrderTest> = {
  data: {
    id: 100,
    total: 2500,
    status: "completed"
  },
  createdAt: new Date()
};


type ApiResult<T> = {
    data: T,
    success: boolean,
    message: string,
    timestamp: Date
}

const userResult: ApiResult<User> = {
    data: {
        id: 3,
        name: "Reza",
        email: "reza@example.com",
        isActive: true
    },
    success: true,
    message: "data fetched successfully",
    timestamp: new Date()
}
const productResult: ApiResult<ProductTest> = {
  data: {
    id: 10,
    title: "Laptop",
    price: 1200
  },
  success: true,
  message: "Product loaded successfully",
  timestamp: new Date()
};



// Generic interfaces 
// structure 
interface Container<T> {
    data: T
}

const userContainer: Container<UserTest> = {
    data: {
        id: 4,
        name: "ahmad",
        email: "naser@example.com",
    }
}
const productContainer: Container<ProductTest> = {
  data: {
    id: 10,
    title: "Laptop",
    price: 1200
  }
};
const orderContainer: Container<OrderTest> = {
  data: {
    id: 100,
    total: 2500,
    status: "completed"
  }
};


// Real life Example 
interface DataState<T> {
    data: T,
    loading: boolean,
    error: string | null,
    lastUpdated: Date | null
}

const userState: DataState<UserTest> = {
    data: {
        id: 5,
        name: "masoud",
        email: "masoud.example.com",
    },
    loading: true,
    error: null,
    lastUpdated: new Date()
}

const productState: DataState<ProductTest> = {
  data: {
    id: 10,
    title: "Laptop",
    price: 1200
  },
  loading: false,
  error: null,
  lastUpdated: new Date()
};