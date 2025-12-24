export class ForgeFXError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ForgeFXError';
  }
}

export class LicenseInvalidError extends ForgeFXError {
  constructor(reason?: string) {
    super(reason || 'License invalid');
    this.name = 'LicenseInvalidError';
  }
}
