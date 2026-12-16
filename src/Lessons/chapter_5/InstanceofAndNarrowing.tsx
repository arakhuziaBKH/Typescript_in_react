// Class initialization
class User {
    protected name: string;

    constructor(name: string){
        this.name = name;
    }

    introduce(): string {
        return `my name is ${this.name}`;
    }
}

class Person {
    protected name: string;
    protected age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }

    describe(): string {
        return `My name is ${this.name} and i'm ${this.age} years old`;
    }
}

// Instanctiating the class 
const ahmad = new User("Ahmad")
const majid = new User("Majid")

const reza = new Person("Reza", 28)

// Instanceof usage
console.log(majid instanceof User) //true
console.log(reza instanceof User) // false
console.log(reza instanceof Person) // true
console.log(majid instanceof Person) // false

type DateValue = Date | string

function formatValue(value: DateValue): string{
    if(value instanceof Date){
        return value.toISOString()
    }

    return value;
}
const date = new Date("2026-9-12");
const date2 = "2026-9-12";
console.log(formatValue(date)) //2026-12-09T00:00:00.000Z
console.log(formatValue(date2)) //2026-12-09



// Example
class Employee {
    constructor(
        public name: string,
        public salary: number
    ){}

    getSalary(): number{
        return this.salary
    }
}

class Manager {
    constructor(
        public name: string,
        public department: string
    ){}


    getDepartment(): string{
        return this.department
    }
}

type Staff = Employee | Manager;


function getStaffInfo(staff: Staff): string{
    if(staff instanceof Employee){
        return `Employee: ${staff.name} has ${staff.getSalary()} as Salary`
    }

    if(staff instanceof Manager){
        return `Manager: ${staff.name}, Department: ${staff.getDepartment()}`;
    }
}