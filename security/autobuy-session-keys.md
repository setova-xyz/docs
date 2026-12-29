# AutoBuy Session Keys & Guardrails

AutoBuy and limit orders use **ERC-7579 execution hooks** on ZeroDev Kernel v3.1 smart accounts so a session key can only execute strictly bounded actions you authorized upfront.

## Lifecycle

```mermaid
sequenceDiagram
  actor User
  participant App as Setova Web App
  participant Kernel as Kernel v3.1 Account
  participant Hook as DcaSpendGrantHook
  participant Worker as Setova Worker

  User->>App: Configure basket, cap & cadence
  App->>User: Show exact approvals & bounds
  User->>Kernel: Sign session-key grant + hook registration
  Kernel->>Hook: Register grantId bounds (maxSpend, windowBudget, cooldown)
  Note over Worker,Hook: Scheduled execution (no fresh signature needed within grant)
  Worker->>Kernel: Submit UserOp with session key
  Kernel->>Hook: preCheck() — verify allowlisted venue, spend cap & interval
  Kernel->>Kernel: Execute swap / bridge / CCTP burn
  Kernel->>Hook: postCheck() — verify no more than maxSpend left account
```

## Four Hook Modes

| Mode | Constant | Purpose | Key Enforcement |
| --- | --- | --- | --- |
| **Swap** | `MODE_SWAP` (`2`) | Same-chain buys (Base, Arbitrum, BNB, Robinhood) | Caps approval at `maxSpend`; `postCheck` asserts no more than `maxSpend` left the account. |
| **Bridge** | `MODE_BRIDGE` (`1`) | Cross-chain USDC leg | Decodes venue calldata and validates destination chain, token allowlist, and value floor. |
| **Solana CCTP** | `MODE_CCTP_SOLANA` (`3`) | Base USDC → user's own Solana USDC account | Decodes `depositForBurn` (no hook variant allowed) and pins recipient to the user-registered Solana ATA on Circle domain `5`. |
| **Limit Sell** | `MODE_SELL` (`4`) | One-time non-custodial sell order | Swaps ETH or ERC-20 (never `destToken`) via allowlisted venues; `postCheck` asserts `destToken` balance strictly increased. |

## Rolling Spend-Window Math (`SpendIntervalCap`)

`SpendIntervalCap` resets relative to `block.timestamp` rather than a fixed calendar grid. To prevent a single late buy from ratcheting into the next window and causing a false revert, Setova sizes every window to **70% of the shortest real gap** the scheduler can produce:

* **Daily** (`18h` min gap) → `12.6h` window
* **Weekly** (`7d` min gap) → `~4.9d` window
* **Monthly** (`28d` min gap) → `~19.6d` window

Source legs receive `1×` per-buy budget. Destination legs (leg 2 of a two-leg corridor) receive `2×` to tolerate async bridge retry-after-refund without risking extra user balance exposure.

## Revocation: Server Soft-Revoke vs. On-Chain Revoke

* **Pause / Soft-Revoke (in app):** Immediately wipes the encrypted session key stored server-side so Setova's worker can never submit another UserOp. Note that server deletion alone is not proof that the on-chain permission was removed.
* **On-Chain Revocation (owner-signed):** Uninstalls the permission/hook directly on your Kernel smart account via EntryPoint v0.7, permanently invalidating the session key on-chain.
