export interface Server {
    id: number;
    hostname: string;
    ip: string;
    environment: "dev" | "qa" | "stage" | "prod";
}

export interface ClientServer {
    id: number;
    clientName: string;
    hostname: string;
    region: string;
}

export interface MiniServer{
    hostname: string;
    region: string;
}