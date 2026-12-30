# AI Chat, Research & Setova Connect MCP

Use Setova's built-in assistant or connect your favorite external AI client — **ChatGPT, Claude, Cursor, or Antigravity** — without ever handing over your signing keys.

## Video Walkthrough

{% embed url="https://www.youtube.com/watch?v=P_GaV283KBU" %}
Watch: Use 13 built-in analysis skills or connect ChatGPT, Claude, and Cursor safely via MCP.
{% endembed %}

## In-App AI Chat & Research

* **Portfolio Analysis:** Ask about holdings, cross-chain balances, overlap across Sets, open orders, and AutoBuy runway.
* **Research Briefs:** Generate structured market and asset research under **Research** (`/research`).
* **Wallet-Confirmed Execution:** The assistant can never move funds on its own. When you ask to trade, it prepares a review preview where you inspect quotes, fees, and gas and confirm inside your wallet.

## Setova Connect MCP (OAuth 2.1)

**Setova Connect MCP** exposes **36 tools across 8 OAuth 2.1 scopes** over Streamable HTTP so external AI apps can connect securely.

### Live Discovery Endpoints

| Resource | URL | Standard |
| --- | --- | --- |
| **MCP Server Endpoint** | `https://app.setova.xyz/api/mcp` | MCP Streamable HTTP |
| **OAuth Protected Resource** | `https://app.setova.xyz/.well-known/oauth-protected-resource` | RFC 9728 |
| **OAuth Authorization Server** | `https://app.setova.xyz/.well-known/oauth-authorization-server` | RFC 8414 |
| **AI Resource Catalog** | `https://app.setova.xyz/.well-known/ai-catalog.json` | ARD 1.0 |
| **MCP Server Card** | `https://app.setova.xyz/api/mcp/server-card` | MCP Server Card (draft) |

### Connecting ChatGPT, Claude, or Cursor

1. Add `https://app.setova.xyz/api/mcp` as a remote MCP server in your client.
2. Complete the OAuth 2.1 PKCE (S256) consent screen at `app.setova.xyz/oauth/authorize` and pick only the scopes you want to grant.
3. Disconnect or revoke access anytime in **Settings → Connected Apps**.

## Telegram Bot (`@setova_bot`)

Link Telegram from `/connect/telegram` to receive real-time order fill details (exact token quantity, price, USD amount, explorer link), AutoBuy summaries, and Radar alerts.

For the full scope table and security guarantees, see [MCP & AI Safety Architecture](../security/mcp-and-ai-safety.md).
