import { Buffer } from "buffer";
import { Address } from '@stellar/stellar-sdk';
import {
  AssembledTransaction,
  Client as ContractClient,
  ClientOptions as ContractClientOptions,
  MethodOptions,
  Result,
  Spec as ContractSpec,
} from '@stellar/stellar-sdk/contract';
import type {
  u32,
  i32,
  u64,
  i64,
  u128,
  i128,
  u256,
  i256,
  Option,
  Typepoint,
  Duration,
} from '@stellar/stellar-sdk/contract';
export * from '@stellar/stellar-sdk'
export * as contract from '@stellar/stellar-sdk/contract'
export * as rpc from '@stellar/stellar-sdk/rpc'

if (typeof window !== 'undefined') {
  //@ts-ignore Buffer exists
  window.Buffer = window.Buffer || Buffer;
}


export const networks = {
  testnet: {
    networkPassphrase: "Test SDF Network ; September 2015",
    contractId: "CAH6WWNIUC23G2ALT6X4RXGRVLJD5MXUHT7QJQ66KR26CYBZPTCMX4IL",
  }
} as const

export const IdentityError = {
  1: {message:"NotInitialized"},
  2: {message:"AlreadyInitialized"},
  3: {message:"Unauthorized"},
  4: {message:"IdentityNotFound"},
  5: {message:"IdentityAlreadyExists"},
  6: {message:"CredentialNotFound"},
  7: {message:"CredentialRevoked"},
  8: {message:"InvalidInput"}
}

export type DataKey = {tag: "Admin", values: void} | {tag: "IdentityCount", values: void} | {tag: "Identity", values: readonly [string]} | {tag: "Credentials", values: readonly [string]};


export interface Identity {
  created_at: u64;
  did: string;
  is_active: boolean;
  metadata_hash: string;
  owner: string;
}


export interface Credential {
  data_hash: string;
  expires_at: u64;
  holder: string;
  id: Buffer;
  is_revoked: boolean;
  issued_at: u64;
  issuer: string;
}

