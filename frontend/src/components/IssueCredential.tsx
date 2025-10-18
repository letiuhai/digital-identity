import { useState } from 'react';
import { getContractClient } from '../contract-client';

export default function IssueCredential({ walletAddress }: { walletAddress: string | null }) {
  const [holderAddress, setHolderAddress] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [dataHash, setDataHash] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) {
      setMessage({ type: 'error', text: 'Please connect your wallet first' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const client = await getContractClient();
      const expiresAtTimestamp = BigInt(Math.floor(new Date(expiresAt).getTime() / 1000));
      
      const tx = await client.issue_credential({
        holder: holderAddress,
        issuer: walletAddress,
        expires_at: expiresAtTimestamp,
        data_hash: dataHash,
      });
      
      const { result } = await tx.signAndSend();
      
      console.log('Credential issue result:', result);
      console.log('Result type:', typeof result);
      console.log('Result keys:', result && typeof result === 'object' ? Object.keys(result) : 'N/A');
      
      // Convert credential ID to hex string
      let credentialId: string;
      if (result && typeof result === 'object' && 'buffer' in result) {
        // It's a Buffer object
        credentialId = Buffer.from(result.buffer as ArrayBuffer).toString('hex');
      } else if (ArrayBuffer.isView(result)) {
        credentialId = Buffer.from(result.buffer).toString('hex');
      } else if (typeof result === 'string') {
        credentialId = result;
      } else {
        credentialId = JSON.stringify(result);
      }

      setMessage({ 
        type: 'success', 
        text: `Credential issued successfully! ID: ${credentialId}` 
      });
      setHolderAddress('');
      setExpiresAt('');
      setDataHash('');
    } catch (error: any) {
      console.error('Issue credential error:', error);
      setMessage({ type: 'error', text: error.message || 'Failed to issue credential' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Issue Credential
      </h2>

      <form onSubmit={handleIssue} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Holder Address
          </label>
          <input
            type="text"
            value={holderAddress}
            onChange={(e) => setHolderAddress(e.target.value)}
            placeholder="GXXXXXXX..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-purple focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
          <p className="mt-1 text-sm text-gray-500">Address of the credential holder</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Expiration Date
          </label>
          <input
            type="datetime-local"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-purple focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Data Hash (IPFS)
          </label>
          <input
            type="text"
            value={dataHash}
            onChange={(e) => setDataHash(e.target.value)}
            placeholder="QmCredentialHash..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-purple focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
          <p className="mt-1 text-sm text-gray-500">IPFS hash of credential data</p>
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
          className="w-full bg-stellar-green hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Issuing...' : 'Issue Credential'}
        </button>
      </form>
    </div>
  );
}
