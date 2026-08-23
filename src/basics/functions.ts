export class Functions{

    public run(): void {
        // this.optionalParameters();
        // this.defaultParameters();
        // this.restParameters();
        // this.functionOverloading();
    }

    private optionalParameters(): void {

        // ? means the parameter is optional.

        function greeting(name: string, age?: number): string {
            if (age !== undefined) {
                return `Hello ${name}, age ${age}`;
            }

            return `Hello ${name}`;
        }

        console.log(greeting("Sid"));
        console.log(greeting("Sid", 49));


        // Important:
        // optional parameters normally set AFTER required parameters.
    }

    private defaultParameters(): void {

        // Default value is used
        // when argument is not provided.

        function greeting(name: string, prefix: string = "Hello"): string {

            return `${prefix} ${name}`;
        }


        console.log(greeting("Artem"));
        console.log(greeting("Artem", "Hi"));
    }

    private restParameters(): void {

        // ...numbers collects all arguments into an array.

        function sum(...numbers: number[]): number {

            let result = 0;

            for (const number of numbers) {
                result += number;
            }

            return result;
        }


        console.log(sum(1, 2));
        console.log(sum(1, 2, 3, 4, 5));
    }

    private functionOverloading(): void {

        // One function can have several allowed signatures.

        function convert(value: number): string;
        function convert(value: boolean): string;

        function convert(value: number | boolean): string {
            return String(value);
        }


        console.log(convert(123));
        console.log(convert(true));

        // convert("hello");
        // ERROR No overload matches this call.
    }




}