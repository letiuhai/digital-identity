import { Client } from "./contracts/digital-identity/dist";
import { kit } from "./utils/stellar-wallets";

const contractId = import.meta.env.VITE_CONTRACT_ID;
const networkPassphrase = import.meta.env.VITE_NETWORK_PASSPHRASE;
const rpcUrl = import.meta.env.VITE_HORIZON_RPC_URL;

export const getContractClient = async () => {
  const { address } = await kit.getAddress();
  
  const client = new Client({
    contractId,
    networkPassphrase,
    rpcUrl,
    publicKey: address,
    signTransaction: async (xdr: string) => {
      const { signedTxXdr } = await kit.signTransaction(xdr);
      return { signedTxXdr };
    },
  });

  return client;
};

export const shortenAddress = (address: string, chars = 4): string => {
  return `${address.substring(0, chars)}...${address.substring(address.length - chars)}`;
};

export const formatTimestamp = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleString();
};
