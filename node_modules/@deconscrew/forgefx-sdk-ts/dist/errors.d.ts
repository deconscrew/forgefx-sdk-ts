export declare class ForgeFXError extends Error {
    constructor(message: string);
}
export declare class LicenseInvalidError extends ForgeFXError {
    constructor(reason?: string);
}
