# Zero-Backend Emergency Recovery

If Setova's web app or servers are ever unreachable, you can recover your funds independently using only your exported owner key and a public RPC endpoint.

## Option 1: In-App Recovery Page

While the web app is reachable, visit **`https://app.setova.xyz/recover`** to inspect balances across Base, Arbitrum, BNB Chain, Robinhood Chain, Solana, and Hyperliquid and sweep funds to any destination address.

## Option 2: Standalone Open-Source Recovery Kit (No Backend)

Clone [`setova-xyz/trust-boundary`](https://github.com/setova-xyz/trust-boundary) and use the standalone TypeScript module under `recovery/`:

```bash
git clone https://github.com/setova-xyz/trust-boundary.git
cd trust-boundary/recovery
npm install
npx tsc --noEmit
```

### What `recovery/src/zero-backend-recovery.ts` Provides

1. **`scanEmergencyBalances`** — Queries public RPCs across Base, Arbitrum, BNB Chain, and Robinhood Chain (both EOA and Kernel v3.1 smart account) plus Hyperliquid's public `/info` API.
2. **`deriveAndVerifyKernelAccount`** — Re-derives your deterministic Kernel v3.1 address and reads `ecdsaValidatorStorage(account)` on ECDSA validator `0x845ADb2C711129d4f3966735eD98a9F09fC4cE57` to confirm on-chain ownership.
3. **`sweepKernelBalanceDirectOrSponsored`** — Calls `EntryPoint.handleOps` (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`) directly from your EOA with zero bundler or Setova paymaster required.
4. **`sweepEoaBalanceZeroBackend`** — Sends native or ERC-20 balances directly from your EOA.
5. **`withdrawHyperliquidDirectToArbitrum`** — Signs an EIP-712 `withdraw3` action locally and submits directly to `https://api.hyperliquid.xyz/exchange`.

{% hint style="warning" %}
Never paste your private key into any third-party website. Run offline/zero-backend recovery locally on a trusted machine, and move recovered assets to a fresh wallet if you ever suspect key exposure.
{% endhint %}
