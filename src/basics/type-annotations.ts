
export class TypeAnnotations{

    run(): void{
        console.log("=== Type Annotations ===");

        this.variables();
        // this.arrays();
        // this.objects();
        // this.functions();
    }

    private variables(): void {
        console.log("\n--- Variables ---");

        let name: string = "Sid";
        let age: number = 49;
        let isDeveloper: boolean = false;

        console.log(name);
        console.log(age);
        console.log(isDeveloper);

        // TypeScript will not allow assigning
        // a value of another type.

        let counter: number = 1;

        // counter = "hello";
        // ERROR: Type 'string' is not assignable to type 'number'.

        console.log(counter);
    }

    private arrays(): void {
        console.log("\n--- Arrays ---");

        // Array of strings
        const names: string[] = [
            "Sid",
            "Joy",
            "Anna"
        ];

        // Array of numbers
        let scores: number[] = [
            10,
            20,
            30
        ];

        // Array of objects
        let band: {name: string, band_number: number, instrument: string}[] = [
            {name: "Corey", band_number: 8, instrument: "vocal"},
            {name: "Joy", band_number: 1, instrument: "drums"},
            {name: "Mick", band_number: 7, instrument: "guitar"},
        ]

        console.log(names);
        console.log(scores);
        console.log(band);

        // names.push(100);
        // ERROR: Argument of type 'number' is not assignable to parameter of type 'string'.

        names.push("Mike");
        console.log(names);

        // try to re-assigning array
        // names = ["John, Adam"]
        // ERROR: Cannot assign to names because it is a constant.
    }

    private objects(): void {
        console.log("\n--- Objects ---");

        let user: {
            name: string;
            age: number;
            active: boolean;
        };

        user = {
            name: "Sid",
            age: 49,
            active: true
        };


        console.log(user);

        // user = {
        //     name: "Sid",
        //     age: "49",
        //     active: true
        // };
        // ERROR: Type 'string' is not assignable to type 'number'.
    }

    private functions(): void {
        console.log("\n--- Functions ---");

        // Parameter type annotation:
        // name: string
        // Return type annotation:
        // : string

        function greeting(name: string): string {
            return `Hello, ${name}`;
        }
        const message: string = greeting("Artem");
        console.log(message);

        // greeting(123);
        // ERROR: Argument of type 'number' is not assignable to parameter of type 'string'.


        // Function type annotation.
        //
        // This variable can contain only a function
        // that:
        // 1. accepts a string
        // 2. returns a number

        let getCorrectPrice: (price: string) => number;
        getCorrectPrice = function (price: string): number {
            return Number(price);
        };
        console.log(getCorrectPrice("99"));
        console.log(typeof getCorrectPrice("99"));
        console.log(typeof getCorrectPrice);

        // getCorrectPrice = function (): void {
        //     console.log("Hello");
        // };
        // ERROR: () => void is not assignable to(name: string) => number



        // Why needs to type a function as a variable?
        // for pass function as argument
        function showPriceForUser(price: (name: string) => number): void {
            console.log("You must pay: " + price("13") + "$");
        }
        showPriceForUser(getCorrectPrice)


        function showPriceForAdmin(action: (name: string) => string): void {
            console.log(action("13"));
        }
        // showPriceForAdmin(getCorrectPrice)
        // ERROR: Argument of type (price: string) => number is not assignable to parameter of type (name: string) => string


        // symbols '=>'
        // TYPE
        let greeting2: (name: string) => string;

        // LAMBDA
        const greeting3 = (name: string): string => {
            return `Hello ${name}`;
        };

        // OR

        // Regular function
        function greeting4(name: string): string {
            return `Hello ${name}`;
        }

    }


}
