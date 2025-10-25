'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { SwapCard } from '@/components/SwapCard';
import { LiquiditySection } from '@/components/LiquiditySection';
import { FarmingSection } from '@/components/FarmingSection';
import { IFOSection } from '@/components/IFOSection';
import { useState } from 'react';

type Tab = 'swap' | 'liquidity' | 'farms' | 'ifo';

export default function Home() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<Tab>('swap');

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to AbstractSwap
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The next-gen DEX for seamless, gasless swaps and DeFi opportunities on Abstract Testnet
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('swap')}
            className={`px-6 py-3 text-lg font-semibold transition-colors ${
              activeTab === 'swap'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Swap
          </button>
          <button
            onClick={() => setActiveTab('liquidity')}
            className={`px-6 py-3 text-lg font-semibold transition-colors ${
              activeTab === 'liquidity'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Liquidity
          </button>
          <button
            onClick={() => setActiveTab('farms')}
            className={`px-6 py-3 text-lg font-semibold transition-colors ${
              activeTab === 'farms'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Farms
          </button>
          <button
            onClick={() => setActiveTab('ifo')}
            className={`px-6 py-3 text-lg font-semibold transition-colors ${
              activeTab === 'ifo'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            IFO
          </button>
        </div>

        {/* Content Sections */}
        {!isConnected ? (
          <div className="max-w-md mx-auto bg-gray-900 rounded-lg p-8 text-center shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-4">
              Connect Your Wallet
            </h2>
            <p className="text-gray-400 mb-6">
              Connect your Abstract Global Wallet to start trading, providing liquidity, and earning rewards.
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'swap' && <SwapCard />}
            {activeTab === 'liquidity' && <LiquiditySection />}
            {activeTab === 'farms' && <FarmingSection />}
            {activeTab === 'ifo' && <IFOSection />}
          </>
        )}

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          <div className="bg-gray-900 rounded-lg p-6 shadow-lg">
            <div className="text-green-500 text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-white mb-2">Gasless Swaps</h3>
            <p className="text-gray-400">
              Trade tokens without paying gas fees thanks to Abstract&apos;s native account abstraction
            </p>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 shadow-lg">
            <div className="text-green-500 text-3xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-white mb-2">Earn Rewards</h3>
            <p className="text-gray-400">
              Provide liquidity and stake LP tokens to earn trading fees and farm rewards
            </p>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 shadow-lg">
            <div className="text-green-500 text-3xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-white mb-2">Early Access</h3>
            <p className="text-gray-400">
              Participate in IFOs to get early access to promising new token launches
            </p>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 shadow-lg">
            <div className="text-green-500 text-3xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-white mb-2">Secure & Fast</h3>
            <p className="text-gray-400">
              Built on Abstract&apos;s ZK Stack with instant settlement and maximum security
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">
              Built on Abstract Testnet (Chain ID: 11124)
            </p>
            <p className="text-sm">
              Powered by Abstract Global Wallet &middot; Native Account Abstraction
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
