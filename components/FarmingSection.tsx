'use client';

export function FarmingSection() {
  const farms = [
    {
      id: 1,
      pair: 'ETH-USDC',
      apy: '45.2%',
      tvl: '$1,234,567',
      earned: '0.0',
      staked: '0.0',
    },
    {
      id: 2,
      pair: 'USDC-USDT',
      apy: '28.5%',
      tvl: '$892,341',
      earned: '0.0',
      staked: '0.0',
    },
    {
      id: 3,
      pair: 'ETH-WBTC',
      apy: '62.8%',
      tvl: '$2,456,789',
      earned: '0.0',
      staked: '0.0',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Farms</h2>
        <p className="text-gray-400">
          Stake your LP tokens to earn additional rewards
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {farms.map((farm) => (
          <div
            key={farm.id}
            className="bg-gray-900 rounded-lg p-6 shadow-xl hover:shadow-2xl transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  {farm.pair}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">APY: </span>
                    <span className="text-green-500 font-semibold">
                      {farm.apy}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">TVL: </span>
                    <span className="text-white font-semibold">{farm.tvl}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="bg-gray-800 rounded-lg p-4 min-w-[140px]">
                  <p className="text-gray-400 text-sm mb-1">Earned</p>
                  <p className="text-white font-bold text-lg">{farm.earned}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 min-w-[140px]">
                  <p className="text-gray-400 text-sm mb-1">Staked</p>
                  <p className="text-white font-bold text-lg">{farm.staked}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                  Stake
                </button>
                <button className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                  Harvest
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div className="mt-8 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-6">
        <h3 className="text-blue-500 font-bold mb-2">💡 How Farming Works</h3>
        <p className="text-gray-300 text-sm">
          Stake your LP tokens in farms to earn additional rewards on top of trading fees. 
          Higher APY farms typically have higher risk. Always do your own research before staking.
        </p>
      </div>
    </div>
  );
}
