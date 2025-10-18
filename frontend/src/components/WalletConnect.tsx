import { useState, useEffect } from 'react';
import { connectWallet, getPublicKey } from '../utils/stellar-wallets';
import { shortenAddress } from '../contract-client';

interface WalletConnectProps {
  onWalletChange: (address: string | null) => void;
}

export default function WalletConnect({ onWalletChange }: WalletConnectProps) {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const address = await getPublicKey();
      setWalletAddress(address);
      onWalletChange(address);
    } catch (error) {
      setWalletAddress(null);
      onWalletChange(null);
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await connectWallet();
      const address = await getPublicKey();
      setWalletAddress(address);
      onWalletChange(address);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Wallet Connection
      </h2>
      
      {!walletAddress ? (
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full bg-stellar-purple hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </button>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Connected Address</p>
              <p className="font-mono text-lg text-gray-900 dark:text-white">
                {shortenAddress(walletAddress, 8)}
              </p>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <button
            onClick={() => {
              setWalletAddress(null);
              onWalletChange(null);
            }}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
