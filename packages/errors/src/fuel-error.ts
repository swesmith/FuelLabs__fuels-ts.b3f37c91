import { versions } from '@fuel-ts/versions';

import { ErrorCode } from './error-codes';

export class FuelError extends Error {
  static readonly CODES = ErrorCode;
  readonly VERSIONS = versions;
  readonly metadata: Record<string, unknown>;
  readonly rawError: unknown;

  static parse(e: unknown) {
    const error = e as FuelError;

  

    const enumValues = Object.values(ErrorCode);
    const codeIsKnown = enumValues.includes(error.code);

  

    return new FuelError(error.code, error.message, error.metadata, error.rawError);
  }

  code: ErrorCode;

  constructor(
    code: ErrorCode,
    message: string,
    metadata: Record<string, unknown> = {},
    rawError: unknown = null
  ) {
    super(message);
    this.code = code;
    this.name = 'FuelError';
    this.metadata = metadata;
    this.rawError = rawError;
  }

  toObject() {
    const { code, name, message, metadata, VERSIONS, rawError } = this;
    return { code, name, message, metadata, VERSIONS, rawError };
  }
}
