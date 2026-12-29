# Operational Intelligence Dashboard Demos

Portfolio projects by Lawrence Rosenthal. Each dashboard brings records, evidence, and approval status into one place so a reviewer can see what is ready, what is missing, and what needs a decision.

## Try the demos

| Project | What to try |
| --- | --- |
| [FP&A Driver-Based Annual Budget & Operating Plan](https://lillyfinancial.net/portfolio/fpa-driver-based-annual-budget/) | Model future unit economics, seasonality, scenarios and labor capacity. |
| [Controller Accounting Controls & Management Risk Register](https://lillyfinancial.net/portfolio/controller-accounting-controls-risk-register/) | Review accounting risks, evidence, remediation and independent internal retests. |
| [Controller Working Capital & Liquidity Control](https://lillyfinancial.net/portfolio/controller-working-capital-liquidity-control/) | Test 13-week cash forecast, holds, aging and liquidity sensitivities. |
| [Controller Financial Performance & Variance Analysis](https://lillyfinancial.net/portfolio/controller-financial-performance-variance-analysis/) | Explain operating income changes by volume, mix, pricing, costs and interactive sensitivities. |
| [Controller Close Governance](https://lillyfinancial.net/portfolio/controller-close-governance/) | Review mandatory close gates, reconciliation evidence, adjustment and role separation. |
| [Monthly Management Review](https://lillyfinancial.net/portfolio/monthly-management-review/) | Review provisional performance, cash scenarios, aging, scope and management actions. |
| [Project Nexus · Referral Partner Network](https://lillyfinancial.net/portfolio/project-nexus/) | [Open the dashboard](https://lillyfinancial.net/portfolio/project-nexus/demo/), filter prospects by state, and open a record. Notice how checking a public source and confirming a state license are tracked separately. |
| [Project Ohio · Rental Readiness](https://lillyfinancial.net/portfolio/project-ohio/) | Switch between sample rentals. Compare recurring costs, move-in costs, and which lease or utility checks still need evidence before approval. |

Both demos run in the browser with fictional data. [View the portfolio overview](https://lillyfinancial.net/portfolio/).

## How the dashboards work

**Nexus** uses React and TypeScript. Its public demo reads a simulated API response. The [Nexus case study (PDF)](https://lillyfinancial.net/portfolio/files/project-nexus-case-study.pdf) documents the private Cloudflare Worker deployment, invite-only access, and read-only Google Sheets integration. Proposed record changes go through a review queue before the workbook owner applies approved updates.

**Ohio** demonstrates a readiness calculation in JavaScript. The sample shows a move-in total when all required cost inputs are available. Lease terms, utility evidence, and approval each have their own status.

## QuickBooks cleanup and reconciliation diagnostic

This fictional assessment covers one operating checking account and one month for Alder Trace Components, a sample manufacturer. The original **$3,895.00** book-to-bank gap is explained by four proposed book corrections and three timing items. The workpaper projects an adjusted October balance of **$42,442.35** and a **$0.00** residual. The proposed corrections remain pending in the sample.

- [Client-facing diagnostic report (PDF)](quickbooks-cleanup/quickbooks-cleanup-diagnostic.pdf)
- [Reconciliation workpaper (Excel)](quickbooks-cleanup/quickbooks-reconciliation-workpaper.xlsx)
- [Read the Lilly Financial case study](https://lillyfinancial.net/portfolio/quickbooks-cleanup/)

## Vendor payment security and internal controls

This first-payment review follows a vendor bank-detail change at Alder Trace Components, the fictional manufacturer from the [QuickBooks case study](quickbooks-cleanup/). The workpaper checks the vendor master, independent verification, approval, role separation, and the match to the queued draft. Two of nine fictional drafts passed. Seven were held, totaling **$18,242.90**.

- [Controls report and one-page procedure (PDF)](vendor-payment-controls/vendor-payment-security-and-internal-controls.pdf)
- [Payment release workpaper (Excel)](vendor-payment-controls/vendor-payment-release-workpaper.xlsx)
- [Lilly Financial case study](https://lillyfinancial.net/portfolio/vendor-payment-controls/)

## Accounting AI evaluation and validation

Eight fictional month-end cases test accounting decisions, amounts, source references, and journal entries. The seeded response set scored 25 of 27 checks (92.6%) and was held for two critical errors. The corrected example qualified for human review. Both response sets were authored for this demonstration.

- [Runnable Python evaluator and fixtures](accounting-ai-evaluation/)
- [Portfolio case study (PDF)](accounting-ai-evaluation/accounting-ai-evaluation-and-validation.pdf)
- [Lilly Financial case study](https://lillyfinancial.net/portfolio/accounting-ai-evaluation/)

## Manufacturing inventory and cost accounting diagnostic

The fictional close covers raw materials, work in process, finished goods, and one closed production job. Physical counts came in $473 below ERP at standard cost. A separate WIP ledger gap was $480. The job cost $585.10 above standard at actual output.

- [Diagnostic report (PDF)](manufacturing-inventory-diagnostic/manufacturing-inventory-and-cost-accounting-diagnostic.pdf)
- [Inventory and job-cost workpaper (Excel)](manufacturing-inventory-diagnostic/manufacturing-inventory-and-job-cost-workpaper.xlsx)
- [Lilly Financial case study](https://lillyfinancial.net/portfolio/manufacturing-inventory-diagnostic/)

## Excel Power Query reconciliation and automation

A refreshable comparison of two fictional CSV exports with source row numbers, control totals, and exception flags. The sample yields six matched groups, five exceptions, and a $758.60 net difference. The workbook preview contains saved results. The demo kit includes both M queries and setup instructions for a live refresh in desktop Excel.

- [Power Query scripts and sample CSVs](power-query-reconciliation/)
- [Demo kit (ZIP)](power-query-reconciliation/excel-power-query-reconciliation-demo.zip)
- [Workbook preview (Excel)](power-query-reconciliation/power-query-reconciliation-preview.xlsx)
- [Lilly Financial case study](https://lillyfinancial.net/portfolio/power-query-reconciliation/)

## Design direction

The demos share a pattern for tracking evidence, surfacing gaps, and recording approvals. The proposed next step is a shared dashboard shell with project-specific data adapters, decision rules, and permissions. A manufacturing inventory variance workflow would test the design by comparing cycle counts with ERP records and routing adjustment proposals for review.


## AP invoice processing and three-way matching

Alder Trace's fictional November purchasing packet tests PO authorization, receipt evidence, unit prices, extensions, cumulative matching, and duplicate intake. Five of 14 submissions match ($7,270.00); eight unique invoices are held ($9,977.50); a repeat submission ($1,080.00) is excluded from unique invoice value. Matching is not approval or payment authorization.

- [Live Lilly three-way matching dashboard](https://lillyfinancial.net/portfolio/ap-three-way-matching/)
- [Three-way matching source](managed-ap/AP_Three_Way_Matching.html)
- [Managed AP overview](managed-ap/Managed_AP_Operations_Dashboard.html)

## AP aging and cash flow planning

The October 31 opening packet contains nine unpaid invoices totaling $20,108.80. The four-week fictional funding scenario contrasts review-ready AP with all-due stress, independent of actual payment authority. Adjust opening cash, receipts, outflows, and reserve; inspect invoice evidence and export the filtered register.

- [Live Lilly AP aging dashboard](https://lillyfinancial.net/portfolio/ap-aging-cash-flow/)
- [AP aging source](managed-ap/AP_Aging_Cash_Flow_Planning.html)

## Vendor master data and duplicate payment detection

Fictional vendor-master, invoice and staged-payment controls detect normalized and similar vendor identities, shared synthetic destination tokens, repeated invoice references, prior settlements and cumulative overpayment candidates. Eight of 14 vendor records need review; three invoice candidates require investigation; nine of 14 staged drafts totaling $12,840 need review. This is draft face value, not established duplicate loss. Two legitimate split drafts and a residual settlement demonstrate that partial payments are not automatically duplicates.

- [Live Lilly vendor master and duplicate payment dashboard](https://lillyfinancial.net/portfolio/ap-vendor-master-duplicate-payment/)
- [Vendor master source](managed-ap/AP_Vendor_Master_Duplicate_Payment_Detection.html)

## Managed Accounts Receivable — Operations & Cash Application

Synthetic Alder Trace demonstration of receipt matching, duplicate export detection, settlement reconciliation and client-review exceptions. No real customer data, transaction posting, or payment processing.

- [Live Lilly demonstration](https://lillyfinancial.net/portfolio/ar-operations-cash-application/)
- [HTML source](managed-ar/AR_Operations_Cash_Application.html)

## Managed Accounts Receivable — Aging & Cash Flow Forecast

Synthetic Alder Trace projected open receivables, due-date aging, evidence holds, and four-week gross cash receipt scenarios. No live processing, posting, or collection communications.

- [Live Lilly demonstration](https://lillyfinancial.net/portfolio/ar-aging-cash-flow-forecast/)
- [HTML source](managed-ar/AR_Aging_Cash_Flow_Forecast.html)

## Managed Accounts Receivable — Invoice Integrity & Revenue Leakage

Synthetic Alder Trace order-to-billing reconciliation. Identifies potential omitted or duplicate billing, pricing, quantity and adjustment discrepancies and unresolved evidence. Read-only, no live postings or funds.

- [Live Lilly demonstration](https://lillyfinancial.net/portfolio/ar-invoice-integrity-revenue-leakage/)
- [HTML source](managed-ar/AR_Invoice_Integrity_Revenue_Leakage.html)

## Managed Accounts Receivable — Customer Master & Credit Controls

Synthetic Alder Trace organizational trade account data, exposure reconciliation, duplicate identity review, and change approval exceptions. No personal credit information, decisions, posting, or custody.

- [Live Lilly demonstration](https://lillyfinancial.net/portfolio/ar-customer-master-credit-controls/)
- [HTML source](managed-ar/AR_Customer_Master_Credit_Controls.html)


## Outsourced Accounting Department — operations dashboard

Synthetic Alder Trace workflow consolidates historical AP, projected AR, close-readiness tasks and controls without netting distinct periods. Includes review queue and export.

- [Live dashboard](https://lillyfinancial.net/portfolio/outsourced-accounting-department-operations/)
- [HTML source](managed-business-services/Outsourced_Accounting_Department_Operations.html)

## Managed Business Services — client workspace

Synthetic December service queue with accounting, AP, AR, digital and administration tasks; approval and evidence review; published plan cap comparison and illustrative delivery-cost sensitivity. No real approvals, funds, customer data or system changes.

- [Live workspace](https://lillyfinancial.net/portfolio/managed-business-services-client-workspace/)
- [HTML source](managed-business-services/Managed_Business_Services_Client_Workspace.html)
- [Consolidated Lilly portfolio overview](https://lillyfinancial.net/portfolio/)


## 30-Day Onboarding & Controls Readiness Diagnostic

Synthetic module gate assessment, evidence and remediation register, and 30-day plan. Missing evidence and failed controls are distinct; hypothetical scenarios never grant actual authority.

- [Live diagnostic](https://lillyfinancial.net/portfolio/onboarding-controls-readiness-diagnostic/)
- [HTML source](managed-business-services/Onboarding_Controls_Readiness_Diagnostic.html)

- [Rolling Forecast & Integrated Financial Model](https://lillyfinancial.net/portfolio/fpa-rolling-forecast-integrated-financial-model/) — synthetic linked statements, immutable actuals and rolling forecast scenarios.

- [Customer & Service-Line Profitability and Capacity Planning](https://lillyfinancial.net/portfolio/fpa-customer-service-line-profitability/) — modeled order contribution, allocated overhead and constrained scheduling.

- [Capital Expenditure & Growth Decision Model](https://lillyfinancial.net/portfolio/fpa-capital-expenditure-growth-decision/) — synthetic incremental cash flow, NPV, payback and sensitivity relative to status quo.


## Transaction intent and classification review

A self-contained browser demonstration of 12 fictional transactions totaling $14,200 in gross face value. Use the source evidence packet to select a review disposition, compare it with the authored reference, and export recorded fictional decisions. Three reference holds represent $1,590 of face value, not loss. The deliberately authored suggestions are not outputs from a live AI model, and no posting, payment, tax or assurance conclusion is made.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/transaction-intent-classification-review.html)
- [Reference and scope of the existing AI validation offering](https://lillyfinancial.net/ai-accounting-validation/)


## Reconciliation evidence and unsupported adjustments review

Sales enablement / personal technical portfolio. Eight independent fictional bank-account review scenarios and 24 evidence records distinguish arithmetic agreement from evidence sufficiency, missing statement coverage, timing items, unsupported balancing journals and unresolved residuals. Seven submitted examples have zero difference; that is not proof of validity. Authored reference dispositions, supported-only bridge, retest recommendations and local CSV export. No actual AI output, client data, posting or assurance.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/reconciliation-evidence-unsupported-adjustments-review.html)
- [Reproducible Node tests](accounting-ai-evaluation/reconciliation-evidence-review.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## Financial statement integrity and cross-statement tie-out

Synthetic sales demonstration / personal technical portfolio derivative of a private operational workpaper. 57 independent mapped USD inputs, 38 selected arithmetic checks and six fictional scenarios distinguish equation agreement from trial balance mapping, income, equity, PPE, debt and cash-flow inconsistencies. Offsetting errors and missing inputs are explicitly tested. Editable fictional inputs, exception review and local JSON snapshot export; no client data, live AI, posting or independent assurance. The blank operational master is kept private.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/financial-statement-integrity-tie-out-demo.html)
- [Reproducible Node tests](accounting-ai-evaluation/financial-statement-tie-out.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## AI bookkeeping exception triage

Synthetic sales demonstration / personal technical portfolio derivative of a private monthly operational workpaper. Twelve fictional findings drawn from prior transaction-intent, reconciliation, financial-statement tie-out fixtures and additional mock bookkeeping observations. Manual source references, duplicate prevention, deterministic priority and due-date queue, evidence requests, assigned ownership, proposed correction/no-change, distinct recorded plan reviewer and retester, failed retest/reopen, documented close-readiness gate and local JSON snapshot replay. No actual AI output, client data, automatic posting, payment, authenticated approval or independent assurance. The public demo uses fabricated evidence; the blank master is kept private.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/ai-bookkeeping-exception-triage-demo.html)
- [Reproducible Node tests](accounting-ai-evaluation/bookkeeping-exception-triage.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## Insurance and payroll audit readiness evidence map

Synthetic sales enablement / technical portfolio example with a private blank operational derivative. Twelve fictional carrier-request items, independent payroll-to-ledger and verification arithmetic bridges, reviewed reconciling items, contractor service interval and recorded certificate date screening, documented carrier disposition references, owner/duty and submission responsibility questions, conservative management-review gate, and local JSON snapshot export/restore. Carrier examples inform request categories only. No client data, actual audit result, premium calculation, coverage determination, tax preparation, certification or transmission.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/insurance-payroll-audit-readiness-evidence-map-demo.html)
- [Reproducible Node tests](accounting-ai-evaluation/insurance-payroll-evidence-map.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## AI financial analysis and KPI validation

Synthetic technical portfolio / sales enablement demonstration with a private blank operational derivative. Twelve explicitly defined KPI checks across revenue growth, profitability, liquidity, budget variance, receivable and inventory days, and operating cash flow; independently entered financial sources, comparable reporting interval gates, method/denominator and period flags, numerical agreement separate from human narrative assessment, local JSON snapshot export/restore. Authored fictional claims and figures, including selected EX-30 figures; does not run an AI model, authenticate sources, offer investment guidance or give independent assurance.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/ai-financial-analysis-kpi-validation-demo.html)
- [Reproducible Node tests](accounting-ai-evaluation/financial-kpi-validation.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## Accounting automation and workflow regression testing

Executable fictional technical portfolio / sales demonstration and private test-record derivative. Sixteen independently specified cases with 23 execution steps, isolated in-memory reference candidate and five deliberately faulty classroom variants. Tests cover source and input validation, duplicate/replay and identity conflict, period/approval/version boundaries, interruptions before and after simulated commit, exact cents and receipt counts, and exception recovery. Compares fixed expected to observed status, record count, amount and receipt count per step. No live accounting writes, external code execution, payments, client data, authenticated approvals or actual distributed-system/production guarantees.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/accounting-automation-workflow-regression-testing-demo.html)
- [Reproducible Node tests](accounting-ai-evaluation/accounting-automation-regression.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## Accounting AI governance and human oversight

Fictional use-case register and human decision-authority matrix with twelve demonstration records, scoped risk tiers, evidence requirements, a separate named reviewer, version-bound and expiring approval, incident suspension, independent recovery review and fresh control assessment. Scope or evidence edits invalidate approval. Prohibits autonomous posting, money movement, certification, production changes and restricted data in this workpaper workflow. The readiness label concerns recorded supervised scope only; names and references are not authenticated, and the workpaper does not run an AI model, connect to accounting systems, enforce real permissions or authorize an engagement.

- [Standalone HTML source (download and open locally)](accounting-ai-evaluation/accounting-ai-governance-human-oversight-demo.html)
- [Reproducible Node tests](accounting-ai-evaluation/accounting-ai-governance.test.mjs)
- [Lilly validation approach](https://lillyfinancial.net/ai-accounting-validation/)


## Manufacturing inventory variance and adjustment controls

Fictional manufacturing cycle-count and adjustment-control demonstration with 14 count records, ERP quantity and carrying-value reconciliation, whole-base-unit conversion, signed cutoff movement bridge, documented FIFO shortage allocation and separately supported surplus cost, duplicate SKU/location/lot detection, materiality-triggered independent recount, period and evidence gates, independent reviewer and reapproval after edits. Two-sided indicated adjustment exposure excludes held records. Integer USD cents; illustrative FIFO only. Does not determine actual accounting policy, authenticate evidence or approvals, write to an ERP or authorize any posting.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/manufacturing-inventory-variance-adjustment-controls-demo.html)
- [Reproducible Node tests (supply demo and blank master paths for full suite)](manufacturing-accounting/manufacturing-inventory-variance.test.mjs)


## Bill of materials and standard cost roll-up

Fictional multilevel manufacturing cost-accounting demonstration with 12 item records. Exact rational quantity and cost computation preserves purchased materials, labor and overhead across subassemblies; documented input-loss scrap, UOM conversion, good-output batch, setup/run hours, overhead driver and fixed batch overhead. Checks effective item revisions, missing and circular dependencies, duplicate lines, source references and ERP baseline comparisons. Independent proposal review is bound to referenced dependency versions and invalidated on edits. Illustrative USD single-facility deterministic discrete BOM only; no actual accounting policy, authenticated approvals, ERP posting or cost release.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/bill-of-materials-standard-cost-rollup-demo.html)
- [Reproducible Node tests (optional blank master path for private-mode check)](manufacturing-accounting/bill-of-materials-standard-cost-rollup.test.mjs)


## Manufacturing production cost and variance analysis

Fictional closed-run cost and performance workpaper reusing the EX-37 stage standards. Nine production records, actual-good-output standard allowance, consumed input cost and usage, direct labor rate and efficiency, variable overhead spending and efficiency, fixed overhead spending and volume, exact standard-to-actual decomposition and separate ERP/GL control-total reconciliation. Distinguishes transferred-in subassembly cost from final-stage labor and overhead to avoid double counting. Evidence/period/revision/overhead budget gates, configurable investigation threshold, independent review and edit invalidation. Illustrative single-output USD model; no WIP, multi-product capacity analysis, actual postings or authenticated reviews.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/manufacturing-production-cost-variance-analysis-demo.html)
- [Reproducible Node tests (optional blank master path for private-mode check)](manufacturing-accounting/manufacturing-production-cost-variance.test.mjs)


## Work-in-process and job cost reconciliation

Fictional ten-job manufacturing close and WIP roll-forward, including the EX-38 completed mount example under an explicitly fictional cost policy. Opening and independent prior-close job balances, material/labor/applied-overhead costs, non-WIP inventory transfers, completed output, returns, authorized loss and adjustment movements, independent closing subledger, quantity/cutoff/duplicate checks and inactivity escalation. Gross movement reconciliation to independently entered GL control-account totals catches mismatches even when ending balances agree. Independent job and package review gates with edit invalidation. Exact integer cents, one USD WIP control account; no actual ERP posting, cost allocation engine, WIP valuation opinion or authenticated approval.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/work-in-process-job-cost-reconciliation-demo.html)
- [Reproducible Node tests (optional blank master path for private-mode check)](manufacturing-accounting/wip-job-cost-reconciliation.test.mjs)


## Manufacturing overhead allocation and absorption

Fictional three-department, two-shared-service-pool, six-job-line management costing demonstration. Direct redistribution by separately evidenced budget/actual service driver shares, independent source cost mapping, planned activity variable rate and normal-capacity fixed rate, exact rational allocation and rates, half-up cent application per job, independent driver and recorded cost tie-outs, actual-to-applied spending/volume/rounding bridge, capacity and idle evidence review and aggregate GL controls. Two offsetting job application errors hold the facility despite aggregate GL agreement. Distinct from EX-38/39 data; connects conceptually to standard/job costing without claiming actual policy, inventory valuation, postings or authenticated approval.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/manufacturing-overhead-allocation-absorption-demo.html)
- [Reproducible Node tests (optional blank master path for private-mode check)](manufacturing-accounting/manufacturing-overhead-allocation-absorption.test.mjs)

## Inventory valuation and working capital optimization

Fictional, offline inventory carrying-value and operational planning workpaper for owned usable raw materials and finished goods. Separate independent accounting and operational evidence gates, class-level GL tie-outs, inventory days proxy, ageing, steady-demand reorder/MOQ scenarios and bounded indicative cash recovery. Reported balances, modeled valuation reductions and potential proceeds are distinct. No accounting entry, purchasing or disposal authority; no client data or actual outcomes.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/inventory-valuation-working-capital-optimization-demo.html)
- [Reproducible Node regression tests](manufacturing-accounting/inventory-valuation-working-capital.test.mjs)

## Manufacturing close and ERP-to-GL reconciliation

Fictional, offline manufacturing close capstone: independently entered ERP movement and GL posting pairs, six mapped account controls (opening, gross debits and credits, ending), eight documented close prerequisites, movement-specific and package review gates. Equal-and-opposite posting errors remain held despite balanced independent gross/ending account totals. This bounded two-leg, single-scope example does not connect to an ERP, post journals, close a live period, or provide an audit opinion. All evidence and outcomes are synthetic.

- [Standalone HTML source (download and open locally)](manufacturing-accounting/manufacturing-close-erp-to-gl-reconciliation-demo.html)
- [Reproducible Node regression and DOM-binding smoke tests](manufacturing-accounting/manufacturing-close-erp-to-gl-reconciliation.test.mjs)

## Insurance premium audit preparation dashboard (EX-43)

Fictional, offline multi-policy audit coordination dashboard. Three mock audit cases, thirteen carrier request lines, original and carrier-approved extension deadlines, unknown/overdue/due-within-seven-calendar-days tracking, evidence ownership and documented non-applicability, independent evidence reviews and a separate management handoff gate. Unsupported extension does not replace original due date; changes invalidate recorded reviews. Includes same-mode JSON snapshots and a management summary. This is preparation coordination, not a carrier audit, certification, premium or coverage determination, or submission. Use EX-32 for the separate payroll and contractor evidence reconciliation workpaper.

- [Standalone fictional HTML source (download and open locally)](insurance-premium-audit-readiness/insurance-premium-audit-preparation-dashboard-demo.html)
- [Reproducible Node regression and DOM-binding smoke tests](insurance-premium-audit-readiness/insurance-premium-audit-preparation.test.mjs)

## Workers' compensation payroll and exposure reconciliation (EX-44)

Fictional offline single-policy workpaper: eight payroll segments, independent gross payroll and wage GL controls, signed documented GL bridge, carrier-specific proposed exposure adjustments and separate reviewed subtotals by jurisdiction and recorded class. Gross $140,000 and GL $140,800 reconcile; five reviewed segments yield $110,550 partial exposure, one pending and two held. Unsupported officer exclusion and missing classification hold the package despite zero residuals. Exact integer cents, independent recorded reviews, edit invalidation, JSON restore and management summary. No actual classification, coverage, premium determination, submission or assurance. Complements EX-43 and EX-32.

- [Standalone fictional HTML source](insurance-premium-audit-readiness/workers-compensation-payroll-exposure-reconciliation-demo.html)
- [Reproducible Node regression tests](insurance-premium-audit-readiness/workers-compensation-payroll-exposure.test.mjs)

## Subcontractor compliance and insurance evidence review (EX-45)

Fictional offline carrier-evidence preparation workpaper. Seven payment allocations reconcile $85,000 gross to an independent cash control and $87,000 expense GL via a documented $2,000 bridge. Six mock evidence records include adjacent renewal intervals, a date gap, a separately documented fictional carrier response and unresolved worker relationship facts. Four reviewed allocations ($38,500), one pending ($10,000), two held ($36,500); a zero residual does not clear evidence exceptions. Exact cents, separate evidence and management review gates, edit invalidation and same-mode JSON snapshots. Recorded dates compare evidence intervals, not coverage; gross payments are not a premium basis. No legal or insurance determination, exclusion calculation, certification, posting or submission. All data and responses are fictional.

- [Standalone fictional HTML source](insurance-premium-audit-readiness/subcontractor-compliance-insurance-evidence-review-demo.html)
- [Reproducible Node regression and DOM smoke tests (optional second argument private master for blank-mode smoke)](insurance-premium-audit-readiness/subcontractor-compliance-insurance-evidence.test.mjs)

## Premium reconciliation and discrepancy analysis (EX-46)

Fictional offline single-policy and audit-invoice reconciliation. Five signed audited components total $22,500, equal to documented reference total; two offsetting $100 differences remain held, with $200 absolute discrepancy. Independent audit statement, net audit invoice, carrier open balance and scoped payable GL controls all reconcile; prior billed $20,000, separate invoice adjustment $50, audit invoice $2,550, cash $1,000, post-invoice credit $50, carrier open $1,500 and documented GL bridge $100. Distinct evidence/management gates, signed amount controls, local review invalidation and same-mode JSON. No premium rate calculation, classification, coverage or correctness determination, dispute, payment, posting or certification.

- [Standalone fictional HTML source](insurance-premium-audit-readiness/premium-reconciliation-discrepancy-analysis-demo.html)
- [Reproducible Node regression and DOM smoke tests](insurance-premium-audit-readiness/premium-reconciliation-discrepancy-analysis.test.mjs)

## Payroll-to-general-ledger reconciliation (EX-47)

Fictional offline ordinary cash-pay payroll accrual and separate net-pay settlement workpaper. Seven account allocations, $52,000 gross earnings, $40,000 net pay, $56,000 each GL debit and credit activity, 20 financial controls tying, yet two offsetting $100 posting discrepancies remain held ($200 absolute discrepancy). $39,500 separately evidenced net-pay settlement with $500 documented outstanding at cutoff; no other liability remittances included. Exact cents, signed reversals, independent report and posting controls, distinct source and local management review gates, edit invalidation, same-mode JSON snapshots. No payroll execution, classification, filing, posting, fund movement or assurance. Historical liabilities and migration are separate exhibits.

- [Standalone fictional HTML source](payroll-accounting-reconciliation/payroll-to-general-ledger-reconciliation-demo.html)
- [Reproducible Node regression and DOM smoke tests](payroll-accounting-reconciliation/payroll-to-general-ledger-reconciliation.test.mjs)

## Payroll liability and historical discrepancy review (EX-48)

Fictional offline one-entity liability roll-forward for 1–24 closed calendar months and a declared account/segment population. Six account-months over two months, 48 comparisons (four nonzero residuals), final GL and independent bridged balances each $4,900 but two offsetting $200 errors ($400 absolute closing difference); a separately unsupported $100 adjustment holds an otherwise mathematically tied account-month. GL and independent source continuity, remittance versus posting evidence, independent external balance with documented signed cutoff bridge, signed reversals, zero versus unknown, duplicate/missing period detection and dataset-wide review invalidation. Two reviewed, one pending, three held. Local management handoff gate, same-mode JSON, no statutory calculation, filing, delinquency determination, posting, payment or assurance.

- [Standalone fictional HTML source](payroll-accounting-reconciliation/payroll-liability-historical-discrepancy-review-demo.html)
- [Reproducible Node regression and DOM smoke tests](payroll-accounting-reconciliation/payroll-liability-historical-discrepancy-review.test.mjs)

## Payroll system migration and opening balance validation (EX-49)

Fictional offline mid-calendar-year cash-pay migration workpaper. Eight non-overlapping allocations across six distinct measures, 20 independent controls all tying, yet two offsetting $250 gross earnings discrepancies and two offsetting $200 opening-liability discrepancies remain held. Legacy and target YTD gross each $200,000; opening liability balances each $8,000; absolute differences $500 and $400 respectively, not additive. Separate legacy cutoff, target opening, source population, controlled comparison and historical retention/contingency evidence, unique mapping keys, signed amounts, review invalidation, distinct management review and same-mode JSON snapshots. Aggregate reconciliation only, not employee-level or statutory validation, actual migration, payroll processing, go-live approval, filing, posting or payment.

- [Standalone fictional HTML source](payroll-accounting-reconciliation/payroll-system-migration-opening-balance-validation-demo.html)
- [Reproducible Node regression and DOM smoke tests](payroll-accounting-reconciliation/payroll-system-migration-opening-balance-validation.test.mjs)

## Financial records integrity and remediation diagnostic (EX-50)

Fictional offline intake diagnostic: eight declared controls, two recorded-versus-independent discrepancies ($1,200 and -$200, not pooled), two evidence gaps, one untested check, two agreements and one documented N/A. Four reviewed observations, two urgent actions; planning handoff blocked by unfinished testing/review. Exact cents, comparable-basis references, unknown distinct from zero, unique scope IDs, action owner/target date and independent reviews. Reviewed discrepancies/gaps remain open for remediation planning; a distinct management planning handoff is not correction, an assurance opinion, forensic conclusion, posting, payment or authorization. Same-mode JSON restore clears reviews.

- [Standalone fictional HTML source](financial-remediation-recovery/financial-records-integrity-remediation-diagnostic-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-remediation-recovery/financial-records-integrity-remediation-diagnostic.test.mjs)

## Historical ledger reconstruction and opening balance recovery (EX-51)

Fictional offline historical recovery workpaper: six declared ledger accounts across two consecutive calendar months, 12 account-months. Independently supported opening anchors, evidence-derived debit and credit activity, prior-period recovered closing continuity, independent closing controls and separate historical roll-forward/continuity comparisons. Recovery debit and credit totals each $10,500 and $8,000 for October and November; all reconstructed opening, closing and activity net controls tie. Historical October opening balances offset ($200 cash and -$200 equity differences); November cash closing differs by $400 and historical receivables activity/close missing. Four legacy discrepancy observations, one unknown (may overlap), zero recovery closing residuals, six reviews recorded; recovery packet handoff blocked pending remaining reviews. Exact cents, declared full trial-balance population, nonnegative activity magnitudes, signed balances, distinct evidence references, documented historical gaps, no automatic balancing plug, explicit independent and management review gates, same-mode JSON restore clears reviews. Account-level workpaper, not a transaction reconstruction engine, audit, forensic conclusion, journal posting, payment or funds authorization.

- [Standalone fictional HTML source](financial-remediation-recovery/historical-ledger-reconstruction-opening-balance-recovery-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-remediation-recovery/historical-ledger-reconstruction-opening-balance-recovery.test.mjs)

## Financial remediation project management dashboard (EX-52)

Fictional offline eight-item remediation project covering scope, evidence recovery, ledger reconstruction, validation and management handoff. Two reviewed complete, one reviewed noncritical deferral, three held/blocked, one overdue and one critical outstanding. Unique declared scope, prioritized queue, workstream progress, owner and target dates, dependency cycle and prerequisite checks, source/evidence references, independent chronological reviews, no critical deferral and no deferral satisfying a prerequisite. Separate management planning handoff, review invalidation on dataset edits and same-mode restore. Counts overlap and do not represent financial risk or recovery percentage. Not assurance, forensic findings, live posting, payment or recovery certification.

- [Standalone fictional HTML source](financial-remediation-recovery/financial-remediation-project-management-dashboard-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-remediation-recovery/financial-remediation-project-management-dashboard.test.mjs)

## Financial transaction reconstruction and evidence correlation (EX-53)

Fictional offline USD cash reconstruction for one bank account and defined period. Independent declared bank movement and ledger cash-segment populations, signed exact-cent movement controls, statement roll-forward, independent gross inflow/outflow controls, one-to-many bank-to-ledger trace, separately evidenced cash amounts, unique support allocation segments, date/cutoff rationale, and documented authorized accounting-intent confirmation. All seven aggregate controls agree in the synthetic case, but offsetting -$50 and +$50 movement residuals, unconfirmed deposit purpose and unmapped bank/ledger records remain. Six movements, seven ledger segments, two independently reviewed, four held, one unmapped ledger segment; management handoff blocked. Explicit human evidence review and separate management handoff, review invalidation on edits and same-mode restore. No forensic or fraud conclusion, assurance, certification, posting or payment. Human verification of source authenticity, population completeness, allocations and accounting intent is essential.

- [Standalone fictional HTML source](financial-integrity-transaction-reconstruction/financial-transaction-reconstruction-evidence-correlation-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-integrity-transaction-reconstruction/financial-transaction-reconstruction-evidence-correlation.test.mjs)

## Financial anomaly and irregularity analysis (EX-54)

Fictional offline accounting screening workpaper for one declared USD cash transaction population. Independent gross cash controls, exact signed cents, configurable individual amount and same-day same-party/direction subthreshold group limits, direction-specific prior-period historical medians with minimum comparison counts and distinct source references, repeated document/party/amount candidates, missing support/authorization/purpose, and missing/invalid comparisons. Ten movements, both gross controls agree, 14 overlapping rule observations across nine affected movements; gross affected volume $9,050, not a loss or finding. Three independent dispositions recorded (one no-signal, one explained with evidence and one open remediation action), seven pending; management handoff blocked. A separate management packet may carry documented unresolved actions/referrals after complete independent review, but never clears them. Dataset edits and same-mode JSON restore clear reviews. Configured signals are prompts for factual human review, not proof of fraud, intent, accuracy, statistical significance or assurance.

- [Standalone fictional HTML source](financial-integrity-transaction-reconstruction/financial-anomaly-irregularity-analysis-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-integrity-transaction-reconstruction/financial-anomaly-irregularity-analysis.test.mjs)

## Financial event timeline and documentary evidence register (EX-55)

Fictional offline case chronology and reference register. Explicit day/range/unknown date precision, separate event claims, document creation dates, receipt dates and asserted event dates; ordered display only, unresolved overlapping intervals and undated records preserved. Independently declared event, document and correlation-link populations, documentary version/provenance and availability, optional manually supplied unverified SHA-256, many-to-many relationship with unique event/document pairs, factual locators and source-origin groups. Distinguishes date-consistent support, context, limited precision, conflicting claims and unreceived or invalid sources; corroboration candidates require at least two human-assigned origin groups and no conflicts/gaps, not proof of independence or authenticity. Seven events, eight documents, twelve links, six dated and one undated, three corroboration candidates, one contradictory delivery claim, one requested bank record; two independent reviews (one correlated, one open action), five pending. Management packet blocked. Reviewed open actions/referrals stay open even after eventual handoff. Dataset edits and same-mode JSON restores clear reviews. No document ingestion, forensic chain of custody, causation, fraud conclusion, certification, assurance, posting or payment.

- [Standalone fictional HTML source](financial-integrity-transaction-reconstruction/financial-event-timeline-documentary-evidence-register-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-integrity-transaction-reconstruction/financial-event-timeline-documentary-evidence-register.test.mjs)

## Financial integrity findings and professional referral report (EX-56)

Fictional offline internal report completing the EX-53–56 Financial Integrity and Transaction Reconstruction family. Independently declared findings and unique upstream observation inventory; each observation maps to one finding, with source workpaper instance/version/locator, as-of date, documentary status, limitations and separate upstream review status. Neutral factual findings, human-assigned response urgency and rationale, item-specific USD amounts with explicit known/unknown/not-applicable status and basis; no aggregation of overlapping amounts or loss estimate. Independent finding disposition requires review reference, date and rationale; documented-observation disposition only when all linked upstream observations are documented and reviewed. Open remediation/referral with owner and follow-up date; proposed referrals require a professional role, narrow question, permitted scope and optional actual authorization reference. Management internal acknowledgement is separate, requires complete valid inventories and all findings reviewed, does not clear open actions or authorize transmission. Five findings, eight observations, three reviewed, two open reviewed actions/referrals, one proposed referral, two pending; management acknowledgement blocked. Synthetic upstream examples are thematically grouped, not demonstrated transaction identity. No fraud/forensic determination, assurance, certification, expert testimony, source ingestion, posting, payment, custody or external referral transmission.

- [Standalone fictional HTML source](financial-integrity-transaction-reconstruction/financial-integrity-findings-professional-referral-report-demo.html)
- [Reproducible Node regression and simulated DOM tests](financial-integrity-transaction-reconstruction/financial-integrity-findings-professional-referral-report.test.mjs)

## New business financial and operational readiness dashboard (EX-57)

Fictional offline accounting launch-readiness workpaper. Declared task inventory, eight workstreams, adaptable twelve-task starter checklist, scoped required/follow-up classifications, owners, due dates, evidence references and prerequisites. Missing, duplicate and circular dependency checks; independent task disposition separate from prepared status, including reviewed scope exclusions and open actions/referrals. Exact-cent aggregate cash-planning snapshot with explicit unknown/zero, assumptions, defined horizon, management-selected buffer and linked required independent cash-plan review task. Management acknowledgement requires valid scope, complete independent dispositions, all required tasks ready and no in-scope cash shortfall; non-required reviewed open actions remain open. Fictional case: 12 tasks, 8 reviewed, 6 ready or scope-excluded, 5 required held, 2 overdue, 1 proposed referral. Projected ending cash $3,500 versus illustrative $5,000 buffer, $1,500 shortfall. No legal or tax determination, actual funding assurance, authority to operate, filing, posting, payment, fund custody or referral transmission. Model and simulated DOM tests; native browser layout/export/print not verified locally (Chromium binary unavailable).

- [Standalone fictional HTML source](business-formation-ownership-transition/new-business-financial-operational-readiness-dashboard-demo.html)
- [Reproducible Node regression and simulated DOM tests](business-formation-ownership-transition/new-business-financial-operational-readiness-dashboard.test.mjs)

## Ownership transition and capital account reconciliation (EX-58)

Fictional offline management-use book-equity reconciliation, completing the EX-57–58 Business Formation and Ownership Transition Accounting family. One defined ownership class/rights basis, declared owner and movement populations, independent opening and closing GL controls, separate documented ownership shares and exact-cent account roll-forwards. Contributions, distributions, signed documented allocations/adjustments and single balanced book-equity transfers; no inferred allocation from share percentages or purchase consideration. Distinct source/authorization locators, effective dates, independent movement and owner reviews, gross absolute owner-level residuals and management acknowledgement gate. Fictional three owners, five reviewed movements, one independently reviewed owner; $50,000 opening equity and $59,000 expected and recorded closing equity, with +$200/−$200 owner residuals ($400 gross, not loss) holding handoff despite aggregate tie. No legal ownership, valuation, tax basis, allocation-method, assurance, filing, posting, payment or funds custody determination. Model and simulated DOM regression tests; native rendering and file interactions not independently verified.

- [Standalone fictional HTML source](business-formation-ownership-transition/ownership-transition-capital-account-reconciliation-demo.html)
- [Reproducible Node regression and simulated DOM tests](business-formation-ownership-transition/ownership-transition-capital-account-reconciliation.test.mjs)

## Business dissolution and jurisdictional requirements (EX-59)

Fictional offline accounting-coordination dashboard, first in the Business Dissolution & Financial Wind-Down family. Fourteen NJ and US federal starter research checkpoints with explicit entity/jurisdiction inventory, case-specific applicability and authority references, source-check dates, documentary evidence, independent reviews, prerequisite graph, overdue follow-ups, referral holds and a documentary-only handoff gate. Additional jurisdiction checkpoints supported; no filing requirements or deadlines inferred. Fictional Maple Bench LLC: eight of fourteen documentary checkpoints cleared (including one reviewed exclusion), six held, three overdue follow-ups, one open professional referral; handoff held. Official NJ and IRS research links reviewed 29 December 2026. No legal closure, tax advice, compliance certification, creditor priority, insolvency decision, filing, payments or funds custody. Model/simulated DOM checks; native browser layout, printing and file interactions not independently verified.

- [Standalone fictional HTML source](business-dissolution-wind-down/business-dissolution-jurisdictional-requirements-dashboard-demo.html)
- [Reproducible Node regression and simulated DOM tests](business-dissolution-wind-down/business-dissolution-jurisdictional-requirements-dashboard.test.mjs)

## Financial wind-down and liability settlement reconciliation (EX-60)

Fictional offline bookkeeping workpaper, second in Business Dissolution & Financial Wind-Down. Scoped credit-positive liability register and one reconciled USD cash account; independent opening/closing liability GL, cash GL and bank controls, declared populations, exact-cent accruals, cash payments, documented noncash reductions and signed adjustments. One-to-one independent bank payment matching, non-liability cash activity, unique evidence locators, separate review layers and two handoff gates: scoped reconciliation and documentary zero-balance candidate. Synthetic four liabilities, six book movements, six bank lines; $27,000 opening liabilities, $500 newly recognized, $20,000 matched payments, $2,000 documented noncash reduction, $5,500 expected and recorded closing. Individual +$100/−$100 residuals ($200 gross, not loss) hold reconciliation despite aggregate tie. Bank opening $30,000, net activity −$15,000 and closing $15,000 tie; two open or unconfirmed liability outcomes plus separate unresolved claims screening hold the close candidate. No legal settlement, tax, creditor priority, solvency determination, posting, payment, distribution or fund custody. Model and simulated DOM tests; native rendering, print and file interactions not independently verified.

- [Standalone fictional HTML source](business-dissolution-wind-down/financial-wind-down-liability-settlement-reconciliation-demo.html)
- [Reproducible Node regression and simulated DOM tests](business-dissolution-wind-down/financial-wind-down-liability-settlement-reconciliation.test.mjs)

## Final accounting close and records retention package (EX-61)

Fictional offline management-use close package, completing Business Dissolution & Financial Wind-Down. Independently declared post-closing trial balance and final schedule, separate debit/credit totals, account-level exact-cent differences, eight fixed close checkpoints, ten starter record categories and additional scoped record sets; positive inventory/archived counts, externally supplied archive manifest/readback and custody/access evidence, case-specific retention instructions, review dates and preservation holds. No actual files are read, hashed, copied, verified or deleted. Fictional Juniper Studio LLC (separate example from EX-59/60): $17,000 debits and credits on both schedules, offsetting $100 account residuals ($200 gross), six of eight close checkpoints and seven of ten record checkpoints reviewed (one exclusion), one documented preserved active hold, both gates held. Separate management acknowledgement requires both gates and independent reviewer. No legal closure, tax preparation, assurance, destruction authorization, settlement, payment or custody. Model and simulated DOM tests; native rendering/printing/file interactions not independently verified.

- [Standalone fictional HTML source](business-dissolution-wind-down/final-accounting-close-records-retention-package-demo.html)
- [Reproducible Node regression and simulated DOM tests](business-dissolution-wind-down/final-accounting-close-records-retention-package.test.mjs)
