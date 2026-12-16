// Generic به ما کمک می‌کند منطق مشترک را یک بار بنویسیم، اما نوع اطلاعات را برای هر بار استفاده حفظ کنیم.

function getValue<T>(value: T): T {
    return value;
}
getValue("Ali");
getValue(200);
getValue(true);

const username = getValue<string>("Ali");

interface User {
    id: number,
    name: string,
    email: string,
    phone: string,
    isActive: boolean
}
const user = getValue<User>({
    id:1,
    name: "Ali",
    email: 'Ali Mohammad',
    phone: "0918765432",
    isActive: true
})

// generic function 
function identity<T>(value: T): T {
    return value
}

// generic type 
type Box<T> = {
    value: T
}

// generic interface 
interface Generic<T> {
    value: T
}

// generic component 
function List<T>(props: {items: [T]}){
    return <div>{props.items.length}</div>
}

// generic API response 
interface ApiResponse<T> {
    data: T,
    success: boolean
}