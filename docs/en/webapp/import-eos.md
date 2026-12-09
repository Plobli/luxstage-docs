# Import from EOS

The console import compares the show export of an **ETC Eos** console with the channel list and shows only what changed: new channels, different addresses or fixtures, and channels that are newly used or no longer used in the performance. Only checked items are applied.

## Get the console data: directly from the console or from the export file

**Directly from the console** works only in the [desktop app](/en/webapp/desktop-app). In Eos, "OSC TCP" must be enabled under Setup › System › Show Control › OSC (port 3037), and computer and console must be on the same network. After entering the console address (e.g. `192.168.1.20`), **"Read from console"** fetches the complete show export within a few seconds. If the console does not support this request, LuxStage reads only the patch. Yellow and white numbers then stay as they are.

**From the export file** also works in the web app in the browser. The EOS export needs these settings:

- Setup → Export → CSV → choose save location
- In the export dialog: activate "Cues", "Values", "Targets", "Channels" and "Fixtures"

![EOS export dialog](/img/webapp/import-eos/eos-export-dialog.png)

## Check which show is loaded on the console

Above the changes, the name of the show loaded on the console and the name of the show in LuxStage appear side by side. For an export file, the file name is shown. A wrongly loaded show is noticed before anything is applied.

## Check the changes

Each group can be expanded, and single channels can be checked or unchecked. Nothing is checked at the start, so an accidental "Apply" changes nothing.

| Group | Effect |
|-------|--------|
| **Newly patched channels** | Creates the channels with address and fixture from the patch. |
| **Channels with a different address** | Applies the address from the patch. |
| **Channels with a different fixture** | Grouped by old and new fixture, with the affected channel ranges. For many identical swaps, one checkbox per pair is enough. |
| **New channels found in the performance** | The number turns yellow. |
| **Channels no longer used in the performance** | The channels are still patched, the number turns white. They stay in the list. |
| **Channels no longer patched** | Checked channels are removed. Channels with a note always stay in the list. |
| **Patch notes** | Replaces the note with columns from the patch, for example Label or Text 1–10. The columns are chosen when expanding the group and saved with the show. The gel column can fill empty color fields. |
| **Fixed fixtures from the template** | Appears only if the stage template has fixed fixtures. Fills empty fixture fields. |

For an empty show, the dialog splits the channels into **"Used in the performance"** and **"Only patched, not used in the performance"**. Usually far more channels are patched than are used in the performance.

If the console reports only the console type "Dimmer" for a channel, it never overwrites a fixture that was entered. More under [Fixture on the channel](./channels#fixture-on-the-channel).

## What "used in the performance" means

A channel counts as used if it has a stored value above 0 in a cue or a submaster. Presets and palettes only count if a cue or submaster refers to them. Yellow means: the channel is used but has no note yet.

## Restore the previous state

Before every import, LuxStage saves a version in the [history](./version-history), labelled "before console import". After applying, a notice with **"Undo"** appears, and undo also reverts the import.

## Mark moving lights automatically

Fixtures with pan/tilt count as moving lights according to the export. Newly created channels that are used in the performance and have no note get the note "Moving Light" and appear green instead of yellow. Moving lights usually light many positions per show, so a fixed position note makes little sense for them.
