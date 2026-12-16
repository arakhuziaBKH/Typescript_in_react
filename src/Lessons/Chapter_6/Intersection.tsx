type User = {
    id: number,
    name: string,
}

type Contact = {
   email: string,
    phone: string
}

type Costumer = User & Contact;

const costumer: Costumer = {
    id: 1,
    name: "Ahmad",
    email: "ahmad@gmail.com",
    phone: "0987654321"
}

// multi intersections
type BaseEntity = {
  id: number;
};

type Timestamps = {
  createdAt: Date;
  updatedAt: Date;
};

type ProductDetails = {
  name: string;
  price: number;
};

type Product = BaseEntity & Timestamps & ProductDetails;
const product: Product = {
  id: 101,
  createdAt: new Date(),
  updatedAt: new Date(),
  name: "Laptop",
  price: 1200,
};


// Composing interfaces and types with intersection 
interface TestUser {
    id: number,
    name: string,
}

type ContactInfo = {
    email: string,
    phone: string 
}

type TsetCostumer = TestUser & ContactInfo;