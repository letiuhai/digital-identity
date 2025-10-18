import { useState } from 'react';
import { getContractClient, shortenAddress, formatTimestamp } from '../contract-client';

interface Identity {
  owner: string;
  did: string;
  created_at: bigint;
  is_active: boolean;
  metadata_hash: string;
}

export default function ViewIdentity() {
  const [searchAddress, setSearchAddress] = useState('');
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setIdentity(null);

    try {
      const client = await getContractClient();
      const { result } = await client.get_identity({ owner: searchAddress });
      if (result && 'unwrap' in result) {
        setIdentity(result.unwrap() as Identity);
      } else {
        setIdentity(result as any);
      }
    } catch (err: any) {
      setError(err.message || 'Identity not found');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        View Identity
      </h2>

      <form onSubmit={handleSearch} className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Stellar Address
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={searchAddress}
              onChange={(e) => setSearchAddress(e.target.value)}
              placeholder="GXXXXXXX..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-purple focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-stellar-purple hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50"
            >
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
      </form>

      {error && (
        <div className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 p-4 rounded-lg mb-4">
          {error}
        </div>
      )}

      {identity && (
        <div className="space-y-4 bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
          <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-600">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Identity Details</h3>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                identity.is_active
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}
            >
              {identity.is_active ? 'Active' : 'Inactive'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Owner</p>
              <p className="font-mono text-sm text-gray-900 dark:text-white break-all">
                {shortenAddress(identity.owner, 8)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">DID</p>
              <p className="font-mono text-sm text-gray-900 dark:text-white">
                {identity.did}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Created At</p>
              <p className="text-sm text-gray-900 dark:text-white">
                {formatTimestamp(Number(identity.created_at))}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Metadata Hash</p>
              <p className="font-mono text-sm text-gray-900 dark:text-white break-all">
                {identity.metadata_hash}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
