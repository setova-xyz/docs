# Spot & Limit Orders

Open **Portfolio → Orders** (`/portfolio/orders`) to trade spot markets immediately or schedule price-triggered buy and sell orders.

## Video Walkthrough

{% embed url="https://www.youtube.com/watch?v=tst_hQ1opGI" %}
Watch: Place Spot limit buys, take-profit, stop-loss, and OCO brackets on Setova.
{% endembed %}

## Default View & Live Pricing

* The Orders screen defaults to **Spot** with a **1-day (`1D`)** chart timeframe.
* Live spot and perpetual prices update over **WebSocket**, falling back gracefully to HTTP polling if a connection drops.

## Market Swaps

* Aggregated routing through **LI.FI** and **1inch** on EVM chains and **Jupiter** on Solana.
* Shows expected output, minimum received, `0.50%` Setova fee (`$0.20` min), and network gas before you sign.

## Limit Orders (Target Buy & Take-Profit)

1. Choose **Buy** (target entry) or **Sell** (take-profit / stop) and set your trigger price and USD size.
2. Sign a bounded one-time trading session (`MODE_SWAP` for buys, `MODE_SELL` for sells).
3. Setova monitors live prices continuously with **`$0` upfront gas**.
4. When your target hits, the order executes within your signed limits and sends a detailed Telegram & in-app fill notification containing the exact token quantity, execution price, USD total, and transaction link.

{% hint style="info" %}
Only pay the `0.50%` swap fee and network gas if your target price actually executes. Canceling an unfilled order costs nothing in Setova fees.
{% endhint %}
