import { Buffer } from "buffer";
import { Client as ContractClient, Spec as ContractSpec, } from '@stellar/stellar-sdk/contract';
export * from '@stellar/stellar-sdk';
export * as contract from '@stellar/stellar-sdk/contract';
export * as rpc from '@stellar/stellar-sdk/rpc';
if (typeof window !== 'undefined') {
    //@ts-ignore Buffer exists
    window.Buffer = window.Buffer || Buffer;
}
export const networks = {
    testnet: {
        networkPassphrase: "Test SDF Network ; September 2015",
        contractId: "CAH6WWNIUC23G2ALT6X4RXGRVLJD5MXUHT7QJQ66KR26CYBZPTCMX4IL",
    }
};
export const IdentityError = {
    1: { message: "NotInitialized" },
    2: { message: "AlreadyInitialized" },
    3: { message: "Unauthorized" },
    4: { message: "IdentityNotFound" },
    5: { message: "IdentityAlreadyExists" },
    6: { message: "CredentialNotFound" },
    7: { message: "CredentialRevoked" },
    8: { message: "InvalidInput" }
};
export class Client extends ContractClient {
    options;
    static async deploy(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options) {
        return ContractClient.deploy(null, options);
    }
    constructor(options) {
        super(new ContractSpec(["AAAABAAAAAAAAAAAAAAADUlkZW50aXR5RXJyb3IAAAAAAAAIAAAAAAAAAA5Ob3RJbml0aWFsaXplZAAAAAAAAQAAAAAAAAASQWxyZWFkeUluaXRpYWxpemVkAAAAAAACAAAAAAAAAAxVbmF1dGhvcml6ZWQAAAADAAAAAAAAABBJZGVudGl0eU5vdEZvdW5kAAAABAAAAAAAAAAVSWRlbnRpdHlBbHJlYWR5RXhpc3RzAAAAAAAABQAAAAAAAAASQ3JlZGVudGlhbE5vdEZvdW5kAAAAAAAGAAAAAAAAABFDcmVkZW50aWFsUmV2b2tlZAAAAAAAAAcAAAAAAAAADEludmFsaWRJbnB1dAAAAAg=",
            "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAAAAAAAAAAANSWRlbnRpdHlDb3VudAAAAAAAAAEAAAAAAAAACElkZW50aXR5AAAAAQAAABMAAAABAAAAAAAAAAtDcmVkZW50aWFscwAAAAABAAAAEw==",
            "AAAAAQAAAAAAAAAAAAAACElkZW50aXR5AAAABQAAAAAAAAAKY3JlYXRlZF9hdAAAAAAABgAAAAAAAAADZGlkAAAAABAAAAAAAAAACWlzX2FjdGl2ZQAAAAAAAAEAAAAAAAAADW1ldGFkYXRhX2hhc2gAAAAAAAAQAAAAAAAAAAVvd25lcgAAAAAAABM=",
            "AAAAAQAAAAAAAAAAAAAACkNyZWRlbnRpYWwAAAAAAAcAAAAAAAAACWRhdGFfaGFzaAAAAAAAABAAAAAAAAAACmV4cGlyZXNfYXQAAAAAAAYAAAAAAAAABmhvbGRlcgAAAAAAEwAAAAAAAAACaWQAAAAAA+4AAAAgAAAAAAAAAAppc19yZXZva2VkAAAAAAABAAAAAAAAAAlpc3N1ZWRfYXQAAAAAAAAGAAAAAAAAAAZpc3N1ZXIAAAAAABM=",
            "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAAAQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAANSWRlbnRpdHlFcnJvcgAAAA==",
            "AAAAAAAAAAAAAAARcmVnaXN0ZXJfaWRlbnRpdHkAAAAAAAADAAAAAAAAAAVvd25lcgAAAAAAABMAAAAAAAAAA2RpZAAAAAAQAAAAAAAAAA1tZXRhZGF0YV9oYXNoAAAAAAAAEAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAADUlkZW50aXR5RXJyb3IAAAA=",
            "AAAAAAAAAAAAAAAQaXNzdWVfY3JlZGVudGlhbAAAAAQAAAAAAAAABmhvbGRlcgAAAAAAEwAAAAAAAAAGaXNzdWVyAAAAAAATAAAAAAAAAApleHBpcmVzX2F0AAAAAAAGAAAAAAAAAAlkYXRhX2hhc2gAAAAAAAAQAAAAAQAAA+kAAAPuAAAAIAAAB9AAAAANSWRlbnRpdHlFcnJvcgAAAA==",
            "AAAAAAAAAAAAAAAMZ2V0X2lkZW50aXR5AAAAAQAAAAAAAAAFb3duZXIAAAAAAAATAAAAAQAAA+kAAAfQAAAACElkZW50aXR5AAAH0AAAAA1JZGVudGl0eUVycm9yAAAA",
            "AAAAAAAAAAAAAAAPZ2V0X2NyZWRlbnRpYWxzAAAAAAEAAAAAAAAABmhvbGRlcgAAAAAAEwAAAAEAAAPqAAAH0AAAAApDcmVkZW50aWFsAAA=",
            "AAAAAAAAAAAAAAASZ2V0X2lkZW50aXR5X2NvdW50AAAAAAAAAAAAAQAAAAY="]), options);
        this.options = options;
    }
    fromJSON = {
        initialize: (this.txFromJSON),
        register_identity: (this.txFromJSON),
        issue_credential: (this.txFromJSON),
        get_identity: (this.txFromJSON),
        get_credentials: (this.txFromJSON),
        get_identity_count: (this.txFromJSON)
    };
}
