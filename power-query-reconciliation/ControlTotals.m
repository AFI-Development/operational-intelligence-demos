let
    Detail = Reconciliation,
    Exceptions = Table.SelectRows(Detail, each [Status] <> "Matched"),
    SumColumn = (rows as table, column as text) as number =>
        List.Sum(Table.Column(rows, column), Precision.Decimal) ?? 0,
    Output = #table({"Measure", "Value"}, {
        {"Ledger rows", SumColumn(Detail, "Ledger rows")},
        {"Processor rows", SumColumn(Detail, "Processor rows")},
        {"Ledger amount (USD)", SumColumn(Detail, "Ledger amount")},
        {"Processor amount (USD)", SumColumn(Detail, "Processor amount")},
        {"Matched groups", Table.RowCount(Detail) - Table.RowCount(Exceptions)},
        {"Exception groups", Table.RowCount(Exceptions)},
        {"Net difference (USD)", SumColumn(Detail, "Ledger less processor")},
        {"Absolute differences (USD)", SumColumn(Detail, "Absolute difference")}
    }),
    Typed = Table.TransformColumnTypes(Output, {{"Measure", type text}, {"Value", Currency.Type}}, "en-US")
in
    Typed
