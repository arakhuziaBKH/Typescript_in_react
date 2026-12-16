// Contract 
// Contract در طراحی نرم‌افزار یعنی توافق مشخصی درباره ساختار داده‌ها و رفتار مورد انتظار میان قسمت‌های مختلف سیستم.

// User Entity Contract 
interface User {
  id: number;
  fullName: string;
  email: string;
  isActive: boolean;
}

// Contract first pricple : DRY = Don't Repeat Yourself
interface BaseUser {
    id: number,
    name: string,
    email: string,
    created_at: Date,
}

interface Costumer extends BaseUser {
    costumerNumber: number,
}
interface Admin extends BaseUser {
    permissions: string[]
}
interface Employee extends BaseUser {
    department: string
}

const admin: Admin = {
    id: 1,
    name: "Admin",
    email: "admin@gmail.com",
    created_at: new Date(),
    permissions: [
        "create",
        "edit",
        "delete"
    ]
}
console.log(admin.permissions);


// Extending with Intersection 
type HasIdentity = {
  id: number;
  name: string;
};

type HasContact = {
  email: string;
  phone: string;
};
type User = HasIdentity & HasContact;