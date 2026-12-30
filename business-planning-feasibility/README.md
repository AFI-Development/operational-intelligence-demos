# Business Planning & Feasibility Analysis

Illustrative financial planning workpapers by Lilly Financial Management Services. These samples use fictional data, run offline, and do not represent prior client engagements or outcomes.

## EX-65 — Business Startup & Expansion Feasibility Model

- [Standalone fictional demonstration](business-startup-expansion-feasibility-model-demo.html)
- [Node.js automated regression tests](business-startup-expansion-feasibility-model.test.mjs)

Download the HTML and open locally. No dependencies, network requests or browser storage. Do not use the public demonstration with real client data. The private blank master is kept outside the public repository.

12-month single-project USD incremental forecast; common launch uses and funding, monthly volume/capacity, unit contribution, three scenario sensitivities, one-month cash collection/payment carryovers, explicit debt principal and interest, reserve shortfall, operating break-even and assumption documentation review. Cash/operating results are separate. Closing A/R, A/P and debt remain outstanding; no tax, depreciation, later capital purchases, preexisting balances or distributions. Scenario labels do not imply probabilities. Independent review is deliberately incomplete in the fictional case.

Run `node --test business-startup-expansion-feasibility-model.test.mjs`. Public test runs include 36 automated checks; the one private-master parity check is skipped without the private file (37/37 passed locally with both derivatives). Native standalone browser layout, disk import/export and print not independently verified.

Management-use only; no valuation, audit, assurance, investment/financing recommendation, funding approval, legal or tax determination, or custody of funds.

## EX-66 — Commercial Viability & Business Planning Dashboard

- [Standalone fictional demonstration](commercial-viability-business-planning-dashboard-demo.html)
- [Node.js automated regression tests](commercial-viability-business-planning-dashboard.test.mjs)

Companion to EX-65: manually summarize scenario financial results and independently reconcile each reported reserve gap; track seven commercial evidence workstreams, milestones, KPI thresholds and management's own decision record. Unknown input is distinct from zero. Documentation handoff and unresolved concerns remain separate. No composite viability score or automated recommendation. Fictional Cedar Finch case reconciles all three scenario summaries, with four workstreams requiring follow-up, one missed indicator, one unknown and incomplete independent review.

Run `node --test commercial-viability-business-planning-dashboard.test.mjs`. Local 40/40 tests passed, including simulated DOM, private startup/source parity and a companion EX-65 cross-artifact scenario match. Private parity skips in public checkout. Native standalone browser layout, file import/export and printing not independently verified.

Both exhibits are fictional demonstrations only. Private blank operational masters are not in this repository. No audit or assurance, valuation, funding approval, investment recommendation, legal/tax determination or custody of funds.

The consolidated commercial offering is [Business Planning & Feasibility Analysis](https://lillyfinancial.net/business-planning-feasibility/) (publication coordinated with the completed family).
