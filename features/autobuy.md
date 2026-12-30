# AutoBuy (Recurring Investing)

**AutoBuy** lets you automate recurring purchases of single tokens or multi-asset Sets on a daily, weekly, or monthly schedule without giving up custody of your wallet.

## Video Walkthrough

{% embed url="https://www.youtube.com/watch?v=qGbKlkX0E5o" %}
Watch: Set up non-custodial recurring buys with built-in backtests and on-chain spend caps.
{% endembed %}

## How It Works

1. Choose your assets, target split, USD amount per buy, and cadence (`daily`, `weekly`, or `monthly`).
2. Review the exact number of wallet approvals required before you sign.
3. Sign bounded on-chain session-key permissions tied to our [`DcaSpendGrantHook`](../security/autobuy-session-keys.md) guardrail contract.
4. Setova executes each scheduled buy within your signed spend cap and end date, settling tokens directly in your wallet.

## Multi-Chain Corridors

* **Same-Chain Legs (Base, Arbitrum, BNB, Robinhood):** 1 bounded swap grant per asset.
* **Cross-Chain Legs:** 1 bounded bridge/swap grant via Across or Relay.
* **Two-Leg Stock & BNB Corridors (Base → Robinhood / BNB):** 2 grants per asset — leg 1 bridges USDC to the destination chain, leg 2 executes an outcome-measured swap into the target stock or token.
* **Solana Auto-Funding (Base → Solana CCTP v2):** Optional burn-and-mint USDC transfer from Base straight to your own Solana USDC token account via Circle CCTP v2 (`MODE_CCTP_SOLANA`).

## Fees & Controls

* **Fee:** `0.25%` per recurring buy on new grants (existing legacy grants retain their pinned rate until renewed).
* **Spend Caps:** Every buy is limited by a strict per-buy ceiling and rolling interval budget enforced on-chain.
* **Pause, Resume, or Revoke Anytime:** Open **AutoBuy** (`/autorun`) to pause or stop a schedule, or open **Settings → Security** to inspect and revoke active permissions.

For the full smart-contract enforcement model, see [AutoBuy Session Keys & Guardrails](../security/autobuy-session-keys.md).
