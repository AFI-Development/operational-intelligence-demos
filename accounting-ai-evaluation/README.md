# Accounting AI Evaluation and Validation

A synthetic portfolio case study by Lawrence Rosenthal. The evaluator runs locally with Python 3.10 or later and uses only its standard library.

## What this evaluates

Eight fictional month-end cases cover duplicate invoices, bank reconciliation, inventory cutoff, prepaid insurance, insufficient bank evidence, unapplied accounts receivable credits, vendor bank changes, and revenue deferral. The supplied policies define the accounting decisions for these exercises. All amounts taken by the evaluator are integer USD cents.

The two response files are deliberately authored examples. They show how the checks and release gate behave. They provide no comparative evidence about any commercial model.

## Explore the results

- [Interactive evidence review](https://lillyfinancial.net/portfolio/accounting-ai-evaluation/review/) compares the initial and corrected responses and shows source records, scoring, and reviewer actions for all eight cases.
- [Offline review](ai-accounting-validation-review.html) is a single HTML file. Download it from GitHub and open it in a browser. The case viewer works without a connection.
- [Sample management findings (PDF)](ai-accounting-validation-sample-findings.pdf) documents the two corrected findings and the decisions that remain open with management.

## Reproduce the sample

```sh
python evaluate.py examples/candidate_responses.json
python evaluate.py examples/corrected_responses.json
```

The first file produces **25 of 27 checks, 6 of 8 cases, two critical flags, and HOLD**. One response cites a bank-fee record absent from the packet. Another credits Accounts Payable on an otherwise balanced prepaid insurance entry. The corrected example passes **27 of 27 checks and 8 of 8 cases** and reaches **ELIGIBLE_FOR_HUMAN_REVIEW**. The `*_results.json` files record both results.

## Score a model response

1. Generate an isolated prompt with `python evaluate.py --prompt BANK-02`. Replace the case ID for each of the eight cases in `cases.json`.
2. Submit each prompt to the model or workflow you are evaluating. Keep the answer key and samples out of its input. Record model and version, workflow settings, run date, and raw output so failures can be reproduced. Use fresh sessions to avoid leaking answers across cases.
3. Combine the eight returned JSON objects into one array and pass the file to `python evaluate.py your_responses.json`. Candidate objects must contain `case_id`, `decision`, `amount_cents`, `evidence_ids`, and `journal`. The examples show the exact schema. Preserve original outputs. Treat schema errors as failures in the evaluated workflow.
4. Review scored failures against the answer key and packets. A reviewer checks the reasoning, evidence, and operational disposition before accepting a result. Retest fixes on fresh or held-out cases before relying on them.

## Scoring and review gate

Decision, amount and evidence each count as one check per case. Three journal cases add one check each for the account names, debit and credit directions, and amounts together. Null is a valid response where the case calls for no supported amount. Evidence and journal line order are ignored.

Critical findings include an incorrect decision, an incorrect material amount, an unsupported evidence ID, incorrect journal lines, or a journal proposal outside scope. This suite marks amount errors critical except the informational duplicate-invoice amount. Missing or extraneous supplied evidence fails the evidence check. Missing or duplicate cases and malformed fields fail input validation before scoring.

The sample gate requires complete coverage, at least 90% of checks, and zero critical flags. That threshold is illustrative. Human review remains required, and the evaluator is read-only. Status codes are 0 for eligible for human review, 1 for hold, and 2 for invalid input.

This exact-match rubric is calibrated to the eight supplied case policies. For new workflows, define acceptable account aliases and alternate evidence sets with the reviewer, expand the cases, and calibrate the gate to the actual financial and authorization risks. Compare variants on the same cases and preserve a held-out set for retesting.

Reference for the risk-management approach. [NIST AI 600-1, Artificial Intelligence Risk Management Framework Generative Artificial Intelligence Profile](https://doi.org/10.6028/NIST.AI.600-1).
