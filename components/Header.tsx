'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { ArrowRightOnRectangleIcon, WalletIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="border-b border-gray-800 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-green-500">AbstractSwap</h1>
            <span className="ml-3 px-2 py-1 text-xs font-semibold text-green-500 bg-green-500 bg-opacity-10 rounded">
              Testnet
            </span>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center gap-4">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="flex items-center gap-2 bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
              >
                <WalletIcon className="h-5 w-5" />
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="bg-gray-800 px-4 py-2 rounded-lg">
                  <p className="text-sm text-gray-400">Connected</p>
                  <p className="text-white font-mono text-sm">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5" />
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
