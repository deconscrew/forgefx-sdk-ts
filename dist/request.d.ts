export interface ApiRequestOptions {
    baseUrl: string;
    apiKey: string;
    path: string;
    method?: string;
    body?: unknown;
}
export declare function apiRequest<T>(opts: ApiRequestOptions): Promise<T>;
