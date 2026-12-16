// Auto type inference 
    let testVar = "testing variable";

    // Type Inference in objects and arrays 
        const users = ["Ali", "reza", "Naser"]; // type = string[]
        users.push("Hassan");
        //users.push(33) // Error

        type Product = {
            id: number,
            title: string,
            inStock: boolean,
            active?: boolean
        }
        const product: Product = {
            id: 1,
            title: "laptop",
            inStock: true
        }
        product.active = true;

// Type Inference in functions
    function add(a: number, b: number){
        return (a * b)
    } // function return auto type inference == number

    function getValue(success: boolean){
        if(success){
            return 100
        }

        return 0
    } // function return type is :number

    function getVlaue2(success: boolean){
        if(success){
            return 100
        }

        return "Failed"
    }// Function auto return type is union type string | number