type CallSignature ={
    (a: number, b: number): number,
}

const calculate: CallSignature = (a,b) => a*b;
calculate(10,20)

type FunctionType = (a: number, b:number) => number;
const functionType: FunctionType = (a, b) => a * b ;


// Call Signature with other features
type Calculate ={
    (a: number, b:number):number,
    description: string,
    version: number
}
const calculator: Calculate = Object.assign(
    (a: number, b:number) => {return a + b},
    {
        description: "Simple Calculator",
        version: 1,
    }
 )
console.log(calculator(10, 20))
console.log(calculator.description);
console.log(calculator.version)
//این نوع ساختار را در TypeScript گاهی با عنوان Callable Object یا Function Object می‌شناسیم.



// call signature with  interface
     interface Calculator {
         (a: number, b: number): number,
         description: string,
         version: number
     }
const Calculation: Calculator = Object.assign(
    (a: number, b: number) => a * b,
    {
        description: "my simple calculation",
        version: 2
    }
);
console.log(Calculation(10, 20));
console.log(Calculation.description);
console.log(Calculation.version);


// Function overload with call signature 
    type Formatter = {
        (value: number): string;
        (value: string): string;
        (value: boolean): string;
    }
    const format: Formatter = (value: string | number | boolean) => {
      if (typeof value === "string") {
        return value.toUpperCase();
      }
    
      if (typeof value === "number") {
        return value.toFixed(2);
      }
    
      return value ? "Yes" : "No";
    };

    const result1 = format("hello");
    const result2 = format(12.5);
    const result3 = format(true);

    type Test = {
        (a: number, b: number): number;

        (str1: string, str2: string): string;

        (age: number, isValid: boolean): boolean;
    }

    const test: Test = Object.assign(
        (a: number, b: number) => a * b,

        (str1: string, str2: string) => `result is: ${str1} ${str2}`,

        (age: number, isValid: boolean) => {
            if(age >= 18){
                isValid = true
            }else{
                isValid = false 
            }

            return isValid;
        }
    );

    console.log(test(10, 20));
    console.log(test("Ali", "bakhtiari"));
    console.log(test(18, true))