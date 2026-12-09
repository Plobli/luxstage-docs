# Channels

The **Channels** tab (labelled **"Lighting plan"** in the app sidebar) is the main view of a show and displays the complete channel plan.

::: tip Inline help in the app
Next to the column headers of the channel table and in the Setup area, small help icons show brief explanations for each field directly in the app.
:::

## Live collaboration (presence)

Once at least one person is connected to a show, small avatars (initials) for each signed-in person appear at the top of the show bar. Purely informational, not a lock.

- Hovering shows a tooltip with the name and connected devices (e.g. "ios, web")

Who may write is governed separately by the edit lock, not by the presence display. Other users' changes appear in real time, without reloading the page.

## Edit lock and takeover

While one person is editing the show, it is locked for everyone else: a badge reads "Being edited by {person}", and editing is blocked.

Other users can request a takeover:

- The requester sees "Takeover requested — waiting for release"
- The current editor sees a "Takeover requested" dialog with the options **"Release"** and **"Ignore"**
- If the current editor doesn't respond, a countdown starts ("Takeover forceable in Xs"); afterwards the requester can force the takeover via **"Take over now"**

## Save conflicts

If two people (e.g. via parallel sessions or an expired lock) edit the same channel list or section at the same time, saving triggers the **"Someone else has saved"** dialog: while you were editing, another person already saved, so your changes haven't been applied yet. The options are:

- **"Use other version"** – discards your changes and loads the saved version
- **"Overwrite anyway"** – overwrites the saved version with your changes

## Channel plan structure

The table has the following columns:

| Column | Meaning |
|--------|---------|
| **Chan** | Channel number, plain integer, e.g. "1" |
| **DMX** | Universe/address, e.g. "1/121" |
| **Gel** | Colour filter (gel code), e.g. "L201/R371" or "RGB", "variable" |
| **2nd gel** | Optional second gel. Show it with the 1×/2× switch in the Gel column header (applies to the whole show, including the apps); once any channel has a 2nd gel, the column stays visible |
| **Qty.** | Number of identical fixtures at this position |
| **Device** | Fixture name, e.g. "ETC Source Four 26°" |
| **Notes** | Free-text note, e.g. "Key light stage left, narrow spot" |
| **Assign** | Button to assign an installation spot (see below) |

Channels are grouped by **positions** (e.g. "FOH BATTEN LEFT", "OVERHEAD BATTEN 1", "SIDE BOOM SL"). The number of channels per position is shown as a number to the right of the position name.

## Select and edit a channel

1. Click on a row – a **drag handle** (⠿) appears on the left, an **×** button on the right
2. Edit fields directly:

