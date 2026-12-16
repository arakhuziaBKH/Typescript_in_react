// undefined variable
let undefinedVar: string | boolean 

// Variable with null value 
const nullVar: string | null = null;

// Optional property and Undefined difference in object type
type OptionalProperty = {
    test?: string
}
type UndefinedType = {
    test: undefined
}

const test: OptionalProperty = {}
const test2: UndefinedType = {}


// Optional Chaining
type User = {
    id: number,
    name: string,
    description?: string
}

const user: User = {
    id: 1,
    name: "Ali",
    description: "test"
}
console.log(user?.description)
const user2: User = {
    id:2,
    name: "Ahmad"
}
 console.log(user2?.description);


// Nullish Coalescing
// عملگر ?? فقط زمانی مقدار سمت راست را انتخاب می‌کند که مقدار سمت چپ null یا undefined باشد.
const a = null ?? "Guest";       // Guest
const b = undefined ?? "Guest"; // Guest
const c = "" ?? "Guest";         // ""
const d = 0 ?? 100;              // 0
const e = false ?? true;         // false