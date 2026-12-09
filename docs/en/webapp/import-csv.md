# Import CSV

Imports channel data from a CSV file. Suitable for importing from Excel or other tools.

## CSV format

- **Delimiter:** Semicolon (`;`)
- **Encoding:** UTF-8
- **First row:** Header row, skipped during import
- **Column order** (the first six columns are fixed):

| Position | Column |
|----------|--------|
| 1 | Channel |
| 2 | Dimmer address |
| 3 | Fixture |
| 4 | Position |
| 5 | Gel |
| 6 | Notes |

The import also reads **Colour 2**, **Quantity**, **Priority** and **Hint** (`1`/`0`) when they appear in the header row, exactly as the [CSV export](./export-csv) writes them. If they are missing, nothing changes.

Rows without a channel number are skipped.

A fixture you entered by hand is kept during the import. If the **Fixture** column contains only "Dimmer", it does not overwrite an existing fixture. If the field is empty, the channel shows "Dimmer" in grey as a hint. If the stage template has fixed fixtures, the checkbox **Add fixed devices from template "…"** fills empty fixture fields. More under [Fixture on the channel](./channels#fixture-on-the-channel).

## Behaviour with existing channels

The import **merges and updates selectively** instead of replacing the entire channel list:

- If a channel with the same number already exists, only the **non-empty** fields from the CSV are applied — empty cells leave existing values unchanged.
- Channels new to the CSV are added.
- If channels of the lighting plan are missing from the file, the import asks: keep them (default) or remove them from the lighting plan. Channels with a mounting location can be excluded from removal.
- After import, the list is sorted numerically by channel number.

::: tip Alternative: scan a channel list
If you don't have a CSV file but do have a photo of a filled-out channel list (printed template or handwritten), it can also be read via AI — see [Scan Channel List](./scan-channel-list).
:::
