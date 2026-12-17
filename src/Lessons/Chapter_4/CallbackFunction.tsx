// simple example
    function greet(name: string): void{
        console.log(`Hello ${name}`)
    }
    function processUser(username: string, callback: (name: string) => void): void{
        callback(username)
    }
    processUser("Ali", greet);

// example
    type User = {
    id: number;
    name: string;
    };

    function processUser2(
        user: User,
        callback: (user: User) => void
    ): void {
        callback(user);
    }
    
    const user: User = {
        id: 1,
        name: "Ali"
    };
    
    processUser2(user, (user) => {
        console.log(user.name);
    });
    
// typing callback with Function tupe
    //first method 
        function execute(callback: (msg:string) => void):void{
          callback("hello world")
        }
        execute((msg: string)=> console.log(msg));

    // second method with type alias
        type MessageCallback = (msg: string)=>void;
        function execute2(callback: MessageCallback): void {
            callback("hello typescript");
        }

    // example
        type NumberCallback = (value:number)=> void;
        function processNumber(value:number, callback: NumberCallback): void{
            callback(value)
        }
        const numCall: NumberCallback = (value:number)=> console.log(value)
        processNumber(3, numCall)

        function displayNumber(value: number, callback: NumberCallback): void{
            callback(value)
        }

    // Callback with multiple parameters
        type ResultCallBack = (result: number, operation: string) => void;
        function calculate(a: number, b: number, callback: ResultCallBack): void{
            const result:number = a + b ;

            callback(result, "Addition");
        }
        calculate(10, 24, (result, operation) => {
            console.log(result);
            console.log(operation)
        });

// Example in react
    type Product = {
        id: number;
        title: string;
        price:number
    }

    type ProductSelectCallback = (product: Product) => void ;

    type ProductCardProps ={
        key: number,
        product: Product,
        onSelect: ProductSelectCallback
    }
    // child component
    function ProductCard ({product, onSelect}: ProductCardProps){
        return (
            <div>
                <h3>{product.title}</h3>
                <p>{product.price}</p>
                <button onClick={()=> onSelect(product)}>Select Product</button>
            </div>
        )
    }

    // Parent component
    function ProductList() {
    const products: Product[] = [
        { id: 1, title: "Laptop", price: 1200 },
        { id: 2, title: "Mouse", price: 25 },
    ];

    const handleProductSelect: ProductSelectCallback = (product) => {
        console.log("Selected:", product.title);
    };

    return (
        <div>
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={handleProductSelect}
                />
            ))}
        </div>
    );
}