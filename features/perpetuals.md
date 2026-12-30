# Perpetuals (Hyperliquid)

Trade crypto and tokenized stock perpetual futures on **Hyperliquid** directly inside Setova while keeping margin under your own wallet address.

## Video Walkthrough

{% embed url="https://www.youtube.com/watch?v=tst_hQ1opGI" %}
Watch: Trade 24/7 crypto and tokenized US stock perpetuals on Hyperliquid via Setova.
{% endembed %}

## Markets Supported

* **Main Perps:** Liquid crypto perpetual contracts on Hyperliquid L1.
* **Stock (`xyz`) Perps:** Tokenized equity perpetual markets supported via Hyperliquid's `xyz` dex.

## Key Trading Features

* **Market & Limit Orders** with leverage controls and clear liquidation estimates.
* **Market Stats Strip** (mark price, 24h change, funding rate, open interest).
* **Account Equity & Margin Usage KPIs** across both Main and Stock (`xyz`) margin balances.
* **Desktop Inline Order Book** with real-time WebSocket updates.
* **Position Controls:** Partial close and one-click position reverse.
* **Deposits, Internal Transfers & Withdrawal History:** Move USDC between Arbitrum, Main Perps, and Stock (`xyz`) Perps, and track Hyperliquid withdrawals back to Arbitrum with live status syncing (`Check status` / `Discard`).

## Fees & One-Time Builder Approval

* **Setova Builder Fee:** `0.02%` on top of Hyperliquid's venue trading fees.
* Requires a one-time wallet approval authorizing the Setova builder address.
* Order placement and cancellations on Hyperliquid carry **zero EVM gas**.

{% hint style="warning" %}
Perpetual futures use leverage and carry liquidation risk. Never trade margin you cannot afford to lose, and keep track of Hyperliquid's minimum withdrawal fee (currently `$1` charged by Hyperliquid when withdrawing back to Arbitrum).
{% endhint %}
