// Optional parameters
function introduceUser(name: string, age?: number): void{
    (typeof age !== undefined)
        ?console.log(`my name is: ${name} and I'm ${age} old`)
        : console.log(`my name is ${name}`)
}

console.log(introduceUser("Amir Hussain", 5));

// Default parameters
interface Product {
    id: number,
    title: string,
    inStock: boolean,
    price: number
}
function createOrder(product:Product, quantity:number = 1): void {
    console.log(`Product id: ${product.id} \n
                 Product name: ${product.title} \n
                 Product Price: ${product.price} \n
                 Oreder Quantity: ${quantity}
                 Order Total Price: ${product.price * quantity}
                 `)
}
const product: Product = {
    id: 1,
    title: "Apple",
    inStock: true,
    price: 5000
}

console.log(createOrder(product, 4))


// object parameters 
interface ProductTest{
  name: string;
  price: number;
  currency: string;
  description?: string;
}
interface ProductOptions {
    name: string,
    price: number,
    currency?: string,
    description?: string
}
function formatProduct(options: ProductOptions): ProductTest{
    return {
        name: options.name,
        price: options.price,
        currency: options.currency ?? "Toman",
        description: options.description
    }
}

console.log(formatProduct({
    name: "Laptop",
    price: 5000,
    description: "testing product"
}))