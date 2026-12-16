// Discriminated Union نوعی Union Type است که اعضای آن یک ویژگی مشترک دارند؛ اما مقدار آن ویژگی در هر عضو متفاوت و مشخص است.
import { useState } from 'react';
// Example 
type User = {
    id: number,
    name: string,
    email: string,
}


type LoadingState = {
    status: "loading" // litral type
}

type SuccessState = {
    status: "success" // litrral type
    data: User[],
}
type ErrorState = {
    status: "error", // literal type
    error: string
}

type ApiState = 
    |LoadingState 
    |SuccessState 
    |ErrorState;

const state: ApiState = {
    status: "success",
    data: [
        {
            id: 1,
            name: "Ali",
            email: "aryanabkh@gmail.com"
        },
        {
            id: 2,
            name: "Reza",
            email: "reza@gmail.com"
        }
    ]
}
 console.log(state);


// Type Narrowing with Discriminated Union property
function handleApiState (state: ApiState): string{
    switch(state.status){
        case "loading": 
            return `Loading...`;
        break;

        case "success": 
            return `Recived ${state.data.length} users`;
        break;

        case "error": 
            return `Error: ${state.error}`;

        break;

        default: 
            return `Unknown State`;
    }

}


// Real Example 
type Usr = {
    id: number,
    name: string,
    email: string,
    isActive: boolean
}

type UsrState = |{
    status: "loading"
}
|{
    status: "success",
    data: Usr[]
}
|{
    status: "error",
    message: string
}

function usrPage(){
    const [state, setState] = useState<UsrState>({
        status: "loading"
    });

    async function loadUsrs(){
        setState({
            status: "loading"
        })
    }

    try{
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if(!response.ok){
            throw new Error("Failed to fetch data")
        }

        const usrs: Usr[] = await response.json();

        setState({
            status:"success",
            data: usrs
        });
        
        
    }catch(error: unknown){
        const message =
            error instanceof Error
                ? error.message
                : "Unknown message";

        setState({
            status: "error",
            message: message
        });
    }

    return (
    <section>
      <button onClick={loadUsers}>
        Load Users
      </button>

      {state.status === "loading" && (
        <p>Loading users...</p>
      )}

      {state.status === "success" && (
        <ul>
          {state.users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      )}

      {state.status === "error" && (
        <p>Error: {state.message}</p>
      )}
    </section>
  );
}


