import { apiRequest } from './request.js';
import { LicenseInvalidError } from './errors.js';

export class ForgeFXClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(opts: { apiKey: string; baseUrl?: string }) {
    if (!opts.apiKey) {
      throw new Error('ForgeFXClient requires an apiKey');
    }

    this.apiKey = opts.apiKey;
    this.baseUrl = (opts.baseUrl || 'https://api.outlawcodestudio.com')
      .replace(/\/$/, '');
  }

  async health() {
    return apiRequest<{ status: string }>({
      baseUrl: this.baseUrl,
      apiKey: this.apiKey,
      path: '/health'
    });
  }

  async validate(product: string) {
    const result = await apiRequest<any>({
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
