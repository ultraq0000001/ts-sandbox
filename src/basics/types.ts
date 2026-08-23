import {Role} from "./enums/role.ts";

// NOTE: `enum` requires TypeScript transformation when running .ts files directly with Node.js.
// Add `--experimental-transform-types` to Node options in the Run Configuration.

export class Types {
    run(): void {
        console.log("\n--- TYPES ---");

        // this.primitives();
        // this.tuple();
        // this.enumExample();
        // this.anyAndUnknown();
        // this.unionAndLiteral();
        // this.typeAlias();

    }

    private primitives(): void {

        // number
        const age: number = 26;
        const price: number = 10.99;

        // string
        const name: string = "Sid";

        // boolean
        const isActive: boolean = true;

        // bigint
        const bigNumber: bigint = 9007199254740991n;

        console.log(age, price, name, isActive, bigNumber);
    }

    private tuple(): void {

        // Fixed length + fixed types
        let user: [string, number] = [
            "Sid",
            0
        ];

        // user = ["Corey", 8]
        // user = [0, "Corey"]
        // Error:  Type number is not assignable to type string

        console.log(user);
    }

    private enumExample(): void {

        const admin = {
            name: "Artem",
            role: Role.Admin,
        };

        const user = {
            name: "John",
            role: Role.User,
        };

        const guest = {
            name: "Bob",
            role: Role.Guest,
        };

        console.log(admin);
        console.log(user);
        console.log(guest);

        // Role.Admin = "super-admin";
        // ERROR: Cannot assign to Admin because it is a read-only property.

        const users = [admin, user, guest];
        for (const currentUser of users) {
            if (currentUser.role !== Role.Admin) {
                console.log(currentUser.name + " hasn't admin permissions");
            }
        }
    }

    private anyAndUnknown(): void {

        // any disables type checking.
        // Avoid when possible.
        let anything: any = "hello";

        anything = 123;
        anything = true;

        // console.log(anything);

        // TypeScript allows this
        // anything.someMethod();


        // unknown can also contain anything,
        // but TypeScript forces us to check the type.
        let value: unknown = "hello";
        value = 113;

        // console.log(value + 44);
        // ERROR - value is of type unknown

        if (typeof value === "number") {
            console.log(value + 44);
        }

        // That is why unknown is a safe option for situations where we really don't know the type of data received.
    }

    private unionAndLiteral(): void {

        // Union: several possible types
        let id: string | number;

        id = 123;
        id = "abc";


        // String literal type:
        // only these values are allowed
        let status: "pending" | "success" | "failed";

        status = "success";

        // status = "hello";
        // status = "Failed";
        // ERROR - Type "hello" is not assignable to type "pending" | "success" | "failed"

        console.log(id, status);
    }

    private typeAlias(): void {

        // Alias for a type
        type UserId = string | number;

        type User = {
            id: UserId;
            name: string;
            active: boolean;
        };

        const user1: User = {
            id: 1,
            name: "Artem",
            active: true,
        };

        const user2: User = {
            id: "3",
            name: "Artem",
            active: true,
        };

        console.log(user1);
        console.log(user2);
    }

}