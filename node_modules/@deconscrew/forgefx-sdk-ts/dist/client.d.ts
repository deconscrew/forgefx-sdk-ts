export declare class ForgeFXClient {
    private apiKey;
    private baseUrl;
    constructor(opts: {
        apiKey: string;
        baseUrl?: string;
    });
    health(): Promise<{
        status: string;
    }>;
    validate(product: string): Promise<any>;
}
