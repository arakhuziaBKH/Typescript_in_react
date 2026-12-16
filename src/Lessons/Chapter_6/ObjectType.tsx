// Object Type قراردادی است که ساختار و نوع ویژگی‌های یک شیء را مشخص می‌کند.
// به زبان ساده، به TypeScript می‌گوییم:
const user: {
    id: number,
    name: string,
    age: number,
    email: string,
    isActive: boolean
} = {
    id: 1,
    name: "Ali",
    age: 34,
    email: 'aryanabkh@gmail.com',
    isActive: true
}

const anotherUser: {
    id: number,
    name: string,
    address:{
        country: string,
        city: string,
        postalCode: number
    }
} = {
    id: 2,
    name: "Reza",
    address: {
        country: "Iran",
        city: "Tehran",
        postalCode: 1122334455
    }
}
console.log(anotherUser.address.city) // Tehran

function displayUser(
    user: {
        id: number,
        name: string,
        phone: string,
        isActive: true
    }
): void{
    console.log(`
        Id: ${user.id} \n 
        Name: ${user.name} \n 
        Phone: ${user.phone} \n 
        IsActive: ${(user.isActive ? 'Active' : "Deactivated")}
    `);
}
displayUser({
    id: 1,
    name: "Ahmad",
    phone: "09192558571",
    isActive: true
});



// Practical Example
type UserId = string | number;
type UserStatus = "active" | "inactive";

const testUser: {
    id: UserId,
    name: string,
    age: number,
    status: UserStatus
} = {
    id: 102,
    name: "Alireza",
    age: 28,
    status: "active"
}