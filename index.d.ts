export interface CryptoAddressValidationResult {
  valid: boolean;
  requiresMemo: boolean;
  network: string;
  address?: string;
}

export interface CryptoAddressActionParams {
  network: string;
  onValidate?: (result: CryptoAddressValidationResult) => void;
}

export function checkCryptoAddress(address: string, network: string): CryptoAddressValidationResult;
export function cryptoAddress(
  node: HTMLInputElement,
  params: CryptoAddressActionParams
): { update(params: CryptoAddressActionParams): void; destroy(): void };
