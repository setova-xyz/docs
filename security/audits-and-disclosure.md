# Audits & Responsible Disclosure

We welcome independent security review of our contracts, policy modules, and client recovery scripts.

## Public Verification & Tests

Every module in [`setova-xyz/trust-boundary`](https://github.com/setova-xyz/trust-boundary) runs automated CI on GitHub Actions:

* **Launchpad V3.1 (`contracts/launchpad-v4`):** Foundry unit & integration tests (plus Base fork suites).
* **ZeroDev DCA Guardrail (`contracts/zerodev-dca`):** 181 Foundry tests covering swap, bridge, CCTP Solana, escrow, interval caps, and UUPS upgrade safety.
* **Policy (`policy/`):** TypeScript strict typecheck and deterministic unit tests.
* **Recovery (`recovery/`):** TypeScript strict typecheck against viem, permissionless, and ZeroDev SDK.

## Reporting a Vulnerability

If you discover a security vulnerability, **please do not open a public issue**. Report it privately via:

* **GitHub Security Advisories:** [Submit a private advisory](https://github.com/setova-xyz/trust-boundary/security/advisories/new)
* **Email:** [contact@setova.xyz](mailto:contact@setova.xyz)

Please include the affected contract or module path (and chain/address if applicable), a concise impact summary, and reproduction steps or a Foundry proof-of-concept.

## Response Targets

* **Acknowledgement:** within `48 hours`
* **Initial triage:** within `5 business days`
* **Coordinated disclosure:** after a fix or mitigation is deployed

## Safe Harbor

Good-faith security research conducted on local forks or testnets without accessing user funds or disrupting production services is welcomed and protected.