export interface Client {
  /**
   * Construct and simulate a initialize transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  initialize: ({admin}: {admin: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a register_identity transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  register_identity: ({owner, did, metadata_hash}: {owner: string, did: string, metadata_hash: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a issue_credential transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  issue_credential: ({holder, issuer, expires_at, data_hash}: {holder: string, issuer: string, expires_at: u64, data_hash: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<Buffer>>>

  /**
   * Construct and simulate a get_identity transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_identity: ({owner}: {owner: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<Identity>>>

  /**
   * Construct and simulate a get_credentials transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_credentials: ({holder}: {holder: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Array<Credential>>>

  /**
   * Construct and simulate a get_identity_count transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_identity_count: (options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<u64>>

}
export class Client extends ContractClient {
  static async deploy<T = Client>(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options: MethodOptions &
      Omit<ContractClientOptions, "contractId"> & {
        /** The hash of the Wasm blob, which must already be installed on-chain. */
        wasmHash: Buffer | string;
        /** Salt used to generate the contract's ID. Passed through to {@link Operation.createCustomContract}. Default: random. */
        salt?: Buffer | Uint8Array;
        /** The format used to decode `wasmHash`, if it's provided as a string. */
        format?: "hex" | "base64";
      }
  ): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy(null, options)
  }
  constructor(public readonly options: ContractClientOptions) {
    super(
      new ContractSpec([ "AAAABAAAAAAAAAAAAAAADUlkZW50aXR5RXJyb3IAAAAAAAAIAAAAAAAAAA5Ob3RJbml0aWFsaXplZAAAAAAAAQAAAAAAAAASQWxyZWFkeUluaXRpYWxpemVkAAAAAAACAAAAAAAAAAxVbmF1dGhvcml6ZWQAAAADAAAAAAAAABBJZGVudGl0eU5vdEZvdW5kAAAABAAAAAAAAAAVSWRlbnRpdHlBbHJlYWR5RXhpc3RzAAAAAAAABQAAAAAAAAASQ3JlZGVudGlhbE5vdEZvdW5kAAAAAAAGAAAAAAAAABFDcmVkZW50aWFsUmV2b2tlZAAAAAAAAAcAAAAAAAAADEludmFsaWRJbnB1dAAAAAg=",
        "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAAAAAAAAAAANSWRlbnRpdHlDb3VudAAAAAAAAAEAAAAAAAAACElkZW50aXR5AAAAAQAAABMAAAABAAAAAAAAAAtDcmVkZW50aWFscwAAAAABAAAAEw==",
        "AAAAAQAAAAAAAAAAAAAACElkZW50aXR5AAAABQAAAAAAAAAKY3JlYXRlZF9hdAAAAAAABgAAAAAAAAADZGlkAAAAABAAAAAAAAAACWlzX2FjdGl2ZQAAAAAAAAEAAAAAAAAADW1ldGFkYXRhX2hhc2gAAAAAAAAQAAAAAAAAAAVvd25lcgAAAAAAABM=",
        "AAAAAQAAAAAAAAAAAAAACkNyZWRlbnRpYWwAAAAAAAcAAAAAAAAACWRhdGFfaGFzaAAAAAAAABAAAAAAAAAACmV4cGlyZXNfYXQAAAAAAAYAAAAAAAAABmhvbGRlcgAAAAAAEwAAAAAAAAACaWQAAAAAA+4AAAAgAAAAAAAAAAppc19yZXZva2VkAAAAAAABAAAAAAAAAAlpc3N1ZWRfYXQAAAAAAAAGAAAAAAAAAAZpc3N1ZXIAAAAAABM=",
        "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAAAQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAANSWRlbnRpdHlFcnJvcgAAAA==",
        "AAAAAAAAAAAAAAARcmVnaXN0ZXJfaWRlbnRpdHkAAAAAAAADAAAAAAAAAAVvd25lcgAAAAAAABMAAAAAAAAAA2RpZAAAAAAQAAAAAAAAAA1tZXRhZGF0YV9oYXNoAAAAAAAAEAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAADUlkZW50aXR5RXJyb3IAAAA=",
        "AAAAAAAAAAAAAAAQaXNzdWVfY3JlZGVudGlhbAAAAAQAAAAAAAAABmhvbGRlcgAAAAAAEwAAAAAAAAAGaXNzdWVyAAAAAAATAAAAAAAAAApleHBpcmVzX2F0AAAAAAAGAAAAAAAAAAlkYXRhX2hhc2gAAAAAAAAQAAAAAQAAA+kAAAPuAAAAIAAAB9AAAAANSWRlbnRpdHlFcnJvcgAAAA==",
        "AAAAAAAAAAAAAAAMZ2V0X2lkZW50aXR5AAAAAQAAAAAAAAAFb3duZXIAAAAAAAATAAAAAQAAA+kAAAfQAAAACElkZW50aXR5AAAH0AAAAA1JZGVudGl0eUVycm9yAAAA",
        "AAAAAAAAAAAAAAAPZ2V0X2NyZWRlbnRpYWxzAAAAAAEAAAAAAAAABmhvbGRlcgAAAAAAEwAAAAEAAAPqAAAH0AAAAApDcmVkZW50aWFsAAA=",
        "AAAAAAAAAAAAAAASZ2V0X2lkZW50aXR5X2NvdW50AAAAAAAAAAAAAQAAAAY=" ]),
      options
    )
  }
  public readonly fromJSON = {
    initialize: this.txFromJSON<Result<void>>,
        register_identity: this.txFromJSON<Result<void>>,
        issue_credential: this.txFromJSON<Result<Buffer>>,
        get_identity: this.txFromJSON<Result<Identity>>,
        get_credentials: this.txFromJSON<Array<Credential>>,
        get_identity_count: this.txFromJSON<u64>
  }
}