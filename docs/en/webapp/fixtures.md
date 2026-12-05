# Fixtures

The **Fixtures** entry in the Library lists every fixture that appears in your shows and stage templates. The list fills itself: as soon as you enter a fixture on a channel, it shows up here. You don't have to set anything up beforehand. The page is a reference. Everything you need day to day happens right on the channel, as described under [Fixture on the channel](./channels#fixture-on-the-channel).

Use the page to keep what belongs to a fixture: weight, power, type, light source, modes and a display name. These values apply to your whole team and to all shows.

## Open it

In the **Library**, the **Fixtures** entry sits below the stage templates under "For all stages". Click it to open the list.

## The list

The list works like a register: when sorted by **Fixture**, letters along the left edge let you jump quickly.

- **Search:** **Search fixture** filters as you type.
- **Show:** **all**, **without weight** or **not a fixture**. Under **not a fixture** you find the entries you marked as "Not a fixture".
- **Add fixture:** creates a fixture by hand, for example one that is not on any channel yet. Such fixtures carry the note **Not in any channel yet**.
- The status line gives the number of fixtures and how many of them still have no weight. **Show only these** filters to them.

### Columns

There are nine columns: **Manufacturer**, **Type**, **Light source**, **Power**, **Modes**, **Weight**, **Channels**, **Shows** and **Console name**. By default you see five of them (Manufacturer, Type, Power, Modes, Weight). **Columns** (for example "5 of 9") lets you switch more on or off.

A column only appears once at least one fixture has a value for it. Until then it is listed in the menu as **still empty**. Empty values stay empty in the list.

On narrow screens (under 768 pixels) the list shows only fixture, manufacturer and weight and has no column picker.

### Sorting

Click a column header to sort ascending, click again to reverse. Empty values always sit at the bottom. When sorted by **Manufacturer**, the list groups by manufacturer with a heading. Fixtures without a manufacturer are listed under **No manufacturer** at the very bottom. Your browser remembers columns and sorting.

### Selecting several

Every row starts with a checkbox. With a mouse it appears when you hover over or focus the row, and stays visible as soon as something is selected. On tablets and phones it is always visible.

Once you have selected fixtures, the bar shows **"N selected"** and these actions:

- **Not a fixture** marks the entries as non-fixtures. They disappear from the list and from the suggestions on the channel. The message offers **Fixtures after all** to undo it.
- **Merge …** combines several spellings of the same fixture into one row. You choose which name the list shows. The names in your channels stay as they are.
- **Clear selection** empties the selection. **Select all** selects all fixtures in the list.

## Open a fixture

Click a row to open the fixture. Three sections are on the left, the content on the right. The window opens on **Technical data**.

### Technical data

Enter what belongs to the fixture here:

- **Weight** in kilograms (0 to 1000, for example 7.5)
- **Power** in watts (0 to 100000)
- **Type:** Moving head spot, Moving head wash, Moving head beam, Profile, Fresnel, PC, PAR, Flood, Batten/tube, Followspot or Other
- **Light source:** LED, Halogen, Discharge (HMI) or Other
- **Manufacturer**
- **Modes** with a name and number of channels. **Add mode** creates a new one.

Next to each field you see where the value comes from: **From GDTF**, **Derived from GDTF**, **Recognised from the name** or **Your own value**. What you enter yourself applies to your team and takes precedence over GDTF. **Reset** brings back the GDTF value. If GDTF names nothing for a field, it shows **Not specified**.

For modes: as soon as you change a mode, the fixture uses your own list. **Reset** brings the list from GDTF back.

### GDTF Share

Here you link the fixture to a file from [GDTF Share](#powered-by-gdtf). **Search GDTF** finds files by name. Filter the results by **Manufacturer** and **File**: files are either **by manufacturer** or **by users**. Files by users do not come from the manufacturer, so check the values briefly. **Link** takes the values from the file straight into the technical data. Your own values still take precedence. **Remove link** undoes the link.

If there is no exact match, LuxStage shows suggestions under **Similar fixtures, no exact match**.

### Names

- **Display name:** the name shown in all shows instead of the console name. More under [Renaming a console fixture](./channels#renaming-a-console-fixture).
- **Same fixture as:** if the same fixture is listed under two names, merge them here. Merged fixtures show under **Merged with**; **Separate** undoes it.
- **Spellings in your channels:** shows under which names the fixture appears in your channels.
- **Mark as "Not a fixture":** for entries such as outlets, offset boxes or placeholders. They don't count as fixtures and don't appear in suggestions.

## Tidy up

The list is built from everything in your channels. The **Tidy up** menu helps keep it clean. Both tools are optional, and you can stop at any time.

### Tidy up list

**Tidy up list** (**Check duplicates and non-fixtures**) goes through suspicious entries one by one:

- **Are these fixtures?** shows entries that look like outlets or placeholders, such as "free", "Schuko" or "CEE". Checked ones become **Not a fixture**. **All are fixtures** leaves them unchanged.
- **Is this the same fixture?** shows names that might belong together, with the reason: **Almost the same spelling**, **Same name with a different number or side** or **Short form or same beginning**. Checked ones are merged into one row. **Different fixtures** remembers that they are not the same.

Clear cases come pre-checked. For short forms or a different number, you decide. **Later** postpones a case. It comes back on your next visit.

### Assign GDTF

**Assign GDTF** (**Review suggestions from GDTF Share**) goes through the fixtures that don't have a GDTF file yet, one at a time. You see in how many shows and on how many channels the fixture is used, and a list of matching files from GDTF Share, by the manufacturer or by a user.

- **Use file** links the fixture to the file. Weight, power and modes go into the list. **Undo** takes it back.
- **None fits** remembers that the fixture stays without GDTF.
- **Search myself** searches under a different name.
- **Enter values myself** opens the fixture so you can set weight and power by hand.
- **Later** skips the fixture for this visit.

At the end LuxStage shows how many fixtures now have a file, how many stay without and how many you skipped. If at least half of your fixtures have no weight yet, the status line points you to **Assign GDTF**.

## Powered by GDTF {#powered-by-gdtf}

![Powered by GDTF](/img/gdtf-logo.svg){width=64}

**Powered by GDTF.** The fixture data for manufacturer, weight, power, light source and modes comes from [GDTF Share](https://gdtf-share.com). It is the open collection of fixture files in the GDTF format (General Device Type Format). Manufacturers and users upload files there. LuxStage reads them when you search for or link a fixture, and stores the extracted values for your team. The file list is reloaded once a day.

If GDTF Share is not reachable right now or too many files were requested, the values arrive later on their own. Your own fixtures and values always work.
