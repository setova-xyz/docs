# Non-Custodial Architecture

Setova is designed so your owner key remains the root of authority across every chain. Setova's backend cannot unilaterally withdraw user funds, expand signed spending permissions, or execute autonomous discretionary trades.

## Custody Diagram

```mermaid
flowchart LR
  Owner["User Owner Key<br/>(Privy Embedded / WalletConnect)"] -->|"Direct Control / Sign"| Kernel["ZeroDev Kernel v3.1<br/>(ERC-4337 EntryPoint v0.7)"]
  Kernel -->|"Manual Swap / Set / Earn"| Venues["Allowlisted DEXs, Bridges &<br/>Lending Pools (LI.FI, 1inch, Aave, Morpho)"]
  Kernel -->|"Bounded Session Key<br/>(User-Signed grantId)"| Hook["DcaSpendGrantHook<br/>(ERC-7579 Execution Hook)"]
  Hook -->|"Enforces Cap, Cooldown & Window"| Venues
  Owner -->|"Direct Emergency Exit<br/>(No Backend Required)"| EP["EntryPoint.handleOps<br/>(Public RPC)"]
  EP --> Kernel
```

## Core Trust Boundaries

| Boundary | Enforcement |
| --- | --- |
| **Owner keys stay client-side** | Setova never stores or accesses user owner private keys. |
| **Bounded delegated execution** | AutoBuy and limit orders use scoped session keys validated on-chain by `DcaSpendGrantHook`. Missing, expired, revoked, or exceeded grants revert fail-closed. |
| **No pooled custody** | Swaps, Sets, Earn positions, and Launchpad claims settle directly in each user's own wallet address. |
| **No autonomous AI trading** | AI chat and Setova Connect MCP only read authorized data or stage expiring `/review` links requiring explicit wallet confirmation. |
| **Verifiable open-source boundary** | Smart contracts, pure policy math, and emergency recovery scripts are published under MIT in [`setova-xyz/trust-boundary`](https://github.com/setova-xyz/trust-boundary). |

## Transparency on Upgradeability

* **User Smart Accounts (Kernel v3.1):** Controlled solely by the user's owner key. No Setova admin key.
* **Launchpad V3.1 (`LaunchCoordinatorV3`):** **Fully immutable.** No proxy, no owner, no admin, no pause switch.
* **AutoBuy Guardrail (`DcaHookProxy` + `DcaSpendGrantHook`):** **UUPS upgradeable.** The proxy owner is currently a single deployer EOA (`0x1487eB5aED25466f9bb9dd59e45Aee7f7e6A3FD7`). The owner can manage global venue/out-token allowlists and authorize upgrades, but cannot pull user funds directly or alter per-user `grantId` caps. Migrating proxy ownership to a Safe multisig with a timelock is planned.
