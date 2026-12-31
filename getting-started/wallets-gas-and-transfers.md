# Wallets, Cash Gas & Transfers

Setova uses modern account abstraction so you get one-tap multichain UX without giving up ownership of your keys.

## Wallet Architecture

* **Owner Signer:** Your embedded Privy wallet or external WalletConnect wallet is the sole owner of your funds.
* **EVM Smart Accounts (ZeroDev Kernel v3.1):** Built on ERC-4337 EntryPoint v0.7 (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`). Smart accounts allow batched multi-leg Set swaps, Cash Gas payment, and scoped ERC-7579 session-key hooks for AutoBuy and limit orders.
* **Solana Wallet:** Your Solana address holds SPL tokens, xStocks, and Jupiter Lend positions directly.
* **Hyperliquid Account:** Margin sits on Hyperliquid L1 under your own address, with separate balances for Main Perps and Stock (`xyz`) Perps.

## Default Cash Network (Base or Arbitrum USDC)

You can choose **Base USDC** or **Arbitrum USDC** as your Default Cash network on first visit, inside **Add Cash**, or under **Settings → Wallets**.

* Sending USDC on your chosen Default Cash chain goes directly to your Setova Wallet with zero bridge fee.
* Deposits from other chains bridge automatically into your Default Cash USDC.
* Spot buys, Sets, and cross-chain routes fund from your Default Cash USDC (with a one-tap switch in the Buy modal if your other home chain holds enough balance).

## Cash Gas (No Native Token Juggling)

On EVM chains, Pimlico's bundler and paymaster let you pay network gas directly in **USDC** (or **USDT** on BNB Chain) when you don't hold ETH or BNB.

* Gas is passed through at cost and displayed separately from Setova's trade fee before you sign.
* Unused gas reserves remain in your wallet.

## Arriving Deposits & Transfers

* **Live Deposit Tracking:** Whenever funds arrive on Base, Solana, Arbitrum, BNB Chain, or Robinhood Chain, the **Add Cash** modal shows a live status row with the arriving/arrived USD amount, network, timestamp, and transaction link.
* **Cross-Chain Cash Transfers:** Move USDC between Base, Arbitrum, Solana, BNB Chain, Robinhood Chain, and Hyperliquid directly from your Portfolio cash rows.
* **Perps Transfers:** Move USDC between Arbitrum and Hyperliquid (or between Main Perps and Stock `xyz` Perps). Withdrawals from Hyperliquid back to Arbitrum are tracked in-app with live status checks until settled.

## Exporting Keys & Disconnecting

You can inspect connected apps, active AutoBuy permissions, wallet addresses, and recovery options anytime under **Settings → Wallets & Security**, or exit directly with zero Setova backend dependency using [Zero-Backend Emergency Recovery](../security/emergency-recovery.md).
