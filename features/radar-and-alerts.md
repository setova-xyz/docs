# Radar & Price Alerts

**Radar** watches your tracked tokens and market thresholds around the clock and delivers actionable alerts via **Telegram (`@setova_bot`)** and in-app notifications.

## Video Walkthrough

{% embed url="https://www.youtube.com/watch?v=jvCWsLWnctQ" %}
Watch: Create plain-English price alerts delivered to Telegram with Setova Radar.
{% endembed %}

## Creating a Radar

Open **Radar** (`/radar`) and choose what to monitor:

* **Price-move radars:** Alert when a token moves by a target percentage relative to a clear reference window (for example, `24h high`, `24h low`, or `7d high`).
* **Cadence:** Choose `daily`, `weekly`, or `monthly` summaries, or edit existing `live` radars.

## Cooldowns & Anti-Spam Behavior

* Alert cooldowns and idempotency keys are scoped **per individual radar**, so two radars watching the same asset do not silence each other.
* For `live` sweeps, a 1-hour anti-spam floor prevents repeated notifications on choppy candles, while still allowing same-day re-fires after the cooldown expires.

## Sent Message History

Every radar detail page (`/radar/[id]`) displays the **full history of sent messages**, including exact trigger prices, percentage changes, reference labels, and timestamps.

## Pricing (x402 on Base)

* Your first **3 Radar alerts are free**.
* After the free tier, alerts cost **`$0.10` USDC per alert**, settled via **x402** on Base.
* Credit packs are available with discounts up to **20% off**.
