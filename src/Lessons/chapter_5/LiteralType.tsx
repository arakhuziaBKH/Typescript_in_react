// simple literal type
let status:"loading" = "loading";
let num: 200 = 200;

// mixed literal type 
type RequestStatus = 
    |"idle"
    |"loading"
    |"success"
    |"error";
let currentStatus: RequestStatus = "idle";
currentStatus = 'loading';
// currentStatus = 'pending' Error


type UserRole = "Admin" | "Manager" | "user";
let role: UserRole = "Admin";
role = "user";
// role = "Employee"; Error


// literal union as function Parameters 
type OrderStatus = 
|"pending"
|"processing"
|"shipped"
|"delivered"

function getOrderMessage(status: OrderStatus): string{
    if (status === "pending") {
    return "سفارش ثبت شده و در انتظار بررسی است.";
  }

  if (status === "processing") {
    return "سفارش در حال آماده‌سازی است.";
  }

  if (status === "shipped") {
    return "سفارش ارسال شده است.";
  }

  return "سفارش تحویل داده شده است.";
}
getOrderMessage("pending");    // معتبر
getOrderMessage("processing"); // معتبر
getOrderMessage("shipped");    // معتبر
getOrderMessage("delivered");  // معتبر
// getOrderMessage("cancelled");  // خطا
