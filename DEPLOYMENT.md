# Digital Identity Contract - Deployment Guide

Complete step-by-step guide for deploying the Digital Identity smart contract to Stellar Testnet.

## Prerequisites

### 1. Install Stellar CLI

```bash
curl -o- https://raw.githubusercontent.com/stellar/stellar-cli/main/install.sh | bash
```

Verify installation:
```bash
stellar --version
```

### 2. Create Testnet Account

Generate a new keypair:
```bash
stellar keys generate alice --network testnet
```

Fund your account on testnet:
```bash
stellar keys fund alice --network testnet
```

### 3. Clone and Build

```bash
cd stellar-digital-identity
cargo test  # Run tests first
```

## Deployment Steps

### Step 1: Build Contract

```bash
./scripts/01_build.sh
```

**Output**: WASM file at `target/wasm32-unknown-unknown/release/stellar_digital_identity.wasm`

### Step 2: Optimize WASM

```bash
./scripts/02_optimize.sh
```

**Output**: Optimized WASM at `target/wasm32-unknown-unknown/release/stellar_digital_identity_optimized.wasm`

This reduces the contract size and deployment costs.

### Step 3: Deploy to Testnet

```bash
./scripts/03_deploy_testnet.sh alice
```

**Expected Output**:
```
🚀 Deploying to Stellar Testnet...
Network: testnet
Source: alice

✅ Contract deployed successfully!
📝 Contract ID: CA...
```

**Important**: Save the Contract ID! You'll need it for all subsequent operations.

### Step 4: Initialize Contract

Replace `YOUR_CONTRACT_ID` with the actual contract ID from Step 3:

```bash
./scripts/04_initialize.sh testnet YOUR_CONTRACT_ID alice
```

**Expected Output**:
```
🔧 Initializing contract...
✅ Contract initialized successfully!
```

## Testing Deployment

### 1. Register an Identity

```bash
./scripts/05_register_identity.sh \
  testnet \
  YOUR_CONTRACT_ID \
  alice \
  "did:stellar:alice123" \
  "QmAliceMetadataHash"
```

### 2. Issue a Credential

First, create another identity for the holder:
```bash
stellar keys generate bob --network testnet
stellar keys fund bob --network testnet

./scripts/05_register_identity.sh \
  testnet \
  YOUR_CONTRACT_ID \
  bob \
  "did:stellar:bob456" \
  "QmBobMetadataHash"
```

Then issue a credential:
```bash
./scripts/06_issue_credential.sh \
  testnet \
  YOUR_CONTRACT_ID \
  alice \
  bob \
  1735689600 \
  "QmCredentialDataHash"
```

### 3. Query Data

Get Alice's identity:
```bash
./scripts/utils/get_identity.sh testnet YOUR_CONTRACT_ID alice
```

Get Bob's credentials:
```bash
./scripts/utils/get_credentials.sh testnet YOUR_CONTRACT_ID bob
```

Get total identity count:
```bash
./scripts/utils/get_identity_count.sh testnet YOUR_CONTRACT_ID
```

## Environment Configuration

Create a `.env` file for easy reference:

```bash
cat > .env << EOF
NETWORK=testnet
CONTRACT_ID=YOUR_CONTRACT_ID_HERE
ADMIN_ADDRESS=YOUR_ADMIN_ADDRESS
