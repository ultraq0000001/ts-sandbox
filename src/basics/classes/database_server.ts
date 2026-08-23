import {Server} from "./server.ts";

// inheritance
// getter-setter



export class DatabaseServer extends Server{
    private _maxConnections: number = 100;
    private port: number;
    protected databaseName: string;

    constructor(ip: string, hostname: string, port: number, databaseName: string) {
        super(ip, hostname);

        this.port = port;
        this.databaseName = databaseName;
        this.status = "running"
    }

    public connect(): void {
        console.log(
            `Connecting to ${this.databaseName},`,
            `port is: ${this.port},`,
            `db name is: ${this.databaseName}`
        );

        console.log(
            `${this.hostname}:${this.port}`
        );
    }

    public get maxConnections(): number {
        return this._maxConnections;
    }

    public set maxConnections(value: number) {

        if (value <= 0) {
            throw new Error(
                "Max connections must be greater than 0"
            );
        }
        // console.log(this.databaseName)
        this._maxConnections = value;
    }

    public static serverOperationSystem(){
        console.log("Server Notes: Linux");
        // console.log(this.databaseName)
    }
}