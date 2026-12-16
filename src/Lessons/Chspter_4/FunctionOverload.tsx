// Function Overload 
    function getValue(value: string): string;
    function getValue(value: number): number;
    function getValue(value: string | number): string | number{
        if(typeof value === "string"){
            return value.toUpperCase();
        }

        return value * 2
    }

    const stringResult = getValue("Hello typescrip");
    const numberResult = getValue(100)