| Field | Action |
|-------|--------|
| **Channel number (left)** | Click → enter number |
| **Dimmer address (right)** | Click → enter address |
| **Gel** | Click → dropdown with all colors appears, custom colors first (e.g. "L201 / R371 Full C.T. Blue"). Frost and diffusion are shown hatched. Manage the list under [Managing Colors](/en/webapp/colors). Also selectable: **"No Color"** (no filter) or **"Custom"** for free-text entries (e.g. "R02" or "warm white") |
| **Fixture** | Click → choose a fixture from the list or type one, see [Fixture on the channel](#fixture-on-the-channel) |
| **Lighting note** | Click → enter free text |

::: details DMX address is normalized automatically
When you leave the address field, the input is automatically formatted as "universe/address" — e.g. "129" becomes "1/129" and "1/1" becomes "1/001". Plain numbers above 512 are treated as a continuous address spanning multiple universes (e.g. "515" → "2/003").
:::

## Personal annotation

You can add your own annotation to any channel note. Only you can see it. The team note stays unchanged. Your annotation appears below it in purple italics.

- **Add:** In the row, click **Add personal annotation** and enter text.
- **Delete:** Remove the text and leave the field.
- Not visible to others, in version history, in PDF/CSV export or in templates.
- No live sync, no show lock.

## Mark a note as a hint

Some notes are a task rather than something to focus, for example "turn away". Click the **wrench icon** on the right of the note. The channel is now a hint and the icon turns orange. Click again to remove the mark.

- In the smartphone apps a hint channel has no on/off switch and does not count towards progress.
- Consecutive hints with the same text appear there as one row with one check for all.
- Without note text there is no hint: if you delete the text, the mark is removed.

## Toggle channel status

The **channel number** appears in three colours:

- **White** – no note and no installation spot
- **Green** – note present, or assigned to an installation spot (lighting tower slot or batten)
- **Yellow** – active in the show (e.g. after an EOS import), but neither a note nor an installation spot is set yet

The same legend is also available as inline help (help icon) next to the channel table in the app.

## Fixture on the channel {#fixture-on-the-channel}

The **Fixture** field records what hangs on the outlet, for example "PAR 64" or "Source Four 26°". When the console patches, it also reports its own **console type**, such as "Dimmer" or "Mac Viper Performance". LuxStage stores both separately.

### Console type and fixture

If the console reports only "Dimmer" and the **Fixture** field is empty, "Dimmer" appears in **grey** in the field. It is only a hint: the grey entry does not count as a fixture and does not appear in the PDF, on the Fixtures page or in the weight. The tooltip explains: "Reported by the desk. No device entered." As soon as you enter a fixture yourself, it replaces the hint.

If the console reports a real fixture ("Mac Viper Performance", "Non Dim"), it appears in the field as the fixture.

### Syncing with the console and CSV

When you sync with the console ([Import from EOS](./import-eos), desktop app) or import a CSV:

- A console type "Dimmer" **never** overwrites a fixture you entered. Your "PAR 64" stays.
- If the console reports a real fixture, the console wins. A fixture swap on the console reaches you.
- After the import you can have empty fixture fields filled with fixed fixtures from the stage template, see [Suggestions](#suggestions).

### Renaming a console fixture {#renaming-a-console-fixture}

Console names are often impractical, such as "Mac Viper Performance". You can rename them once for your team: overwrite the name in the **Fixture** field of a channel that shows the console fixture. The message **"Applies to all …"** confirms that the new name applies to all channels with this console fixture in all shows. **Undo** takes the rename back.

The **display name** survives every sync: a new import from the console keeps it. You can also change or reset it on the [Fixtures page](./fixtures) under **Names**. If you set the display name to the console name, the console name applies again.

Entries you make by hand on a dimmer channel apply to that channel only and don't change a display name.

### Suggestions {#suggestions}

If the **Fixture** field is empty and the console has not reported a real fixture, LuxStage suggests a fixture in grey, for example "PAR 64?". It appears in italics with a dotted underline and a question mark. The tooltip names the show the suggestion comes from. Accept it with a click or the **right arrow key**. Without your confirmation the suggestion has no effect.

Suggestions come from the **last show on the same stage**: for each channel, the most recently created show with the same venue template that has a fixture on that channel counts. Archived shows count too. If a show has no venue template, there is no suggestion. You can assign one later in the show info, in the **Venue template** field. That changes only the link and copies no content. Entries you marked as "Not a fixture" on the Fixtures page don't appear as suggestions.

**Fixed devices from the template:** If the stage template has channels with fixed fixtures, the console sync and the Eos CSV import offer the checkbox **Add fixed devices from template "…"**. It is off by default and shows beforehand how many channels are affected. The checkbox fills empty fixture fields only.

### Choosing a fixture

When you type in the **Fixture** field, the list **Fixtures to choose from** appears. The order:

1. The fixture from the console, if one was reported
2. **Your fixtures**: all fixtures from your shows and templates
3. **GDTF Share**: fixtures from the open GDTF collection, see [Fixtures](./fixtures#powered-by-gdtf)
4. Your typed text as **your own fixture**, if nothing fits

If you choose a fixture from GDTF Share, the channel shows only the fixture name, for example "Robin LEDBeam 350". You see the manufacturer in the list and on the Fixtures page. If GDTF Share is not reachable right now, you can still choose your own fixtures or type freely.

## EOS import: fields read

Importing an EOS CSV takes over per circuit:

- **Channel number, address, device** (manufacturer and type) into the circuit list
- **Active state** (intensity > 0) and **moving lights** (pan/tilt)
- **All other patch fields**, when filled: Label, Notes, Text1–Text10, Gel, Gobo, dimmer curve, position and orientation

This applies to “Eos CSV” and “CSV”. Console sync (desktop app) takes over label, notes, gel and Text1–10; position and orientation follow later. Eos CSV and CSV (Eos exports are detected; ANSI files with umlauts are read correctly). The extra fields show as a tooltip on the device cell. Circuit search also finds text in them. Each import applies the current console state.

**Gel from the console:** The console field “Gel” fills the **Gel** column of the circuit list (fill empty ones or overwrite existing, as with notes). With the “Gel” checkbox in the dialog you can switch this off for each import.

**Console field as note:** Teams use different fields for focus notes (label, notes or a text field). In the Eos import dialog and the console sync you choose which console fields are taken over into the lighting note (default: none). Several fields are joined in the order of selection with “ · ”; empty and duplicate values are skipped. For each field you choose “Note” or “Tag”: tag fields are stored as separate tags on the circuit and shown at the end of the lighting note as #tag, several in a row (e.g. “#Turm #Schauspiel”). Just write new tags into the lighting note (e.g. “Person stage back #Turm”); as soon as you type a space after it (or leave the field), “#Turm” becomes a tag shown at the end of the cell. Remove it with the cross. Tags help with sorting: clicking a tag filters the circuit list by it, as does the **Filter → Tags** menu (several tags count as “or”). In iOS and Android the filter button next to “With lighting note / All” opens a selection for priority and tags (the number on the button shows the active filters); tapping a tag in a row does the same; search finds them. The choice applies to the show. For each import you decide whether only empty notes are filled or existing ones are overwritten. Empty console fields never delete a note.

## Edit several channels at once

Clicking a row selects it and shows the bar. Hold **Shift** to select a range of rows, **Cmd/Ctrl** to add single rows, as in Excel. Alternatively use the checkbox at the left of a row (or drag the mouse over the checkbox column). The checkbox in the table header selects all. A bar shows "{n} selected" and offers:

- **Position**, **Device**, **Gel**, **Gel 2**, **Quantity**, **Prio** – set a value for all selected channels
- **Note** – **replace** existing notes or **append** text
- **Clear** – removes note, device and colour; channel number and DMX address stay
- **Delete** – removes the channels completely (cannot be undone)
- **Clear selection**

You can also type straight into the table: when several channels are selected, a change in one selected row is applied to all other selected rows. This works for gel, gel 2, quantity, device, focus note and prio.

## Priority (Prio)

The **Prio** column sets the focusing order — lower number first. It appears as a coloured badge, also in the PDF export and in the apps.

## Sort and hide

Click a column header to sort (click again to change direction). "Sorted by: …" above the table shows the active sort; **Reset** restores the original order. **"Hide channels without notes"** hides all channels without a note.

The note filter above the list shows **With note** (green), **Note missing** (yellow), **In the performance** (green and yellow, i.e. all channels used in cues or submasters or with a location) or **All**. The number next to each option is the channel count.

## Add a channel

Below each position there is a **"+ Add channel"** button. Clicking it adds a new empty channel to that position. **Enter** in the new row saves it and adds the next one, with channel number and DMX address each plus one. An empty row ends entry.

## Delete or clear a channel

Click the channel (to activate it), then click the **×** icon on the right of the row. A dialog offers two options:

- **Clear channel** – removes only the note and colour, the row remains
- **Delete row** – removes the channel entirely


## Clean up channels

**Clean up** above the channel list removes several channels in one step:

- **Not in the performance** – all white channels, i.e. channels without a note that are not active in the console import and have no mounting location
- **All without a note** – white and yellow channels; useful once all notes are entered

Channels with a note always stay. Channels with a mounting location (tower, batten, position) can be excluded. Undo restores removed channels. Channels no longer patched on the console can also be removed directly when re-importing from [Eos](./import-eos#check-the-changes).

## Assign a channel to an installation spot

Hovering over a channel row reveals the **"Assign"** button on the right (before the delete button), with three options:

- **Place in drawing** – opens the [Drawing](./floor-plan) and places the channel there
- **Assign lighting tower slot** – opens [Setup — Lighting Towers](./setup-gestelle) to assign it to a tower
- **Assign batten** – opens [Setup — Battens](./setup-zugstangen) to place it on a batten

If the channel is already assigned to a rig slot or a bar, the installation spot is additionally shown as a small badge below the note.

::: tip Duplicate warning
Assigning the same DMX address or channel number twice triggers a warning: "Duplicate DMX address!" or "Duplicate channel number!".
:::

## Change order (drag & drop)

Use **drag & drop** on the ⠿ handle on the left to reorder channels within a position.

## Rename a position

When hovering over a position heading, the **"Rename position"** button appears – click it and enter a new name.

## Search

In the search field at the top right (**"Search channels …"**) channels, fixtures or notes can be filtered in real time.

The search field also works in the **Alley towers**, **Overhead machinery**, **Locations** and **Photos** tabs. You find items by name, note or assigned channel number. All words you type must match. Setup notes, room and drawing are not searchable.

## Filter by chips

Use **Filter** in the top bar to filter the channel list by alley towers, overhead machinery, scenery and locations. You can pick several: within one kind they combine with "or", across kinds with "and". Clicking a chip in the list applies the same filter. Selected entries show a ring and a checkmark; the number next to **Filter** shows how many are active. The filter is available in the web app only.

## Circuit groups

Use **Groups** in the top bar to bundle circuits into named groups, e.g. "Backlight" with circuits `137-148`. You can also enter the group number on the console.

- Enter circuits as a range or list (`137-148, 150`).
- A circuit can belong to several groups.
- Faster from the table: tick the circuits, then choose **More** → **Group from selection** in the selection bar. The new group already lists the circuits, you only add a name.
- The list shows one row per group; click a row to edit it. A circuit in several groups is listed under the smallest of its groups in the apps. The others show as chips next to the circuit.
- **Import from console** (desktop app only): reads the groups from Eos via OSC. Groups with the same console number or name are updated, new ones are added. Nothing is saved until you click Save.
- Groups appear as chips in the table and in the **filter**. Click one to filter the table to that group.

## Completeness check

Next to the channel table, a badge shows whether the show is complete:

- **Green checkmark** – all channels fully filled in
- **Yellow warning icon with a number** – number of channels with missing information

Clicking the badge opens a breakdown by missing field (no fixture, no position, no address). Clicking a row filters the channel table to exactly those channels; an **×** next to the active filter clears it.

## Keyboard shortcuts

| Action | Shortcut |
|--------|----------|
| Undo | ⌘Z (Mac) / Ctrl+Z (Win) |
| Redo | ⌘⇧Z (Mac) / Ctrl+Y (Win) |
