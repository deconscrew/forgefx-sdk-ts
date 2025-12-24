import { apiRequest } from './request.js';
import { LicenseInvalidError } from './errors.js';
export class ForgeFXClient {
    apiKey;
    baseUrl;
    constructor(opts) {
        if (!opts.apiKey) {
            throw new Error('ForgeFXClient requires an apiKey');
        }
        this.apiKey = opts.apiKey;
        this.baseUrl = (opts.baseUrl || 'https://api.outlawcodestudio.com')
            .replace(/\/$/, '');
    }
    async health() {
        return apiRequest({
            baseUrl: this.baseUrl,
            apiKey: this.apiKey,
            path: '/health'
        });
    }
    async validate(product) {
        const result = await apiRequest({
            baseUrl: this.baseUrl,
            apiKey: this.apiKey,
            path: '/v1/validate',
            method: 'POST',
            body: { product }
        });
        if (!result.valid) {
            throw new LicenseInvalidError(result.reason);
        }
        return result;
    }
}
