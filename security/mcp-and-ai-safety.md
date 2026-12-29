# MCP & AI Safety Architecture

**Setova Connect MCP** gives external AI assistants structured visibility into your portfolio without ever granting signing authority or custody of private keys.

## Execution Boundary

```mermaid
flowchart LR
  AI["External AI Client<br/>(ChatGPT / Claude / Cursor)"] -->|"OAuth 2.1 Token<br/>(PKCE S256)"| MCP["Setova Connect MCP<br/>(app.setova.xyz/api/mcp)"]
  MCP -->|"*:read scopes"| Read["Portfolio, Sets, Orders,<br/>Perps & Market Data"]
  MCP -->|"setova.review:prepare"| Review["Expiring Review Link<br/>(/review/[id] or /review/action)"]
  Review -->|"User Opens & Signs"| Wallet["User's Own Wallet"]
```

## OAuth 2.1 Scopes (8 Granular Permissions)

| Scope | Access Level | What It Allows |
| --- | --- | --- |
| `setova.portfolio:read` | Read-only | Current token valuations, holdings, and cross-chain balance coverage. |
| `setova.sets:read` | Read-only | Featured, Community, and personal Sets, weights, overlap, and historical returns. |
| `setova.orders:read` | Read-only | Open spot price orders, Hyperliquid orders, and bounded recent order history. |
| `setova.autobuy:read` | Read-only | Recurring AutoBuy schedules, cadences, spend caps, and expiry dates. |
| `setova.perps:read` | Read-only | Hyperliquid perpetual positions, margin summaries, fills, and open orders. |
| `setova.market:read` | Read-only | Live spot quotes, technical indicators, prediction markets, and official macro releases. |
| `setova.review:prepare` | Staged review only | Creates expiring in-app review links requiring explicit wallet confirmation inside Setova. |
| `setova.workspace:write` | Reversible writes | Saves private Sets, updates watchlists, adds read-only watch wallets, and updates preferences (never moves funds). |

## Hard Guarantees

* **Zero Private Key Exposure:** MCP clients never receive owner keys, session keys, or signing material.
* **Zero Autonomous Execution:** No MCP tool can submit an on-chain transaction or sign a Hyperliquid order.
* **Instant Revocation:** Revoke any connected client in one click from **Settings → Connected Apps**.
