'use client';

export function IFOSection() {
  const ifos = [
    {
      id: 1,
      name: 'ProjectX Token',
      symbol: 'PROJX',
      status: 'active',
      raised: '$450,000',
      target: '$1,000,000',
      participants: 1234,
      startTime: '2024-01-15',
      endTime: '2024-01-22',
      minCommit: '100 USDC',
      maxCommit: '10,000 USDC',
    },
    {
      id: 2,
      name: 'DeFi Protocol',
      symbol: 'DEFI',
      status: 'upcoming',
      raised: '$0',
      target: '$2,000,000',
      participants: 0,
      startTime: '2024-02-01',
      endTime: '2024-02-08',
      minCommit: '50 USDC',
      maxCommit: '5,000 USDC',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Initial Farm Offerings (IFO)
        </h2>
        <p className="text-gray-400">
          Get early access to promising new token launches
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ifos.map((ifo) => (
          <div
            key={ifo.id}
            className="bg-gray-900 rounded-lg p-6 shadow-xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {ifo.name}
                </h3>
                <p className="text-gray-400">{ifo.symbol}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  ifo.status === 'active'
                    ? 'bg-green-500 bg-opacity-20 text-green-500'
                    : 'bg-blue-500 bg-opacity-20 text-blue-500'
                }`}
              >
                {ifo.status === 'active' ? 'Live Now' : 'Upcoming'}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-semibold">
                  {ifo.raised} / {ifo.target}
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all"
                  style={{
                    width: ifo.status === 'active' ? '45%' : '0%',
                  }}
                />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-sm mb-1">Participants</p>
                <p className="text-white font-bold">{ifo.participants}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-sm mb-1">Min Commit</p>
                <p className="text-white font-bold">{ifo.minCommit}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-sm mb-1">Start Date</p>
                <p className="text-white font-bold">{ifo.startTime}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-sm mb-1">End Date</p>
                <p className="text-white font-bold">{ifo.endTime}</p>
              </div>
            </div>

            {/* Action Button */}
            <button
              disabled={ifo.status === 'upcoming'}
              className={`w-full py-4 rounded-lg font-bold text-lg transition-colors ${
                ifo.status === 'active'
                  ? 'bg-green-500 text-white hover:bg-green-600 shadow-lg'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              {ifo.status === 'active' ? 'Participate Now' : 'Coming Soon'}
            </button>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div className="mt-8 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-6">
        <h3 className="text-green-500 font-bold mb-2">🚀 About IFOs</h3>
        <p className="text-gray-300 text-sm mb-3">
          Initial Farm Offerings allow you to get early access to new token launches. 
          Commit your tokens during the offering period to receive new project tokens at launch.
        </p>
        <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
          <li>Fair distribution mechanism</li>
          <li>Vetted projects only</li>
          <li>Gasless participation via AGW</li>
          <li>Automatic token distribution</li>
        </ul>
      </div>
    </div>
  );
}
