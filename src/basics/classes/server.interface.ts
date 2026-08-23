export interface Server {
    start(): void;
    stop(): void;
    getStatus(): string;
}   
