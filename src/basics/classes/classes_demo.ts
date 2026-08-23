import {Server} from "./server.ts";
import {DatabaseServer} from "./database_server.ts";
import {WebServer} from "./web_server.ts";
import {ApiServer} from "./api_server.ts";


const server = new Server("192.168.1.10", "backend-prod")
// console.log(server);

// server.ip = "10.0.0.27"
// ERROR -  Cannot assign to ip because it is a read-only property.

function runServer(main_server: Server) {
    main_server.start()
    console.log(main_server.getStatus());
    main_server.stop()
}

// runServer(server);


const database_server = new DatabaseServer(
    "10.10.0.20",
    "postrges-prod",
    5432,
    "user_db");

function runDatabaseServer(db_server: DatabaseServer) {
    db_server.start()
    db_server.connect();
    console.log(db_server.getStatus());
    db_server.stop();
}

// runDatabaseServer(database_server);


//getter-setter
// database_server.maxConnections = 20
// database_server.maxConnections = -10
// console.log(`Max connections is ${database_server.maxConnections}`);



// static
// console.log(Server.createdServers)
// DatabaseServer.serverOperationSystem()



// abstraction
const web_server = new WebServer("Nginx Server")
web_server.deploy()
web_server.printSomething()

const api_enable: boolean = false
const api_server = new ApiServer(api_enable)
api_server.deploy()