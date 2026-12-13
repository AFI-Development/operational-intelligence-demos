let
    // Set this to the extracted sample-data folder. Keep the ending backslash.
    SourceFolder = "C:\PowerQueryDemo\sample-data\",

    ParseAmount = (raw as nullable text, fileName as text, rowNumber as number) as number =>
        let
            amountText = Text.Trim(raw ?? ""),
            unsigned = if Text.StartsWith(amountText, "-") then Text.Range(amountText, 1) else amountText,
            parts = Text.Split(unsigned, "."),
            digits = {"0".."9"},
            valid = List.Count(parts) <= 2
                and List.AllTrue(List.Transform(parts, each _ <> "" and Text.Select(_, digits) = _))
                and (List.Count(parts) = 1 or Text.Length(parts{1}) <= 2),
            parsed = if valid then (try Currency.From(amountText, "en-US") otherwise null) else null
        in
            if parsed = null then
                error Error.Record("Invalid amount", "Expected a signed USD amount with up to two decimal places.",
                    [File = fileName, DataRow = rowNumber, Value = raw])
            else
                parsed,

    ReadExport = (fileName as text, side as text) as table =>
        let
            csv = Csv.Document(File.Contents(SourceFolder & fileName),
                [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
            headers = Table.PromoteHeaders(csv, [PromoteAllScalars = true]),
            validated = if List.Sort(Table.ColumnNames(headers)) = {"Amount", "Reference"} then headers
                else error Error.Record("Unexpected export layout", "Expected Reference and Amount headers.", [File = fileName]),
            indexed = Table.AddIndexColumn(validated, "DataRow", 1, 1, Int64.Type),
            normalized = Table.TransformColumns(indexed,
                {{"Reference", each Text.Upper(Text.Trim(_ ?? ""), "en-US"), type text}}),
            checkedAmounts = Table.AddColumn(normalized, "AmountCheck", each try ParseAmount([Amount], fileName, [DataRow]), type record),
            firstInvalid = Table.First(Table.SelectRows(checkedAmounts, each [AmountCheck][HasError]), null),
            amounts = if firstInvalid <> null then error firstInvalid[AmountCheck][Error]
                else Table.AddColumn(checkedAmounts, "ParsedAmount", each [AmountCheck][Value], Currency.Type),
            keyed = Table.AddColumn(amounts, "Key", each if [Reference] = ""
                then "MISSING|" & side & "|" & Text.From([DataRow], "en-US")
                else "REF|" & [Reference], type text)
        in
            keyed,

    GroupExport = (rows as table) as table =>
        Table.Group(rows, {"Key"}, {
            {"Reference", each List.First([Reference]), type text},
            {"Rows", each Table.RowCount(_), Int64.Type},
            {"Amount", each List.Sum([ParsedAmount], Precision.Decimal), Currency.Type},
            {"DataRows", each Text.Combine(List.Transform(List.Sort([DataRow]), each Text.From(_, "en-US")), ", "), type text}
        }),

    Ledger = Table.PrefixColumns(GroupExport(ReadExport("ledger.csv", "Ledger")), "Ledger"),
    Processor = Table.PrefixColumns(GroupExport(ReadExport("processor.csv", "Processor")), "Processor"),
    Joined = Table.Join(Ledger, {"Ledger.Key"}, Processor, {"Processor.Key"}, JoinKind.FullOuter),
    WithRef = Table.AddColumn(Joined, "Reference", each [#"Ledger.Reference"] ?? [#"Processor.Reference"], type text),
    WithKey = Table.AddColumn(WithRef, "Review key", each [#"Ledger.Key"] ?? [#"Processor.Key"], type text),
    WithStatus = Table.AddColumn(WithKey, "Status", each
        if [Reference] = "" then "Missing reference"
        else if ([#"Ledger.Rows"] ?? 0) > 1 or ([#"Processor.Rows"] ?? 0) > 1 then "Duplicate reference"
        else if [#"Processor.Rows"] = null then "Ledger only"
        else if [#"Ledger.Rows"] = null then "Processor only"
        else if [#"Ledger.Amount"] <> [#"Processor.Amount"] then "Amount mismatch"
        else "Matched", type text),
    WithDifference = Table.AddColumn(WithStatus, "Ledger less processor",
        each Currency.From(([#"Ledger.Amount"] ?? 0) - ([#"Processor.Amount"] ?? 0)), Currency.Type),
    WithAbsolute = Table.AddColumn(WithDifference, "Absolute difference",
        each Number.Abs([Ledger less processor]), Currency.Type),
    Selected = Table.SelectColumns(WithAbsolute, {"Review key", "Reference", "Status",
        "Ledger.Rows", "Processor.Rows", "Ledger.Amount", "Processor.Amount",
        "Ledger less processor", "Absolute difference", "Ledger.DataRows", "Processor.DataRows"}),
    Renamed = Table.RenameColumns(Selected, {
        {"Ledger.Rows", "Ledger rows"}, {"Processor.Rows", "Processor rows"},
        {"Ledger.Amount", "Ledger amount"}, {"Processor.Amount", "Processor amount"},
        {"Ledger.DataRows", "Ledger data rows"}, {"Processor.DataRows", "Processor data rows"}
    }),
    ZeroCounts = Table.ReplaceValue(Renamed, null, 0, Replacer.ReplaceValue, {"Ledger rows", "Processor rows"}),
    Sorted = Table.Sort(ZeroCounts, {{"Status", Order.Ascending}, {"Review key", Order.Ascending}})
in
    Sorted
