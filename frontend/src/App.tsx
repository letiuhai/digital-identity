import { useState } from 'react';
import './index.css';
import WalletConnect from './components/WalletConnect';
import RegisterIdentity from './components/RegisterIdentity';
import ViewIdentity from './components/ViewIdentity';
import IssueCredential from './components/IssueCredential';
import ViewCredentials from './components/ViewCredentials';

type Tab = 'register' | 'view-identity' | 'issue' | 'view-credentials';

function App() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('register');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'register', label: 'Register Identity' },
    { id: 'view-identity', label: 'View Identity' },
    { id: 'issue', label: 'Issue Credential' },
    { id: 'view-credentials', label: 'View Credentials' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🆔 Stellar Digital Identity
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Decentralized Identity & Verifiable Credentials on Stellar
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
            <span>Testnet</span>
            <span className="mx-2">•</span>
            <span className="font-mono text-xs">
              {import.meta.env.VITE_CONTRACT_ID.substring(0, 8)}...
            </span>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <WalletConnect onWalletChange={setWalletAddress} />
        </div>

        <div className="max-w-6xl mx-auto mb-6">
          <div className="flex flex-wrap gap-2 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-3 rounded-lg font-medium transition duration-200 ${
                  activeTab === tab.id
                    ? 'bg-stellar-purple text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {activeTab === 'register' && <RegisterIdentity walletAddress={walletAddress} />}
          {activeTab === 'view-identity' && <ViewIdentity />}
          {activeTab === 'issue' && <IssueCredential walletAddress={walletAddress} />}
          {activeTab === 'view-credentials' && <ViewCredentials />}
        </div>

        <div className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>Built with ❤️ on Stellar Network</p>
          <p className="mt-2">
            <a
              href="https://developers.stellar.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stellar-blue hover:underline"
            >
              Stellar Documentation
            </a>
            {' • '}
            <a
              href={`https://stellar.expert/explorer/testnet/contract/${import.meta.env.VITE_CONTRACT_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stellar-blue hover:underline"
            >
              View Contract
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
