# Launchpad V4 Technical Spec

Setova's active Launchpad (internally tagged **Stage A / V3.1**) deploys immutable Uniswap V4 token launches across **Base**, **BNB Chain**, and **Robinhood Chain**.

## Contracts in Production Scope

All five contracts are published in [`setova-xyz/trust-boundary/contracts/launchpad-v4`](https://github.com/setova-xyz/trust-boundary/tree/main/contracts/launchpad-v4):

* `LaunchCoordinatorV3.sol` — Immutable factory and coordinator (`22,964 B` runtime code, safely under EIP-170's `24,576 B` ceiling).
* `CreatorFeeHookV3.sol` — Uniswap V4 hook (`0x20CC` flags in V3.1) handling pool initialization gating and deterministic creator fee accounting.
* `CreatorFeeReserveV3.sol` — Reserves accrued creator fees for deterministic claiming.
* `CreatorFeeTermsV3.sol` — Immutable fee-split validation library.
* `LaunchTokenV3.sol` — Minimal ERC-20 token deployed at launch.

Stage B/C prototypes (`BuybackVestingVaultV3`, `HolderFeeEscrowV3`, `HolderTimeTokenV3`) are **not deployed** and are excluded from production scope.

## Security Hardening in V3.1

1. **`beforeInitialize` Coordinator Gate:** Pool initialization is gated to `sender == coordinator`, blocking mempool front-running / pool-init griefing.
2. **Immutable `tickSpacing` Binding:** `CreatorFeeHookV3` stores `tickSpacing` as an immutable and enforces `key.tickSpacing == tickSpacing` on every pool check.
3. **Zero-Fee Exact-Output Guard:** Exact-output sell partial-fill checks execute only when `creatorFeeBps != 0`.
4. **No Admin / No Proxy / No Upgradeability:** Once deployed, pool parameters, LP lock, and fee splits cannot be modified by Setova or the creator.

## Configuration & Liquidity Bounds

* **Pool Fee Tier:** `10000` pips (`1.00%`)
* **Tick Spacing:** `60`
* **Quote Tokens:** USDC (Base, `6` dec), USDT (BNB, `18` dec), USDG (Robinhood, `6` dec)
* **Minimum Initial Liquidity:** `$1` (`1_000_000` units on 6-dec chains; `1e18` on BNB)
* **Maximum Initial Liquidity (App Policy):** **`$100M`**

## Compatibility with Retired V3.0 Launches

Previous V3.0 coordinators (`0x00CC` hook flags) remain indexed **read-only** so creators and buyers of earlier launches can continue verifying on-chain receipts and claiming accrued fees.
