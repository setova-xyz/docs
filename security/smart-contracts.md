# Smart Contracts & Deployments

All active smart contracts in Setova's trust boundary are published under MIT with reproducible Foundry tests in [`setova-xyz/trust-boundary`](https://github.com/setova-xyz/trust-boundary).

## 1. Launchpad V3.1 — Immutable (Stage A)

No proxy, no admin key, no owner, no pause switch.

| Network | Chain ID | `LaunchCoordinatorV3` | Explorer Verification |
| --- | --- | --- | --- |
| **Base** | `8453` | [`0x184D8dE5Fde62f478630CA18f6E077C21a29c878`](https://basescan.org/address/0x184D8dE5Fde62f478630CA18f6E077C21a29c878) | BaseScan: **Verified** |
| **Arbitrum One** | `42161` | [`0x99Ec053568c708c4EE46e681f1be85E632E88e15`](https://arbiscan.io/address/0x99Ec053568c708c4EE46e681f1be85E632E88e15) | Arbiscan: **Verified** |
| **BNB Chain** | `56` | [`0x99Ec053568c708c4EE46e681f1be85E632E88e15`](https://bscscan.com/address/0x99Ec053568c708c4EE46e681f1be85E632E88e15) | BscScan: **Verified** |
| **Robinhood Chain** | `4663` | [`0x00C3B7ba21F8DA4E41CF692BAc40aa928a53d0e0`](https://robinhoodchain.blockscout.com/address/0x00C3B7ba21F8DA4E41CF692BAc40aa928a53d0e0) | Blockscout: manual upload pending |

### Retired V3.0 Coordinators (Read-Only)

Kept read-only so tokens launched prior to V3.1 can still verify receipts and claim LP/creator fees:

* **Base (`8453`):** `0xab6351dd044DEb522d1c71dfD48A6e2811dF9f60`
* **BNB (`56`):** `0xc6f21583CF649f9227D4c1F80172F5c96b452F41`
* **Robinhood (`4663`):** `0x99Ec053568c708c4EE46e681f1be85E632E88e15` *(numeric address coincides with BNB V3.1 on a separate chain)*

## 2. ZeroDev AutoBuy Guardrail (`DcaHookProxy` + `DcaSpendGrantHook`)

Deployed behind an ERC-1967 proxy (`DcaHookProxy`). Current owner: `0x1487eB5aED25466f9bb9dd59e45Aee7f7e6A3FD7` (single EOA; Safe multisig + timelock migration planned).

| Network | Chain ID | Proxy (`DcaHookProxy`) | Implementation (`DcaSpendGrantHook`) | Explorer Verification |
| --- | --- | --- | --- | --- |
| **Base** | `8453` | [`0xedF4B23B458d7bc4a15d52d554257fAf4948d21B`](https://basescan.org/address/0xedF4B23B458d7bc4a15d52d554257fAf4948d21B) | [`0x702cF0b8d4E1D03494a00d776E6cD7b629DbBd79`](https://basescan.org/address/0x702cF0b8d4E1D03494a00d776E6cD7b629DbBd79) | Proxy: **Verified** · Impl: verification in progress |
| **Arbitrum One** | `42161` | [`0xedF4B23B458d7bc4a15d52d554257fAf4948d21B`](https://arbiscan.io/address/0xedF4B23B458d7bc4a15d52d554257fAf4948d21B) | [`0x39f8379Cc45524297C1609e6Cd9fD3EA6EdD97AF`](https://arbiscan.io/address/0x39f8379Cc45524297C1609e6Cd9fD3EA6EdD97AF) | Proxy: **Verified** · Impl: bytecode matched locally |
| **BNB Chain** | `56` | [`0xedF4B23B458d7bc4a15d52d554257fAf4948d21B`](https://bscscan.com/address/0xedF4B23B458d7bc4a15d52d554257fAf4948d21B) | [`0x39f8379Cc45524297C1609e6Cd9fD3EA6EdD97AF`](https://bscscan.com/address/0x39f8379Cc45524297C1609e6Cd9fD3EA6EdD97AF) | Proxy: **Verified** · Impl: **Verified** |
| **Robinhood Chain** | `4663` | [`0xedF4B23B458d7bc4a15d52d554257fAf4948d21B`](https://robinhoodchain.blockscout.com/address/0xedF4B23B458d7bc4a15d52d554257fAf4948d21B) | [`0x39f8379Cc45524297C1609e6Cd9fD3EA6EdD97AF`](https://robinhoodchain.blockscout.com/address/0x39f8379Cc45524297C1609e6Cd9fD3EA6EdD97AF) | Blockscout: manual upload pending (bytecode matches BNB) |

> Base implementation `0x702cF0b8…` includes `MODE_CCTP_SOLANA` and `MODE_SELL`. Full deployment manifests and code hashes live in [`contracts/launchpad-v4/deployments.json`](https://github.com/setova-xyz/trust-boundary/blob/main/contracts/launchpad-v4/deployments.json) and [`contracts/zerodev-dca/deployments.json`](https://github.com/setova-xyz/trust-boundary/blob/main/contracts/zerodev-dca/deployments.json).
