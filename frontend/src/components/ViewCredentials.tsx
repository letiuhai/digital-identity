import { useState } from 'react';
import { getContractClient, shortenAddress, formatTimestamp } from '../contract-client';

interface Credential {
  id: string;
  holder: string;
  issuer: string;
  issued_at: bigint;
  expires_at: bigint;
  data_hash: string;
  is_revoked: boolean;
}

export default function ViewCredentials() {
  const [searchAddress, setSearchAddress] = useState('');
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setCredentials([]);

    try {
      const client = await getContractClient();
      const { result } = await client.get_credentials({ holder: searchAddress });
      setCredentials(result as any || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch credentials');
    } finally {
      setIsLoading(false);
    }
  };

  const isExpired = (expiresAt: bigint) => {
    const now = Math.floor(Date.now() / 1000);
    return Number(expiresAt) < now;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        View Credentials
      </h2>

      <form onSubmit={handleSearch} className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Holder Address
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

      {credentials.length === 0 && !error && !isLoading && searchAddress && (
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          No credentials found for this address
        </div>
      )}

      <div className="space-y-4">
        {credentials.map((credential, index) => (
          <div
            key={index}
            className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg border-l-4 border-stellar-blue"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Credential #{index + 1}
              </h3>
              <div className="flex gap-2">
                {credential.is_revoked && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                    Revoked
                  </span>
                )}
                {isExpired(credential.expires_at) && !credential.is_revoked && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                    Expired
                  </span>
                )}
                {!isExpired(credential.expires_at) && !credential.is_revoked && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    Valid
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Credential ID</p>
                <p className="font-mono text-xs text-gray-900 dark:text-white break-all">
                  {credential.id}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Issuer</p>
                <p className="font-mono text-sm text-gray-900 dark:text-white">
                  {shortenAddress(credential.issuer, 6)}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Issued At</p>
                <p className="text-sm text-gray-900 dark:text-white">
                  {formatTimestamp(Number(credential.issued_at))}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Expires At</p>
                <p className="text-sm text-gray-900 dark:text-white">
                  {formatTimestamp(Number(credential.expires_at))}
                </p>
              </div>

              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Data Hash</p>
                <p className="font-mono text-sm text-gray-900 dark:text-white break-all">
                  {credential.data_hash}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
