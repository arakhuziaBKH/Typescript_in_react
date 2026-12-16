// Structure
    // function functionName(...parameterName: Type[]) {
    // Function body
    //}

function sum(...numbers: number[]): number{
    return numbers.reduce((sum, number) => sum + number)
}
sum(20,30,40,50,60);

function calculateAverage(student:string, ...scores:number[]): string{
    if(scores.length <= 0){
        return (`student: ${student} has no score`)
    }

    const total = scores.reduce((sum, score) => sum + score);


    const average = Math.ceil(total / scores.length);

    return `The student: ${student} average score is : ${average}`;
}

console.log((calculateAverage("Abdul Majid", 30, 16, 14, 16, 17 ,12, 10)));

// Rest parameters and Tuples
function createUser(...data: [number, string, string, boolean]): string{
    const [id, name, email, isActive] = data;
    return `user id: ${id} \n 
            user name is : ${name} \n 
            user email is : ${email} \n 
            user status is : ${isActive}`
}

console.log(createUser(1, "Ali", "aryanabkh@gmail.com", true))