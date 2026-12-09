# Import from EOS

Imports channel data directly from an **ETC EOS** lighting console. All channels that have cues stored in the console are highlighted in yellow in the channel table. If present in the export file, the import also applies the DMX address and fixture name, and automatically detects moving lights.

The EOS export must be configured as follows:

- Setup → Export → CSV → choose save location
- In the export dialog: activate "Cues", "Values", "Targets", "Channels" and "Fixtures"

![EOS export dialog](/img/webapp/import-eos/eos-export-dialog.png)

- In LuxStage, click **"Import"** — a selection dialog explains the difference between "Import from Eos" and "Import CSV" and opens the file dialog after you choose
- Select the exported CSV file
- Review the import in the merge dialog

![Merge preview](/img/webapp/import-eos/merge-vorschau.png)

## Merge dialog

The merge dialog shows up to five groups:

- **Newly active** — channels newly used in the console. Each channel number is clickable: clicking excludes the channel from the import (it's shown red and struck through). Excluded channels stay excluded **permanently** — including on future imports — until clicked again. "Apply all" / "Apply none" select all channels at once.
- **No longer active** — previously active channels missing from the current export, for example after cleaning up a submaster or deleting them from cues. Struck-through channels are removed from the lighting plan, clicking a channel keeps it. Channels with a mounting location (tower, batten, position) stay by default and carry a location icon. "Remove all" / "Keep all" apply to the whole group.
- **Untouched – has description** — channels already labelled, which the import does **not** overwrite
- **Address differs** — only shown when a channel already has a DMX address that differs from the export. An arrow icon per channel decides whether the old or new address is applied; "Apply all" / "Apply none" affect all differing addresses at once.
- **Device differs** — works like "Address differs", but for the fixture name

If the console reports only the console type "Dimmer" for a channel, this never overwrites a fixture you entered. If the field is empty, "Dimmer" appears in grey as a hint. If the stage template has fixed fixtures, the checkbox **Add fixed devices from template "…"** fills empty fixture fields. More under [Fixture on the channel](./channels#fixture-on-the-channel).

::: tip Existing notes are preserved
Fixtures, colours, and notes remain in all channels. Missing channels are created. No-longer-active channels are only removed if they are struck through in the "No longer active" group; all others stay marked inactive (white). This also applies when re-importing the same show. Removed channels can be restored with Undo.
:::

::: tip Empty fields are applied automatically
If a channel has no DMX address or fixture yet, the import applies the value from the export automatically — no confirmation needed. Only **existing, differing** values require a decision in the merge dialog.
:::

If there are no changes compared to the current state, "No changes." appears — the import can still be confirmed.

- Start the import by clicking "Import"

## Moving lights

Fixtures with pan/tilt capability (per the export) are treated as moving lights. Newly created or newly active channels without a note automatically receive the note "Moving Light" and turn green instead of yellow — moving lights usually cover many different positions per show, so a fixed position note doesn't make sense for them.

All remaining yellow-highlighted channels can now be labelled with notes, colour codes, etc. in the channel table.

## Fetch directly from the console

Desktop app only ([Desktop app](/en/webapp/desktop-app)): instead of a CSV file, you fetch the patch straight from the console. When you create a new show, this is the first choice in the question ["How do the channels get in?"](/en/webapp/shows#how-do-the-channels-get-in). It is not available in the web app in the browser — you need the desktop app for it.

1. In Eos: Setup › System › Show Control › OSC, enable "OSC TCP" (port 3037). Computer and console must be on the same network.
2. In LuxStage, click **"Import"** and choose **"Fetch from console"**.
3. Enter the console address (e.g. `192.168.1.20`) and click **"Fetch"**.
4. Choose a mode. The preview shows what will change.
5. Confirm with **"Apply"**.

| Mode | Effect |
|------|--------|
| **New only** | Only adds channels missing from the list. |
| **Merge** | Adds new channels, updates address and device. Gel, position, notes and photos stay. |
| **Mirror console** | Adds new channels and removes channels that are not patched on the console. Existing channels stay unchanged, including address, fixture and note. The number of channels to be removed must be confirmed explicitly. |

::: tip Undo available
The sync works like any other change. It appears in the history and can be undone.
:::

::: info Patch only
The sync takes over channels, addresses and devices. Which channels have a stored value in cues and submasters is part of the show export. The "In the performance (cues and submasters)" section in the same dialog fetches it directly from the console (see below).
:::

If LuxStage reports that the console did not return all channels, fetch again.

## Sync performance

Yellow means: the channel is used in the performance but has no note yet. LuxStage reads whether a channel is used from the Eos show export (CSV): every channel with a stored value above 0 in a cue or submaster counts. Usually many more channels are patched than are used in the performance.

**Import → Sync performance (Eos CSV)** only updates this status: channels no longer used turn white, newly used ones turn yellow. It adds no channels, changes no addresses, fixtures or notes, and removes nothing. In the desktop app this works without a file: in the **"Fetch from console"** dialog, the **"In the performance (cues and submasters)"** section fetches the show export directly from the console. **"Sync performance"** only sets yellow and white, **"Re-import with preview"** opens the merge dialog as with the CSV import, including removing channels no longer used.
