type ApiState = 
    |{status: "loading"}
    |{status: "success", data: string[]}
    |{status: "error", message: string}
    |{status: "empty"};

function assertNever(value: never): never{
    throw new Error(`Unexpected value: ${value}`)
}

function getMessage(state: ApiState): string{
    switch(state.status){
        case "loading":
            return `loading....`;
            break;

        case "success":
            return `data: ${state.data[0].toUpperCase()}`
            break;

        case "error":
            return `Error: ${state.message}`;
            break;

        case "empty":
            return "no status";

        default: return assertNever(state);
    }
}

function throwError(message: string): never {
  throw new Error(message);
}

// Exausting Chrcking : 
// بررسی تمام حالت‌های ممکن یک نوع داده، به‌گونه‌ای که اگر حتی یک حالت بررسی نشده باقی بماند، TypeScript به ما خطا بدهد.
