'use client';

import { useState } from 'react';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

export function LiquiditySection() {
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [token0Amount, setToken0Amount] = useState('');
  const [token1Amount, setToken1Amount] = useState('');

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-900 rounded-lg p-6 shadow-xl">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setMode('add')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-colors ${
              mode === 'add'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <PlusIcon className="h-5 w-5" />
            Add Liquidity
          </button>
          <button
            onClick={() => setMode('remove')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-colors ${
              mode === 'remove'
                ? 'bg-red-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <MinusIcon className="h-5 w-5" />
            Remove Liquidity
          </button>
        </div>

        {mode === 'add' ? (
          <>
            <h2 className="text-2xl font-bold text-white mb-6">Add Liquidity</h2>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-800 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Token A
                </label>
                <input
                  type="number"
                  value={token0Amount}
                  onChange={(e) => setToken0Amount(e.target.value)}
                  placeholder="0.0"
                  className="bg-transparent text-white text-2xl font-semibold outline-none w-full"
                />
                <p className="text-sm text-gray-500 mt-2">Balance: 0.0 ETH</p>
              </div>

              <div className="bg-gray-800 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Token B
                </label>
                <input
                  type="number"
                  value={token1Amount}
                  onChange={(e) => setToken1Amount(e.target.value)}
                  placeholder="0.0"
                  className="bg-transparent text-white text-2xl font-semibold outline-none w-full"
                />
                <p className="text-sm text-gray-500 mt-2">Balance: 0.0 USDC</p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 mb-6">
              <h3 className="text-white font-semibold mb-3">Pool Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Your Pool Share</span>
                  <span className="text-white">0%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">LP Tokens to Receive</span>
                  <span className="text-white">0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Gas Fee</span>
                  <span className="text-green-500 font-semibold">FREE</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-green-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors shadow-lg">
              Add Liquidity
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-6">Remove Liquidity</h2>
            
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <p className="text-gray-400 text-center mb-4">
                Select a liquidity position to remove
              </p>
              <div className="text-center text-gray-500">
                No liquidity positions found
              </div>
            </div>
          </>
        )}
      </div>

      {/* Your Liquidity Positions */}
      <div className="mt-8 bg-gray-900 rounded-lg p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4">Your Liquidity</h3>
        <div className="text-center text-gray-500 py-8">
          No liquidity positions yet. Add liquidity to start earning fees!
        </div>
      </div>
    </div>
  );
}
