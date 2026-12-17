// Problem :
function printEntityId<T>(entity: T): number {
    return entity.id
}

// Solution 
interface HasId {
    id: number
}
function printEntityIdT<T extends HasId>(entity: T): number {
    return entity.id
}

printEntityIdT({
  id: 1,
  name: "Ali",
});

printEntityIdT({
  id: 2,
  title: "Laptop",
  price: 1200,
});

// Example : 
interface ExmUser {
    id: number,
    name: string,
    email: string,
}
interface ExmProduct {
    id: number,
    title: string,
    price: number
}

interface ExmOrder {
    id: number,
    userId: number,
    total: number
}

interface ExmHasId {
    id: number
}

function getId<T extends ExmHasId>(item: T): number {
    return item.id
}

const user: ExmUser = {
  id: 1,
  name: "Ali",
  email: "ali@example.com",
};

const product: ExmProduct = {
  id: 10,
  title: "Laptop",
  price: 1200,
};

const order: ExmOrder = {
  id: 100,
  userId: 1,
  total: 2500,
};

console.log(getId(user));    // 1
console.log(getId(product)); // 10
console.log(getId(order));   // 100



// Structural Typing and generic constraint 
interface HasId {
  id: number;
}

interface Customer {
  id: number;
  fullName: string;
}

interface Invoice {
  id: number;
  amount: number;
}

function showId<T extends HasId>(value: T): void {
  console.log(value.id);
}

const customer: Customer = {
  id: 1,
  fullName: "Ahmad",
};

const invoice: Invoice = {
  id: 20,
  amount: 500,
};

showId(customer); // معتبر
showId(invoice);  // معتبر  با ابنکه صریحا محدود سازی نسده است آما ساختار آن بت HadId سازگار است و  typscript خطا نمیگیرد

// constraint with type alias
type HasName = {
    name: string,
}

function getName<T extends HasName>(value: T): string {
    return value.name
}

getName({name: "Ali"});


// Constrainting generics with a specific type
function double<T extends number>(value: T): number {
    return value * 2;
}

double(25);
double(2.5);
double("Ali") // Error


// constraint to multiple types
function display<T extends string | number>(value: T): void {
  console.log(value);
}
display("Hello");
display(100);


// Constraint with literals
type Status = "Success" | "Error" | "Loading";
function showStatus<T extends Status> (status: T): T {
    return status
}

showStatus("Success");
showStatus("Loading");
showStatus("pending"); // خطا



// Constraint in Generic Function with multiple Generic parameters 
function merge<T extends Object, U extends Object>(
    first: T,
    second: U
): T & U {
    return {
        ...first,
        ...second
    }
}
const userInfo = {
  id: 1,
  name: "Ali",
};

const userSettings = {
  theme: "dark",
  language: "fa",
};

const userExm = merge(userInfo, userSettings);