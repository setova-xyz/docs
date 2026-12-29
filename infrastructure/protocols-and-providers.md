# Protocols & Providers

Setova integrates established wallet, routing, bridge, lending, equity, and data infrastructure. No provider receives custody of your funds on Setova's behalf outside the specific protocol you interact with.

## Wallets & Auth

| Provider | Role | Trust Boundary |
| --- | --- | --- |
| [**Privy**](https://www.privy.io) | Sign-in & embedded wallets | Client-side embedded key management; Setova never sees owner keys. |
| [**ZeroDev Kernel**](https://zerodev.app) | ERC-4337 v0.7 smart accounts (v3.1) | User-owned smart account supporting batched calls and ERC-7579 hooks. |
| [**Pimlico**](https://www.pimlico.io) | Bundler & USDC gas paymaster | Relays signed UserOps and settles optional Cash Gas in USDC/USDT. |
| [**WalletConnect (Reown)**](https://reown.com) | External wallet connections | Connects hardware and browser wallets via user-approved signatures. |

## Swaps, Perps & Launchpad

| Provider | Role | Trust Boundary |
| --- | --- | --- |
| [**LI.FI**](https://li.fi) | Multi-chain EVM swap & bridge routing | Aggregator calldata validated against user bounds and hook allowlists. |
| [**1inch**](https://1inch.io) | Best-price EVM DEX quotes | Non-custodial atomic swaps settling directly to the user's wallet. |
| [**Jupiter**](https://jup.ag) | Solana swaps & token routing | Native SPL swaps settling directly in the user's Solana wallet. |
| [**Hyperliquid**](https://hyperliquid.xyz) | Main & stock (`xyz`) perpetual futures | Margin held under the user's address on Hyperliquid L1; builder fee approved once. |
| [**Uniswap V4**](https://uniswap.org) | Immutable Launchpad pools & hooks | Permanently locked liquidity and deterministic creator-fee splits via `LaunchCoordinatorV3`. |

## Bridges & Funding

| Provider | Role | Trust Boundary |
| --- | --- | --- |
| [**Relay**](https://relay.link) | Fast cross-chain USDC bridging | Bounded cross-chain transfers verified against destination rules. |
| [**Circle CCTP v2**](https://www.circle.com/cross-chain-transfer-protocol) | Native USDC Base → Solana burns | `depositForBurn` pinned to the user's registered Solana USDC ATA (`MODE_CCTP_SOLANA`). |
| [**Across**](https://across.to) | Intent-based EVM bridging | Decodable deposit bounds for cross-chain AutoBuy corridors. |
| [**Coinbase Onramp**](https://www.coinbase.com/developer-platform/products/onramp) | Card & Apple Pay USDC funding | Direct onramp settlement into the user's Base wallet. |

## Earn & Tokenized Stocks

| Provider | Role | Trust Boundary |
| --- | --- | --- |
| [**Aave V3 & V4**](https://aave.com) | Lending & tokenized stock reserves | Direct wallet interaction; `0%` Setova fee. |
| [**Morpho**](https://morpho.org) | Curated ERC-4626 lending vaults | Direct wallet interaction; `0%` Setova fee. |
| [**Jupiter Lend**](https://jup.ag) | Solana native Earn pools | Direct SPL interaction; `0%` Setova fee. |
| [**Merkl**](https://merkl.xyz) | On-chain incentive claims | Direct wallet claim transactions for eligible campaigns. |
| [**Coinbase B20**](https://www.coinbase.com) | Base tokenized stocks | Issuer terms apply; eligible non-U.S. users. |
| [**Backed xStocks**](https://backed.fi) | Solana tokenized stocks | Issuer terms apply; 24/7 SPL stock tracking tokens. |

## Oracles, Networks & Market Data

| Provider | Role | Trust Boundary |
| --- | --- | --- |
| [**Alchemy**](https://www.alchemy.com) | Multi-chain RPC & webhooks | Read infrastructure and deposit/activity indexing. |
| [**Chainlink**](https://chain.link) | On-chain fair-value price feeds | Independent oracle reference data for pricing and guardrails. |
| [**Robinhood Chain**](https://robinhood.com) | Tokenized equity L2 network | Settlement network for Robinhood Chain stock tokens and Launchpad V4. |
| [**CoinGecko**](https://www.coingecko.com) | Live crypto prices & rankings | Read-only market data. |
| [**DefiLlama**](https://defillama.com) | Yield & liquidity data | Read-only APY and TVL analytics. |
