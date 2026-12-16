// Data Model (مدل داده): ساختاری که برنامه برای نگهداری و استفاده از اطلاعات به آن نیاز دارد.
// Form Model (مدل فرم): ساختاری که برای دریافت و مدیریت ورودی‌های کاربر استفاده می‌شود.
// API Response Model (مدل پاسخ API): ساختاری که اطلاعات دریافتی از Backend را توصیف می‌کند.

// Product Original Model 
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  createdAt: Date;
}


// Data Model 
// Data Model (مدل داده) ساختاری است که برای نمایش و نگهداری اطلاعات در منطق داخلی برنامه طراحی می‌کنیم.
// این مدل بیان می‌کند که برنامه چگونه با یک موجودیت کار می‌کند.

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  createdAt: Date;
}


// Form Model 
// Form Model (مدل فرم) نوعی است که ساختار مقادیر ورودی فرم را مشخص می‌کند.

interface ProductFormValues {
  title: string;
  price: string;
  description: string;
  category: string;
  stock: string;
}

// Converting Form Data to Data model
function formToProduct(
  form: ProductFormValues
): Omit<Product, "id" | "createdAt"> {
  return {
    title: form.title,
    price: Number(form.price),
    description: form.description,
    category: form.category,
    stock: Number(form.stock),
  };
}

const formValues: ProductFormValues = {
  title: "Laptop",
  price: "1200",
  description: "Gaming Laptop",
  category: "Electronics",
  stock: "10",
};

const productData = formToProduct(formValues);

console.log(productData)





// API Response Model 
//API Response Model (مدل پاسخ API) ساختاری است که شکل داده دریافتی از Backend را توصیف می‌کند.

interface ProductApiResponse {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  createdAt: string;
}

const apiData: ProductApiResponse = {
  "id": 101,
  "title": "Laptop",
  "price": 1200,
  "description": "Gaming Laptop",
  "category": "Electronics",
  "stock": 10,
  "createdAt": "2026-12-15T10:30:00.000Z"
}


// data mapping 
// Data Mapping (نگاشت داده) یعنی تبدیل داده از یک ساختار به ساختار دیگر.
function mapProductResponse(
  response: ProductApiResponse
): Product {
  return {
    id: response.id,
    title: response.title,
    price: response.price,
    description: response.description,
    category: response.category,
    stock: response.stock,
    createdAt: new Date(response.createdAt),
  };
}
const apiProduct: ProductApiResponse = {
  id: 101,
  title: "Laptop",
  price: 1200,
  description: "Gaming Laptop",
  category: "Electronics",
  stock: 10,
  createdAt: "2026-12-15T10:30:00.000Z",
};

const product: Product =
  mapProductResponse(apiProduct);


//API Request Model 
// این مدل مشخص می‌کند هنگام ارسال اطلاعات به Backend چه ساختاری باید داشته باشیم.
interface CreateProductRequest {
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
}


// Real life Example : 
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  createdAt: Date;
}

interface ProductApiResponse {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  createdAt: string;
}

interface ProductFormValues {
  title: string;
  price: string;
  description: string;
  category: string;
  stock: string;
}

interface CreateProductRequest {
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
}


function testMapProductResponse(
  response: ProductApiResponse
): Product {
  return {
    ...response,
    createdAt: new Date(response.createdAt),
  };
}

function mapFormToRequest(
  form: ProductFormValues
): CreateProductRequest {
  return {
    title: form.title,
    price: Number(form.price),
    description: form.description,
    category: form.category,
    stock: Number(form.stock),
  };
}
