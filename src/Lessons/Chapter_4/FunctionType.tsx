// structure 
// (parameter1: Type1, parameter2: Type2) => ReturnType 

    // Example
        // Definition
        type MathOperation = (a: number, b: number) => number;
        // usage
        let operation: MathOperation = (a: number, b: number): number => a * b ;
        console.log(operation(20, 4))

    // Function type without Parameters
        type Ftwp = () => Date;
        const ftwp = () => new Date();
        ftwp();


    // Function type with string output
        type FwsOutPut = (fname: string, lname: string) => string;
        const fwOutPut: FwsOutPut = (fname: string, lname: string) => `my name is : ${fname} ${lname}`;
        fwOutPut("Ali", "Bakhtiary")

    // function type no output
        type FwithoutOutput = (string) => void;
        const fwithoutOutput = (msg) => console.log(msg);
        fwithoutOutput("hello world")

    // Function type with union output
        type Fwut = (id: number) => number | null;
        const fwut: Fwut = (id: number): number | null => id;
        fwut(null);
        fwut(3)

    // Function type as parameter of another function 
        function calculate(a: number, b: number, operation: MathOperation): number{
            return operation(a, b);
        }
        const add: MathOperation = (a, b) => a + b;
        const multiply: MathOperation = (a, b) => a * b;
        const subtract: MathOperation = (a, b) => a - b;
        console.log(calculate(10, 5, add));
        console.log(calculate(10, 5, multiply));
        console.log(calculate(10, 5, subtract));

    // example 
        type UserClickHandler = (useIdHandler) => void;
        type UserCardProps = {
            userId: number,
            userName: string,
            onUserClick: UserClickHandler
        }

        function userCard({
            userId,
            userName,
            onUserClick
        }: UserCardProps){
            return (
                <div>
                    <h2>{userName}</h2>
                    <button onclick={()=>onUserClick(userId)}>View Profile</button>
                </div>
            );
        }