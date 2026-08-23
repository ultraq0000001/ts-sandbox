import {Server} from "./server.ts";
import {ServerDeployer} from "./aws_connector.ts";

export class WebServer extends ServerDeployer{
    private server_name: string;

    constructor(server_name: string) {
        super();
        this.server_name = server_name;
    }

    public deploy() {
        console.log(`${this.server_name} deployed successfully`);
    }


}