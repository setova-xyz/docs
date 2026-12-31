# Supported Chains & Assets

Setova unifies crypto, stablecoins, tokenized equities, lending markets, and perpetual futures across six execution environments.

## Supported Networks

| Network | Primary Role in Setova | Primary Quote / Cash | Gas Payment |
| --- | --- | --- | --- |
| **Base** | Core crypto, Coinbase B20 stock tokens, Aave V3/V4, Morpho, Creator USDC payouts, Radar x402, Launchpad V4 | USDC | Cash Gas (USDC) or ETH |
| **Solana** | 24/7 crypto, Backed xStocks, Jupiter swaps, Jupiter Lend | USDC | Cash Gas (USDC) or SOL |
| **Arbitrum** | Default cash option (USDC), spot & wide-token trading (ARB, GMX, PENDLE, LINK, WBTC, WETH, etc.), Aave V3, Morpho Vaults, Hyperliquid bridge staging, Launchpad V4 | USDC | Cash Gas (USDC) or ETH |
| **BNB Chain** | Global crypto markets, XAUT (gold), Aave V3, Launchpad V4 | USDT / USDC | Cash Gas (USDT) or BNB |
| **Robinhood Chain** | Tokenized US stock L2, Launchpad V4 | USDG | Cash Gas or ETH |
| **Hyperliquid** | Main perpetuals & tokenized stock (`xyz`) perpetuals | USDC (margin) | Zero gas on order placement |

See the [Network Reference](../infrastructure/network-reference.md) for chain IDs, block explorers, and contract addresses.

## Asset Categories

* **Major & Ecosystem Crypto:** BTC (cbBTC), ETH, SOL, BNB, ZEC, DOGE, and liquid ERC-20 / SPL tokens.
* **Tokenized Stocks (Eligible Non-U.S. Users):**
  * **Base — Coinbase B20** (e.g., `NVDAc`, `ANTc`, `AAPLc`, `MSFTc`, `METAc`, `AMZNc`, `GOOGLc`, `TSLAc`, `MSTRc`, `SNDKc`, `AVGOc`, `AMDc`, `HOODc`).
  * **Solana — Backed xStocks** (e.g., `AAPL`, `TSLA`, `NVDA`, `ANTx`).
  * **Robinhood Chain — Stock Tokens** (e.g., `NVDA`, `TSLA`, `AAPL`, `MSFT`, `COIN`, `PLTR`, `SPY`, `SPCX`).
* **Tokenized Commodities & Yield Tokens:** Tether Gold (`XAUT`) and interest-bearing lending receipts from Aave, Morpho, and Jupiter Lend.

{% hint style="warning" %}
Tokenized stocks are restricted to eligible non-U.S. users and follow each issuer's terms and market liquidity conditions. Availability varies by jurisdiction.
{% endhint %}
