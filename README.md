# AbstractSwap - Next-Gen DEX on Abstract Testnet

A production-ready decentralized exchange built on Abstract Testnet with native account abstraction and gasless transactions.

## Features

- **Gasless Token Swaps**: Trade tokens without paying gas fees thanks to Abstract's native account abstraction
- **Liquidity Provision**: Add/remove liquidity and earn trading fees
- **Yield Farming**: Stake LP tokens to earn additional rewards
- **IFO Launchpad**: Early access to new token launches
- **Abstract Global Wallet**: Seamless onboarding with email, social login, or passkeys

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Abstract Global Wallet (AGW)** for wallet integration
- **Wagmi v2** for blockchain interactions
- **Viem v2** for Ethereum utilities
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Testnet Details

- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Smart Contract Integration

This dApp is designed to work with DEX smart contracts deployed on Abstract Testnet. Key contracts include:

- **Router**: Token swapping logic
- **Factory**: Liquidity pool creation
- **Pairs**: Individual liquidity pools
- **MasterChef**: Farming rewards distribution
- **IFO**: Token launch mechanism

## Deployment

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## License

MIT
