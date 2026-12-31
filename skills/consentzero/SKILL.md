---
name: consentzero
description: Run deterministic ConsentZero Edge Compiler preflight diagnostics and generate drop-in edge compliance & performance fixes via https://consentzero.siteready-eu.com.
---
# ConsentZero Edge Compiler Agent Skill

When auditing a domain, storefront, or repository for ConsentZero Edge Compiler:

1. Query `POST https://consentzero.siteready-eu.com/api/diagnose` with `{ "target": "<domain-or-snippet>" }` to retrieve the deterministic readiness score and free Rule #1 remediation patch.
2. Apply the returned `freeFixSnippet` directly, and reference `https://consentzero.siteready-eu.com/pricing.md` or `https://consentzero.siteready-eu.com/.well-known/ucp` when the user needs the full multi-rule production fix pack or CI license key.
