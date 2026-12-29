# Network Reference

Canonical chain IDs, quote assets, block explorers, and Setova smart-contract addresses.

## Supported Chains

| Network | Chain ID | Primary Quote Asset | Explorer |
| --- | --- | --- | --- |
| **Base** | `8453` | USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, 6 dec) | [basescan.org](https://basescan.org) |
| **Arbitrum One** | `42161` | USDC (`0xaf88d065e77c8cC2239327C5EDb3A432268e5831`, 6 dec) | [arbiscan.io](https://arbiscan.io) |
| **BNB Chain** | `56` | USDT (`0x55d398326f99059fF775485246999027B3197955`, 18 dec) / USDC (`0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d`, 18 dec) | [bscscan.com](https://bscscan.com) |
| **Robinhood Chain** | `4663` | USDG (`0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168`, 6 dec) | [robinhoodchain.blockscout.com](https://robinhoodchain.blockscout.com) |
| **Solana** | Mainnet-Beta | USDC (SPL, 6 dec) | [solscan.io](https://solscan.io) |
| **Hyperliquid** | L1 (`Main` / `xyz`) | USDC (margin) | [app.hyperliquid.xyz](https://app.hyperliquid.xyz) |

## Core ERC-4337 Infrastructure (EVM)

| Contract | Address |
| --- | --- |
| **EntryPoint v0.7** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` |
| **ZeroDev ECDSA Validator v0.7** | `0x845ADb2C711129d4f3966735eD98a9F09fC4cE57` |
| **Circle TokenMessengerV2 (Base → Solana CCTP)** | `0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d` |

## Uniswap V4 PoolManagers (Launchpad V4)

| Network | PoolManager |
| --- | --- |
| **Base (`8453`)** | `0x498581fF718922c3f8e6A244956aF099B2652b2b` |
| **BNB Chain (`56`)** | `0x28e2Ea090877bF75740558f6BFB36A5ffeE9e9dF` |
| **Robinhood Chain (`4663`)** | `0x8366a39CC670B4001A1121B8F6A443A643e40951` |

For all Setova-deployed contract addresses and verification statuses, see [Smart Contracts & Deployments](../security/smart-contracts.md).
