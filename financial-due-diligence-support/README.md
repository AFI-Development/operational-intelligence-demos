# Financial Due Diligence Support — technical exhibits

EX-62: [Financial Due Diligence & Acquisition Readiness Dashboard](financial-due-diligence-acquisition-readiness-dashboard-demo.html)

Open the standalone HTML locally. This simulation uses fictional Harbor Lantern Supply LLC data, no real engagement or client evidence. No network access, persistent browser storage, external file reads (except explicit JSON import), or accounting system integration.

The sample includes 12 required evidence categories and 12 period/control tie-outs. Two $500 offsetting AR differences leave $1,000 gross diagnostic differences despite an aggregate net of zero. The readiness gates remain held. The gross total is not an estimate of loss or transaction exposure. References and review status require human verification; the artifact cannot independently validate underlying records. No acquisition approval, valuation, audit, independent assurance, legal or tax determinations, or investment recommendation.

Run the separate regression tests with Node:

```
node --test financial-due-diligence-acquisition-readiness-dashboard.test.mjs
```

The blank operational masters are intentionally not published. EX-64 remains planned.

## EX-63 — [Earnings, Working Capital & Financial Exposure Analysis](earnings-working-capital-financial-exposure-analysis-demo.html)

Companion synthetic review of Harbor Lantern Supply LLC; FY25 and FY26 YTD are not comparable durations and are not annualized. The calculated P2 EBITDA is $88,000 and the provisional reviewed-adjustment bridge is $92,000. Two open adjustment proposals keep earnings review held. Current-asset and liability control discrepancies each equal $500 in the same direction, offsetting in net working capital but yielding $1,000 gross diagnostic discrepancies. P2 provisional operating working capital is $17,000; the two balance controls are not cleared. Three exposure items remain unresolved or unquantified. No aggregate exposure is calculated because items may overlap. All dollar amounts are fictional. Neither workpaper authenticates source records, certifies quality of earnings, values a company, determines legal or tax obligations, or approves an acquisition.

Run regression tests:

```
node --test earnings-working-capital-financial-exposure-analysis.test.mjs
```
