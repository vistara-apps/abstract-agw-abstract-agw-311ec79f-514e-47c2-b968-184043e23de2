'use client';

import { CheckCircleIcon, ClockIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface TransactionStatusProps {
  hash: `0x${string}`;
  isConfirming: boolean;
  isSuccess: boolean;
  error?: Error;
}

export function TransactionStatus({
  hash,
  isConfirming,
  isSuccess,
  error,
}: TransactionStatusProps) {
  const explorerUrl = `https://explorer.testnet.abs.xyz/tx/${hash}`;

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-start gap-3">
        {isConfirming && (
          <>
            <ClockIcon className="h-6 w-6 text-blue-500 flex-shrink-0 animate-pulse" />
            <div className="flex-1">
              <p className="text-white font-semibold mb-1">Transaction Pending</p>
              <p className="text-gray-400 text-sm mb-2">
                Waiting for confirmation...
              </p>
            </div>
          </>
        )}
        
        {isSuccess && (
          <>
            <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-white font-semibold mb-1">Transaction Confirmed</p>
              <p className="text-gray-400 text-sm mb-2">
                Your transaction was successful!
              </p>
            </div>
          </>
        )}
        
        {error && (
          <>
            <XCircleIcon className="h-6 w-6 text-red-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-white font-semibold mb-1">Transaction Failed</p>
              <p className="text-gray-400 text-sm mb-2">
                {error.message}
              </p>
            </div>
          </>
        )}
      </div>
      
      <a
        href={explorerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:text-blue-400 text-sm font-medium inline-flex items-center gap-1 mt-2"
      >
        View on Explorer →
      </a>
    </div>
  );
}
