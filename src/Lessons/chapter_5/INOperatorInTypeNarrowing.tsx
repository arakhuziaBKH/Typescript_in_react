type Admin = {
    name: string,
    permissions: string[]
}
type Costumer = {
    name: string,
    loyaltyPoint: number
}
type User = Admin | Costumer;
function describeUser(user: User): void {
    console.log(user.name)
} // nothing wrong with this function because both Admin and Costumer have name Property 

function describeUsr(user: User): void {
    "loyaltyPoint" in user ? console.log(user.loyaltyPoint)
                           : console.log(user.permissions)
}
describeUser({name: "Ali", permissions:["create", "edit"]});
describeUsr({name: "Ahmad", loyaltyPoint: 4});