import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AbstractSwap - Next-Gen DEX on Abstract Testnet",
  description: "Seamless, gasless swaps and DeFi opportunities on Abstract Testnet with native account abstraction",
  keywords: ["DEX", "DeFi", "Abstract", "Swap", "Liquidity", "Farming", "AGW"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
