import { useState } from 'react';
import { getContractClient } from '../contract-client';

export default function RegisterIdentity({ walletAddress }: { walletAddress: string | null }) {
  const [did, setDid] = useState('');
  const [metadataHash, setMetadataHash] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) {
      setMessage({ type: 'error', text: 'Please connect your wallet first' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const client = await getContractClient();
      const tx = await client.register_identity({
        owner: walletAddress,
        did,
        metadata_hash: metadataHash,
      });
      
      await tx.signAndSend();

      setMessage({ type: 'success', text: 'Identity registered successfully!' });
      setDid('');
      setMetadataHash('');
    } catch (error: any) {
      console.error('Registration error:', error);
      setMessage({ type: 'error', text: error.message || 'Failed to register identity' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Register Identity
      </h2>

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Decentralized Identifier (DID)
          </label>
          <input
            type="text"
            value={did}
            onChange={(e) => setDid(e.target.value)}
            placeholder="did:stellar:alice123"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-purple focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
          <p className="mt-1 text-sm text-gray-500">Example: did:stellar:yourname</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Metadata Hash (IPFS)
          </label>
          <input
            type="text"
            value={metadataHash}
            onChange={(e) => setMetadataHash(e.target.value)}
            placeholder="QmHash..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-purple focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
          <p className="mt-1 text-sm text-gray-500">IPFS hash of your identity metadata</p>
        </div>

        {message && (
          <div
            className={`p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !walletAddress}
          className="w-full bg-stellar-blue hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Registering...' : 'Register Identity'}
        </button>
      </form>
    </div>
  );
}
