interface User {
    id: number,
    name: string,
    age: number,
    email: string
}
const user: User = {
    id: 1,
    name: "Ali",
    age: 34 ,
    email: "aryanabkh@gmail.com"
}

// method in interface
interface MethodInInterface {
    id: number,
    name: string,
    getDetail(): string,
    add: (a: number, b: number) => number
}

const methodInInterface: MethodInInterface = {
    id: 1,
    name: "Ahmad",

    getDetail(): string{
        return `${this.id} ${this.name}`
    },

    add: (a, b) => a + b
    
}


// Declaration Merging
interface DeclarationMerging {
    id: number,
    code: number | string
}

interface DeclarationMerging {
    title: string,
    description: string
}

const declmerg: DeclarationMerging = {
    id: 1,
    code: "DEM-100",
    title: "TesingDecMerg",
    description: 'Testing declaration merging'
}
console.log(declmerg);