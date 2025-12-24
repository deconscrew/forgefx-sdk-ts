export class ForgeFXError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ForgeFXError';
    }
}
export class LicenseInvalidError extends ForgeFXError {
    constructor(reason) {
        super(reason || 'License invalid');
        this.name = 'LicenseInvalidError';
    }
}
