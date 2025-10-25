'use client';

import { useState } from 'react';
import { ArrowsUpDownIcon } from '@heroicons/react/24/outline';
import { TokenSelector } from './TokenSelector';
import { TransactionStatus } from './TransactionStatus';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';

export function SwapCard() {
  const [inputToken, setInputToken] = useState('ETH');
  const [outputToken, setOutputToken] = useState('USDC');
  const [inputAmount, setInputAmount] = useState('');
  const [outputAmount, setOutputAmount] = useState('');
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  const { writeContract, isPending: isWritePending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const handleSwap = async () => {
    if (!inputAmount || parseFloat(inputAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    try {
      // This is a placeholder - in production, you would call your DEX router contract
      // Example: writeContract with your router contract ABI and swap function
      alert('Swap functionality requires deployed DEX contracts. This is a UI demo.');
    } catch (error) {
      console.error('Swap error:', error);
    }
  };

  const handleFlipTokens = () => {
    setInputToken(outputToken);
    setOutputToken(inputToken);
    setInputAmount(outputAmount);
    setOutputAmount(inputAmount);
  };

  const handleInputChange = (value: string) => {
    setInputAmount(value);
    // In production, calculate output amount based on pool reserves
    const estimated = (parseFloat(value) * 0.997).toFixed(6);
    setOutputAmount(estimated || '');
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gray-900 rounded-lg p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-6">Swap Tokens</h2>

        {/* Input Token */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-2">
            From
          </label>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <input
                type="number"
                value={inputAmount}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="0.0"
                className="bg-transparent text-white text-2xl font-semibold outline-none w-full"
              />
              <TokenSelector
                selectedToken={inputToken}
                onSelect={setInputToken}
              />
            </div>
            <p className="text-sm text-gray-500">Balance: 0.0</p>
          </div>
        </div>

        {/* Flip Button */}
        <div className="flex justify-center -my-2 relative z-10">
          <button
            onClick={handleFlipTokens}
            className="bg-gray-800 p-2 rounded-lg border-4 border-gray-900 hover:bg-gray-700 transition-colors"
          >
            <ArrowsUpDownIcon className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        {/* Output Token */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-2">
            To
          </label>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <input
                type="number"
                value={outputAmount}
                readOnly
                placeholder="0.0"
                className="bg-transparent text-white text-2xl font-semibold outline-none w-full"
              />
              <TokenSelector
                selectedToken={outputToken}
                onSelect={setOutputToken}
              />
            </div>
            <p className="text-sm text-gray-500">Balance: 0.0</p>
          </div>
        </div>

        {/* Swap Details */}
        {inputAmount && outputAmount && (
          <div className="bg-gray-800 rounded-lg p-4 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Rate</span>
              <span className="text-white">
                1 {inputToken} = {(parseFloat(outputAmount) / parseFloat(inputAmount)).toFixed(6)} {outputToken}
              </span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Fee (0.25%)</span>
              <span className="text-white">
                {(parseFloat(inputAmount) * 0.0025).toFixed(6)} {inputToken}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Gas Fee</span>
              <span className="text-green-500 font-semibold">FREE (Gasless)</span>
            </div>
          </div>
        )}

        {/* Swap Button */}
        <button
          onClick={handleSwap}
          disabled={!inputAmount || isWritePending || isConfirming}
          className="w-full bg-green-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed shadow-lg"
        >
          {isWritePending || isConfirming ? 'Swapping...' : 'Swap'}
        </button>

        {/* Transaction Status */}
        {txHash && (
          <div className="mt-4">
            <TransactionStatus
              hash={txHash}
              isConfirming={isConfirming}
              isSuccess={isSuccess}
            />
          </div>
        )}
      </div>
    </div>
  );
}
