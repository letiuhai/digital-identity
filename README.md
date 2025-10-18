# Stellar Digital Identity Contract

A decentralized identity and verifiable credentials system built on the Stellar blockchain using Soroban smart contracts.

## 🌟 Features

- **Decentralized Identity (DID)**: Register and manage digital identities on-chain
- **Verifiable Credentials**: Issue and verify credentials with cryptographic proof
- **Identity Management**: Store identity metadata with IPFS hashes
- **Credential Lifecycle**: Track issuance, expiration, and revocation status
- **Access Control**: Admin-based initialization and authorization

## 📋 Contract Functions

### Core Functions

#### `initialize(admin: Address)`
Initialize the contract with an admin address. Can only be called once.

#### `register_identity(owner: Address, did: String, metadata_hash: String)`
Register a new digital identity with a Decentralized Identifier (DID).
- `owner`: Address of the identity owner
- `did`: Decentralized Identifier (e.g., "did:stellar:user123")
- `metadata_hash`: IPFS hash of identity metadata

#### `issue_credential(holder: Address, issuer: Address, expires_at: u64, data_hash: String)`
Issue a verifiable credential to an identity holder.
- `holder`: Address receiving the credential
- `issuer`: Address issuing the credential
- `expires_at`: Unix timestamp when credential expires
- `data_hash`: IPFS hash of credential data
- Returns: Credential ID (BytesN<32>)

#### `get_identity(owner: Address)`
Retrieve identity information for an address.

#### `get_credentials(holder: Address)`
Get all credentials issued to an address.

#### `get_identity_count()`
Get the total number of registered identities.

## 🚀 Quick Start

### Prerequisites

- [Rust](https://rustup.rs/)
- [Stellar CLI](https://developers.stellar.org/docs/tools/developer-tools)
- Stellar testnet account with XLM

### 1. Build the Contract

```bash
./scripts/01_build.sh
```

### 2. Optimize WASM

```bash
./scripts/02_optimize.sh
```

### 3. Deploy to Testnet

```bash
./scripts/03_deploy_testnet.sh YOUR_SOURCE_ACCOUNT
```

Save the returned CONTRACT_ID for subsequent operations.

### 4. Initialize the Contract

```bash
./scripts/04_initialize.sh testnet CONTRACT_ID ADMIN_ADDRESS
```

## 📖 Usage Examples

### Register an Identity

```bash
./scripts/05_register_identity.sh \
  testnet \
  CONTRACT_ID \
  OWNER_ADDRESS \
  "did:stellar:alice" \
  "QmIdentityMetadata"
```

### Issue a Credential

```bash
./scripts/06_issue_credential.sh \
  testnet \
  CONTRACT_ID \
  ISSUER_ADDRESS \
  HOLDER_ADDRESS \
  1735689600 \
  "QmCredentialData"
```

### Query Identity

```bash
./scripts/utils/get_identity.sh testnet CONTRACT_ID OWNER_ADDRESS
```

### Query Credentials

```bash
./scripts/utils/get_credentials.sh testnet CONTRACT_ID HOLDER_ADDRESS
```

### Get Identity Count

```bash
./scripts/utils/get_identity_count.sh testnet CONTRACT_ID
```

## 🏗️ Project Structure

```
stellar-digital-identity/
├── src/
│   ├── lib.rs           # Main contract logic
│   └── test.rs          # Unit tests
├── scripts/
│   ├── 01_build.sh      # Build contract
│   ├── 02_optimize.sh   # Optimize WASM
│   ├── 03_deploy_testnet.sh  # Deploy to testnet
│   ├── 04_initialize.sh # Initialize contract
│   ├── 05_register_identity.sh  # Register identity
│   ├── 06_issue_credential.sh   # Issue credential
│   └── utils/
│       ├── get_identity.sh      # Query identity
│       ├── get_credentials.sh   # Query credentials
│       └── get_identity_count.sh # Query count
├── Cargo.toml           # Rust dependencies
└── README.md            # This file
```

## 🧪 Testing

Run all tests:

```bash
cargo test
```

## 📚 Data Structures

### Identity

```rust
pub struct Identity {
    pub owner: Address,
    pub did: String,
    pub created_at: u64,
    pub is_active: bool,
    pub metadata_hash: String,
}
```

### Credential

```rust
pub struct Credential {
    pub id: BytesN<32>,
    pub holder: Address,
    pub issuer: Address,
    pub issued_at: u64,
    pub expires_at: u64,
    pub data_hash: String,
    pub is_revoked: bool,
}
```

## 🔒 Error Codes

- `NotInitialized = 1`: Contract not initialized
- `AlreadyInitialized = 2`: Contract already initialized
- `Unauthorized = 3`: Caller not authorized
- `IdentityNotFound = 4`: Identity does not exist
- `IdentityAlreadyExists = 5`: Identity already registered
- `CredentialNotFound = 6`: Credential not found
- `CredentialRevoked = 7`: Credential has been revoked
- `InvalidInput = 8`: Invalid input provided

## 🌐 Use Cases

- **Digital Passports**: Government-issued identity credentials
- **Educational Certificates**: Verify degrees and certifications
- **Professional Licenses**: Medical, legal, or technical licenses
- **KYC/AML**: Know Your Customer verification
- **Access Control**: Decentralized authorization systems
- **Supply Chain**: Verify authenticity of products and participants

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📞 Support

For issues or questions, please open a GitHub issue.
