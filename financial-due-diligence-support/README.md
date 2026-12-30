# Financial Due Diligence Support — technical exhibits

EX-62: [Financial Due Diligence & Acquisition Readiness Dashboard](financial-due-diligence-acquisition-readiness-dashboard-demo.html)

Open the standalone HTML locally. This simulation uses fictional Harbor Lantern Supply LLC data, no real engagement or client evidence. No network access, persistent browser storage, external file reads (except explicit JSON import), or accounting system integration.

The sample includes 12 required evidence categories and 12 period/control tie-outs. Two $500 offsetting AR differences leave $1,000 gross diagnostic differences despite an aggregate net of zero. The readiness gates remain held. The gross total is not an estimate of loss or transaction exposure. References and review status require human verification; the artifact cannot independently validate underlying records. No acquisition approval, valuation, audit, independent assurance, legal or tax determinations, or investment recommendation.

Run the separate regression tests with Node:

```
node --test financial-due-diligence-acquisition-readiness-dashboard.test.mjs
```

The blank operational master is intentionally not published. EX-63 and EX-64 remain planned.
