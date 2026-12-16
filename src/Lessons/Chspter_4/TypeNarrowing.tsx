// type narrowing with typeof
function typeNarrowing(value: string | number): number | string {
   return  typeof value === "string" ? value.toUpperCase() : value.toFixed(2)
}
typeNarrowing("Hello");
typeNarrowing(210)

// type narrowng with instanceof 
function tyNarIns(value: string | Date): string | Date{
    if(typeof value === "string"){
        return value.toUpperCase();
    }

    if(value instanceof Date)
    return value.toLocaleDateString();
}


// Type narrowing with IN 
type Admin = {
    Id: number,
    name: string,
    role: string,
    permissions: string[]
}

type Costumer = {
    id: number,
    name: string,
    role: string,
    purchasedProduct: number
}

function typNarrowingWithIn(user: Admin | Costumer){
    if("permissions" in user){
       return user.permissions.join(", ")
    }

    return user.purchasedProduct;
}