import { 
  StellarWalletsKit, 
  WalletNetwork,
  FreighterModule,
  xBullModule,
} from '@creit.tech/stellar-wallets-kit';

// Initialize Stellar Wallets Kit with proper modules
export const kit = new StellarWalletsKit({
  network: WalletNetwork.TESTNET,
  selectedWalletId: 'freighter',
  modules: [
    new FreighterModule(),
    new xBullModule(),
  ],
});

export const connectWallet = async () => {
  try {
    await kit.openModal({
      onWalletSelected: async (option: any) => {
        kit.setWallet(option.id);
        const { address } = await kit.getAddress();
        return address;
      },
    });
  } catch (error) {
    console.error('Error connecting wallet:', error);
    throw error;
  }
};

export const getPublicKey = async (): Promise<string> => {
  try {
    const { address } = await kit.getAddress();
    return address;
  } catch (error) {
    console.error('Error getting public key:', error);
    throw error;
  }
};

export const signTransaction = async (xdr: string): Promise<string> => {
  try {
    const { signedTxXdr } = await kit.signTransaction(xdr);
    return signedTxXdr;
  } catch (error) {
    console.error('Error signing transaction:', error);
    throw error;
  }
};
