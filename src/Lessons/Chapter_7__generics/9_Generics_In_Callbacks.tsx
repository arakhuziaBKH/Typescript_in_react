// what is a callback ?
function processUser(
    value: string,
    callback: (value: string) => void
){
    callback(value)
}

processUser("Testing Value",(value) => {
    console.log(value)
});

// generic function with generic callback
function processData<T>(
    data: T,
    callback: (value:T) => void
){
    callback(data)
}

processData<string>("Testing data", (value) =>{
    console.log(value.toUpperCase())
});
processData<number>(109, (value) => {
    console.log(value.toFixed(2));
});

interface TestUser {
    id: number,
    name: string,
    age: number
}
processData<TestUser>(
    {
        id: 1,
        name: "Ahmad",
        age: 33
    },
    (value) => {
        console.log(value.name.toUpperCase());
        console.log(value.age.toFixed(2));
    }
)

// generic callback with specific output 
function transform<T>(
    data:T,
    callback: (value: T) => string
): string {
    return callback(data)
}

transform<number>(100, (value) => {
    return String(value)
});

transform<TestUser>(
    {
        id: 2,
        name: "reza",
        age: 27
    },
    (value) => {
        return `${value. name} _ ${value.age}`
    }
);

// More Advanced transform function with 2 generic parameters 
function advTransform<T, R>(
    data: T,
    callback: (value: T) => R
): R {
    return callback(data)
}

advTransform<boolean, string>(true, (value) => {
    return String(value)
})

interface Product {
    id: number,
    title: string,
    price: number
}

advTransform<Product, Object>(
    {
        id: 1,
        title: "Loptop",
        price: 4000
    },
    (value) => {
        return {
            productName: value.title,
            productPrice: value.price *.9
        }
    }
);



// Generic callback to process arrays
// Map() like method
function mapItem<T, R>(
    items: T[],
    callback: (item: T, index: number) => R
): R[]{
    return items.map((item, index) => {
        return callback(item, index)
    });
}

const userName = mapItem([{id: 1, name: "Ali", age: 43}], (user) => {
    return user.name
});

// filter() like method 
function filterItems<T>(
    items: T[],
    predicate: (item: T) => boolean
): T[] {
    return items.filter(predicate)
}

const expensiveProduct = filterItems([{
    id: 1,
    title: 'Laptop',
    price: 2500
}], (item) => {
    return item.price > 500
});



// reduce like method 
function reduceItems<T, R>(
    items: T[],
    initialValue: R,
    callback: (accumulator: R, item: T) => R
): R {
    return items.reduce(callback, initialValue);
}

const totalPrice = reduceItems(
    [
        {id: 1, title: "Mouse", price: 2000},
        {id: 2, title: "Optic Mouse", price: 1500}
    ], 
    0,
    (total, item) => {
        return total + item.price
    }
);




// Async Generic callback 
async function processAsync <T, R>(
    data: T,
    callback: (value: T) => Promise<R>
): Promise<R> {
    return callback(data);
}