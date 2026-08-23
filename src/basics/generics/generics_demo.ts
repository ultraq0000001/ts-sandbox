import {Repository} from "./repository.ts";
import type {ClientServer, MiniServer, Server} from "./models.ts";

export class GenericsDemo {

    public run(): void{
        // this.genericFunction();
        // this.genericConstraint();
        // this.genericClass();
        // this.genericInterface();
    }

    // Generic Function
    private genericFunction(): void {

        function getFirst<T>(items: T[]): T | undefined {
            return items[1];
        }

        const numbers: number[] = [10, 20, 30];
        const names: string[] = ["server-01", "server-02"];

        const firstNumber = getFirst<number>(numbers);
        const firstName = getFirst<string>(names);

        console.log(firstNumber);
        console.log(firstName);
    }

    // Generic Constraint
    private genericConstraint(): void {

        // const serverRepository = new Repository<MiniServer>();
        //
        // serverRepository.add({
        //     hostname: "qa-server-01",
        //     region: "US",
        // });
        //
        // const server = serverRepository.getById(6);
        // console.log(server);
    }

    // Generic Class
    private genericClass(): void{

        const serverRepository = new Repository<Server>();
        serverRepository.add({
            id: 1,
            hostname: "qa-server-01",
            ip: "10.0.0.10",
            environment: "qa",
        });

        serverRepository.add({
            id: 2,
            hostname: "stage-server-01",
            ip: "10.0.0.20",
            environment: "stage",
        });


        const clientServerRepository = new Repository<ClientServer>();
        clientServerRepository.add({
            id: 1,
            clientName: "Medtronic",
            hostname: "client-server-01",
            region: "EU",
        });

        clientServerRepository.add({
            id: 2,
            clientName: "Stripe",
            hostname: "client-server-02",
            region: "US",
        });

        const servers: Server[] = serverRepository.getAll();
        const clientServers: ClientServer[] = clientServerRepository.getAll();
        console.log(servers);
        console.log(clientServers);

        const server: Server | undefined =
            serverRepository.getById(2);

        const clientServer: ClientServer | undefined =
            clientServerRepository.getById(1);

        console.log(server);
        console.log(clientServer);
    }

    // Generic Interface
    private genericInterface(): void {
        interface Result<T> {
            value: T;
            timestamp: Date;
        }

        const serverResult: Result<Server> = {
            value: {
                id: 3,
                hostname: "prod-server-01",
                ip: "10.0.0.30",
                environment: "prod",
            },
            timestamp: new Date(),
        };
        console.log(serverResult);

        const clientServerResult: Result<ClientServer> = {
            value: {
                id: 3,
                clientName: "Avenga",
                hostname: "client-server-03",
                region: "UA",
            },
            timestamp: new Date(),
        }
        console.log(clientServerResult);
    }

}

const genericDemo = new GenericsDemo();
genericDemo.run();
