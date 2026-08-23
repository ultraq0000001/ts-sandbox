// concrete class
// readonly modify
// encapsulation


export class Server {
    public readonly ip: string; //
    protected hostname: string;
    protected status: "stopped" | "running";
    public static createdServers: number = 0;

    constructor(ip: string, hostname: string) {
        this.ip = ip;
        this.hostname = hostname;
        this.status = "stopped";
        Server.createdServers++;

    }

    public start(): void {
        console.log(
            `${this.hostname} started on ${this.ip}`
        );
    }

    public stop(): void {
        this.status = "stopped";

        console.log(
            `${this.hostname} stopped`
        );
    }

    public getStatus(): string {
        return this.status;
    }
}