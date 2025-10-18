# Stellar Digital Identity - Frontend

React + TypeScript + Vite frontend for the Stellar Digital Identity smart contract.

## 🚀 Features

- **Wallet Integration**: Connect with Freighter and xBull wallets
- **Identity Management**: Register and view decentralized identities
- **Credential System**: Issue and manage verifiable credentials
- **Modern UI**: Responsive design with Tailwind CSS
- **TypeScript**: Full type safety with contract bindings

## 📋 Prerequisites

- Node.js 18+ and npm
- Freighter or xBull wallet extension
- Stellar testnet account with XLM

## 🛠️ Installation

```bash
npm install
```

## 🔧 Configuration

The `.env` file is already configured with the deployed contract:

```env
VITE_CONTRACT_ID=CAH6WWNIUC23G2ALT6X4RXGRVLJD5MXUHT7QJQ66KR26CYBZPTCMX4IL
VITE_NETWORK=testnet
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_HORIZON_RPC_URL=https://soroban-testnet.stellar.org
```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## 📦 Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🎯 Usage

### 1. Connect Wallet
Click "Connect Wallet" and choose your Stellar wallet (Freighter recommended).

### 2. Register Identity
- Fill in your DID (e.g., `did:stellar:alice`)
- Add metadata hash (IPFS hash of your identity data)
- Click "Register Identity"

### 3. View Identity
- Enter any Stellar address
- View complete identity details

### 4. Issue Credential
- Enter holder's address
- Set expiration date
- Add credential data hash
- Click "Issue Credential"

### 5. View Credentials
- Enter holder's address
- View all issued credentials with status (Valid/Expired/Revoked)

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── WalletConnect.tsx       # Wallet connection
│   │   ├── RegisterIdentity.tsx    # Identity registration
│   │   ├── ViewIdentity.tsx        # View identity details
│   │   ├── IssueCredential.tsx     # Issue credentials
│   │   └── ViewCredentials.tsx     # View credentials
│   ├── contracts/
│   │   └── digital-identity/       # Generated TypeScript bindings
│   ├── utils/
│   │   └── stellar-wallets.ts      # Wallet utilities
│   ├── contract-client.ts          # Contract client wrapper
│   ├── App.tsx                     # Main app component
│   └── main.tsx                    # Entry point
├── .env                            # Environment configuration
└── package.json
```

## 🔗 Contract Integration

The frontend uses auto-generated TypeScript bindings from the Stellar contract:

```typescript
import { Client } from "./contracts/digital-identity/dist";

const client = new Client({
  contractId: import.meta.env.VITE_CONTRACT_ID,
  networkPassphrase: import.meta.env.VITE_NETWORK_PASSPHRASE,
  rpcUrl: import.meta.env.VITE_HORIZON_RPC_URL,
  publicKey: walletAddress,
  signTransaction: async (xdr) => {
    const { signedTxXdr } = await kit.signTransaction(xdr);
    return { signedTxXdr };
  },
});
```

## 🎨 Styling

Built with Tailwind CSS v3 with custom Stellar theme colors:

- **Purple**: #7B3FE4 (Primary)
- **Blue**: #00A7E1 (Secondary)
- **Green**: #0FE29C (Success)

## 📱 Supported Wallets

- **Freighter** (Recommended)
- **xBull**
- **Albedo** (via wallet kit)

## 🔐 Security

- All transactions require wallet authorization
- Contract interactions are signed by the connected wallet
- No private keys are stored or transmitted

## 🐛 Troubleshooting

### Wallet Not Connecting
- Ensure Freighter or xBull extension is installed
- Check that you're on the testnet network
- Refresh the page and try again

### Transaction Failing
- Ensure your account has enough XLM for fees
- Check that the identity/credential doesn't already exist
- Verify all required fields are filled correctly

### UI Not Loading
- Clear browser cache
- Check console for errors
- Ensure contract bindings are built: `cd src/contracts/digital-identity && npm run build`

## 📚 Resources

- [Stellar Documentation](https://developers.stellar.org/docs)
- [Soroban Documentation](https://soroban.stellar.org/)
- [Freighter Wallet](https://www.freighter.app/)
- [Contract Explorer](https://stellar.expert/explorer/testnet/contract/CAH6WWNIUC23G2ALT6X4RXGRVLJD5MXUHT7QJQ66KR26CYBZPTCMX4IL)

## 📄 License

MIT
