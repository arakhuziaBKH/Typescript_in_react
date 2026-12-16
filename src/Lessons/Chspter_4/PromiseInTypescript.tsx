import { z } from "zod";
const getStr = new Promise<string>((resolve, reject) => {
    setTimeout(() => {
        resolve("Arakhuzia")
    });
});

type User = {
    id: number,
    name: string,
    isActive: boolean
}
const getUser = new Promise<User> ((res,rej) => {
    res({id: 1, name: "Ali", isActive: true})
});
getUser.then((data) => console.log(data))
    .catch((err: unknown) => console.log(err));


// Async 
async function getAge(): Promise<number>{
    return 25
}
async function getUser2(): Promise<User>{
    return {id: 2, name: "Ahmad ", isActive: true}
}
async function saveUser(): Promise<void> {
  console.log("User saved");
}

// Await 
const promise: Promise<string> = Promise.resolve("hello");
async function getMessage(): Promise<void>{
    const result = await promise;
    console.log(result);
}

// getting API data with promise, async, await 
const UserSchema = z.object({
    id: z.number(),
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email()
});

type UserInfo = z.infer<typeof UserSchema>;
async function getUserInfo(): Promise<UserInfo>{
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if(!response.ok){
        throw  new Error(`HTTP Error: ${response.status}`);
    }
        const data: unknown = response.json();

        return UserSchema.parse(data);
    
}