import {ServerDeployer} from "./aws_connector.ts";

export class ApiServer extends ServerDeployer{
    private api_enable: boolean

    constructor(api_enable: boolean) {
        super();
        this.api_enable = api_enable;
    }

    public deploy() {
        if (this.api_enable) {
            console.log("Api Server deployed successfully.");
        } else {
            let errorMessage = `Cannot deploying Api Server with disable property 'api_enable'. Current state '${this.api_enable}`
            throw new Error(errorMessage);
        }
    }


}