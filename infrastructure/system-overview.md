# System Overview

Setova separates **user custody and signing** (client-side and on-chain) from **scheduling, pricing, and routing** (off-chain orchestration). Even if every off-chain service went offline, user balances remain controllable on-chain.

## High-Level Architecture

```mermaid
flowchart LR
  User["Browser / Mobile App<br/>(app.setova.xyz)"] -->|"Client-Side Signing"| Wallets["User Wallets<br/>(Kernel v3.1 / Solana / Hyperliquid)"]
  User -->|"HTTPS / OAuth 2.1"| WebAPI["Setova Web & MCP API"]
  WebAPI -->|"Quotes & Balances"| Data["RPCs, Oracles & Market Feeds<br/>(Alchemy, Chainlink, CoinGecko, DefiLlama)"]
  WebAPI -->|"Durable Jobs"| Worker["Execution Worker<br/>(Temporal + Node)"]
  Worker -->|"WebSocket Price Watch"| Streams["Live Price Engine<br/>(Limit Orders & Radar)"]
  Worker -->|"Bounded UserOps Only"| Wallets
  Worker -->|"Alerts"| TG["Telegram (@setova_bot) & In-App"]
```

## Layer Responsibilities

1. **Client & Signing Layer:** Builds human-readable trade previews, calculates deterministic fees, and submits signatures locally through Privy or external wallets. Owner keys never leave the client.
2. **Web App & MCP Server:** Serves portfolio views, Sets, Markets, Earn, Launchpad, Rewards, and the hosted OAuth 2.1 MCP endpoint (`https://app.setova.xyz/api/mcp`).
3. **Execution Worker & Price Engine:** Runs durable scheduled jobs (AutoBuy executions, withdrawal reconciliation, Radar sweeps) and real-time WebSocket monitoring for spot/perp prices and limit-order triggers. Every automated execution runs through fail-closed policy checks and on-chain hooks.
4. **On-Chain Trust Boundary:** Deployed ERC-4337/ERC-7579 guardrails and immutable Uniswap V4 launchpad contracts enforce user-signed limits directly on-chain. Source code lives in [`setova-xyz/trust-boundary`](https://github.com/setova-xyz/trust-boundary).

## Live Pricing & Fallbacks

* **Spot & Perps:** WebSocket streams power live price charts and order books with automatic HTTP polling fallback.
* **Chain Reads & Broadcasts:** Multi-chain RPC reads and transaction webhooks run through Alchemy with public RPC fallbacks supported for emergency recovery.
