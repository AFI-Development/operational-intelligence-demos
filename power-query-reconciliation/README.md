# Excel Power Query Reconciliation and Automation

Portfolio sample by Lawrence Rosenthal using fictional data.

## Case study

A finance team compares its ledger payment activity with a processor's gross transaction export each close. Both sources cover the same period, currency and amount basis. This workbook design turns the repeating CSV comparison into an Excel refresh and gives the reviewer source row numbers for each exception.

Power Query trims spaces and standardizes the case of payment references while preserving punctuation and leading zeros. It groups each source before joining, so repeated references appear for review and their amounts count once per source row. A full outer join retains references found on either side. Each blank reference receives its own review key. Exact one-to-one reference and amount agreement earns a match.

| Baseline measure | Result |
| --- | ---: |
| Ledger rows | 10 |
| Processor rows | 10 |
| Ledger amount | $3,296.25 |
| Processor amount | $2,537.65 |
| Matched groups | 6 |
| Exception groups | 5 |
| Ledger less processor | $758.60 |
| Sum of absolute differences | $986.80 |

| Exception | Example | Review action |
| --- | --- | --- |
| Amount mismatch | R-1003 differs by $5.00 | Confirm how the source amounts were recorded. |
| Duplicate reference | R-1005 appears twice in the ledger | Check both ledger rows against original evidence. |
| Ledger only | R-1004 has $725.20 in the ledger | Inspect the processor export and period cutoff. |
| Missing reference | Processor data row 10 has $18.35 | Retrieve the original payment reference. |
| Processor only | R-1010 has $95.75 at the processor | Check whether the transaction was posted to the ledger. |

The amount difference is signed as ledger less processor. The absolute differences show how much offsetting entries can hide in a net total. Zero differences still require review when a reference is missing or repeated. Source row numbers start at 1 immediately below each CSV header.

## Run the demo in Excel for Windows

1. Extract the ZIP. Open the included workbook to see the expected results. Its two “Sample” tabs are a saved preview.
2. In Excel, select **Data → Get Data → From Other Sources → Blank Query**. Open **Advanced Editor** and paste the complete contents of `Reconciliation.m`. Change `SourceFolder` to the full path of the extracted `sample-data` directory. Keep the final backslash and use single backslashes throughout the path.
3. Name the query exactly `Reconciliation`. Load it to a new worksheet as a table. If Excel requests a privacy level for the local source, choose the level appropriate for the files and your organization's policy.
4. Create another blank query named `ControlTotals` and paste `ControlTotals.m`. Load it to a new worksheet as a table. Compare the totals to the sample above.
5. For a repeat run, replace the two CSVs at the same paths and select **Data → Refresh All**. Wait for both queries to finish in **Queries & Connections** and check for refresh errors before using the tables. A failed refresh can leave the previous output visible.
6. Compare the refreshed counts and totals to the two original export reports. Filter out `Matched` on the detail table to review exceptions. Record resolutions in a separate table so a refresh preserves review notes.

Both CSVs are UTF-8 with exactly `Reference,Amount` as columns. Amounts are signed US dollars, with a decimal point and up to two decimal places. Refunds are negative. Blank or invalid amounts stop the refresh with the file and data row. A missing column or unreadable file also stops the refresh. Refreshed rows reflect the supplied export period, so select aligned export periods at the source.

## Try a second refresh

Work on copies of the supplied CSVs. Change processor R-1003 to `210.00`, append `R-1010,95.75` to the ledger, and append `R-1011,66.00` to the processor. Save both files and refresh. Expect 11 source rows on each side, 8 matched groups, 4 exceptions and a net difference of $783.35. The new processor-only reference should appear in the result.

## Client scope

The starter engagement covers two recurring exports, one exact matching key, an exception and control-totals workbook, and a refresh walkthrough. The client supplies a representative pair of exports with aligned periods and units. Multiple currencies, settlement-fee bridges, split payments and many-to-one rules need separate scoping. The refresh runs on demand in Excel.

Microsoft reference for [creating and loading queries](https://support.microsoft.com/en-us/excel/create-load-or-edit-a-query-in-excel-power-query) and [the full outer join used in M](https://learn.microsoft.com/en-us/powerquery-m/table-join).
