// Structural typing 
// Structural Typing (نوع‌دهی ساختاری) یعنی سیستم نوع‌دهی برای تشخیص سازگاری دو نوع، به ساختار و ویژگی‌های آن‌ها توجه می‌کند، نه صرفاً به نام نوع‌ها.
interface User {
    id: number,
    name: string
}
interface Costumer {
    id:number,
    name: string
}

const user: User = {
    id: 1,
    name: "Ali"
}
const costumerUser: Costumer = user;


// Structural tyiping  به معنی تطابق کامل دو نوع نیست 
interface Product {
    id: number,
    title: string,
    inStock: number
}
interface Book {
    id: number,
    title: string,
    inStock: number,
    pages: number,
    author: User
}

const book: Book = {
    id: 2,
    title: 'TestProduct',
    inStock: 4,
    pages: 350,
    author: user
}

const bookPtoduct: Product = book;


// Structural typing in method 
interface BasicUser {
    id: number,
    name: string,
}
interface AdminUser {
    id: number,
    name: string,
    permissions: string[]
}

function printUser(user: BasicUser): void {
    console.log(user.id);
    console.log(user.name);
}

const adminUser: AdminUser = {
    id: 1,
    name: "Admin",
    permissions: ["create", "edit"]
}

printUser(adminUser);



// Nominal typing 
//Nominal Typing (نوع‌دهی اسمی) یعنی هویت و نام نوع در تشخیص سازگاری اهمیت دارد.
// Typescript is Structural tying it doesnot support nominal typing



// Branded Typing 
// Branded Type (نوع نشان‌گذاری‌شده) یک الگوی TypeScript است که برای ایجاد تمایز نوعی میان داده‌هایی با ساختار یکسان استفاده می‌شود.
type UserId = number  & {
    readonly __brand: "userId"
}
type ProductId = number & {
    readonly __brand: "productId"
}

function createUserId(id: number): UserId {
    return id as UserId;
}
function createProductId(id: number): ProductId {
    return id as ProductId;
}
const userId = createUserId(100);
const productId = createProductId(200);

function getUserById(id: UserId){
    console.log(id)
}
function getProductById(id: ProductId){
    console.log(id)
}
getUserById(userId);
getProductById(productId);


// professional patter for branded type 
type Brand<T, Name extends string> = T & {
    readonly __brand: Name;
}
type ProfessionalUserId = Brand<number, "proUserId">;
type ProProductId = Brand<number, "proProductId">;

function createProUserId(id: number){
    return id as ProfessionalUserId;
}
function createProProductId(id: number){
    return id as ProProductId;
}


class User {
  private id: number;

  constructor(id: number) {
    this.id = id;
  }
}

class ProductTest {
  private id: number;

  constructor(id: number) {
    this.id = id;
  }
}

const userTest = new User(1);

const productTest: ProductTest = userTest;