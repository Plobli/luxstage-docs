# Shows

## Shows overview

The home page shows all existing shows as a sortable list. Each row contains:

- **Name** – Show name, e.g. "Hamlet"
- **Date** – Performance date, e.g. "04/30/2026"
- **Season** – e.g. "25/26" (visible from the lg breakpoint)
- **Last edited by** – Email address of the last person to edit the show
- **Archive button** – appears on the right when hovering over the row

The list can be sorted by clicking the column headers (Name, Date, Season, Last edited by). By default, the list is sorted by **"Date" descending** (newest first), not alphabetically. An arrow (↑/↓) on the column header shows the active sort direction; clicking again reverses it. "Name" defaults to ascending, all other columns default to descending.

Shows are grouped by venue, with the venue name as a heading. Shows without an assigned venue appear under "—". Sorting applies **within** each venue group — the groups themselves are always alphabetical, regardless of the chosen sort order.

::: tip Columns depend on window width
"Season" only appears from medium screen width, "Date" and "Last edited by" only from small screen width. On narrow screens (e.g. a tablet in portrait mode), fewer columns are visible accordingly.
:::

## Create a new show

Clicking **"New Show"** (button in the bottom right) starts a multi-step wizard. Depending on your choices, it runs through up to six steps:

1. **Template** – select an existing stage template, or "No template"
2. **Name & date** – name, date, optional season (e.g. "25/26")
3. **Areas** – enable lighting towers and/or battens; with a template selected, also pick its sections individually and optionally import the template's channel list
4. **Lighting towers** (only if a template is selected, the "lighting towers" area is enabled, and the template has any) – pick individual towers from the template; **All** and **None** select everything at once
5. **Fly system** (only if a template is selected, the "battens" area is enabled, and the template has any) – pick individual elements from the template; **All** and **None** select everything at once

6. **Channels** – the start question "How do the channels get in?" (see below). This step is skipped if you take over a template with channels.

The wizard keeps the same size in every step and puts the cursor in the first field. In the **Channels** step, **Enter them myself** is preselected.

Finally, a **summary** shows all selected values; clicking **"Create Show"** creates the show.

::: tip Note
If a template is selected, the new show optionally inherits the channel structure, selected sections, lighting towers and battens of the chosen venue.
:::

### How do the channels get in?

In the **"Channels"** step you choose where the channels of your new show come from. There are four ways:

1. **Fetch from console** – LuxStage reads the channels straight from the lighting console. This only works in the [desktop app](/en/webapp/desktop-app). In the web app in the browser this option is greyed out and says: "This needs the desktop app."
2. **Import Eos file** – you have a file (CSV) from the console. Click **"Choose file"** and pick the file. More under [Import from EOS](/en/webapp/import-eos).
3. **Enter them myself** – you type the channels in by hand. The channel list starts empty. **Enter** adds the next row, with channel number and DMX address each plus one. **Esc**, or **Enter** in an empty row, ends entry.
4. **Read a photo of the form** – small, at the very bottom and marked **Beta**. You choose a photo of your filled-in channel list. More under [Scan channel list](/en/webapp/scan-channel-list).

You can always fetch or add channels later with **"Import"** inside the show.

An empty show offers the same ways right in the channel list: Eos file, venue template, photo of the form, or enter them yourself.

After **"Create Show"**, the chosen way runs with the familiar dialogs. You first see a preview and confirm it. Then comes the **"Check"** step. It shows how many **channels** and how many **different devices** are now in your show.

- **"Looks good"** closes the dialog.
- **"Undo"** takes the import back. The channel list is then as it was before.

## Open a show

Simply click on the desired show row. The show opens in the **Channels** tab by default, but remembers the last tab you worked in — e.g. if the show was last edited in the Fly System tab, it reopens there next time.

## Edit area settings after creation

The **"Edit"** button next to the show name opens a dialog to:
- Enable/disable areas (lighting towers, battens)
- Select which sections, towers, or battens from the stage template to include

## Change show metadata afterwards

In the opened show, the **show name** can be clicked and edited directly. Clicking the **date** (or "Info", if no date is set yet) next to the name opens a dialog to edit date and season.

## Archive a show

Hovering over a show row reveals an **archive icon** on the right. After confirming, the show disappears from the home page and appears in the **Archive**.

::: warning Note
Archiving can be undone in the archive. Permanent deletion is possible via the archive section.
:::

## Demo show

Every new team gets a **demo show** to try things out. It appears in the show list with a **"Demo"** badge and contains sample data for the channel list, towers, battens, locations and floor plan.

- **Editing is allowed** – try anything in the demo show.
- **Hide channels without notes** – in the demo show this filter starts switched on, so the channel list shows only channels with a note. Use the button in the action bar to switch it off. **"Reset"** switches it on again. In other shows the filter is independent.
- **Reset** – the **"Reset"** button in the banner at the top of the show restores the original state for everyone in the team.
- **New version** – when a revised demo show is available, the banner says **"A new version of the demo show is available."** **"Update"** then replaces the content (changes are lost, for everyone in the team). Without a click nothing changes.
- **Hide** – hovering over the row shows an eye icon that hides the demo show **for you only**. Bring it back via **Help → "Show demo show"**.
- **Cannot be deleted** – the demo show can be neither archived nor deleted, not even by an administrator.

::: tip Teams without a demo show
Teams created before the demo show was introduced get it via **Help → "Show demo show"**.
:::

## Tour of the demo show

New accounts are offered the demo show with a short **tour** on first start. Existing accounts find the tour at any time under **Help**. You can take it or skip it with **"Look around myself"**. The tour never starts on its own.

A small window appears right at the relevant spot, a row of dots at the top shows how many steps are left. The tour shows the way to your own show in six stations:

1. **Create a show** – this is where you start your own show later.
2. **Bring in channels** – in the demo the channels are already there. In your own show they come from the console or from a file.
3. **Edit channels** – the tour goes through the columns one by one: **channel number and address**, **gel**, **quantity and device**, **notes**, the **"Hide channels without notes"** button, **prio** and **position**.
4. **Areas of the show** – here you switch between setup notes, towers, fly system, photos, drawing and the other areas.
5. **Focus with your phone** – you connect your phone with a code. In the demo this is only a preview.
6. **Print the list** – the channel list as a PDF.

A pulsing dot marks the place of the current station and the tip of the tour window points at it. You can click yourself at any time. **"Next"** and **"Back"** change the station, **"Close"** ends the tour.

- **After an interruption** the tour continues where you stopped. The progress belongs to your user account.
- **Watch it again** – via **Help → "Watch the tour again"** (on the show list). In the desktop app the command is also in the menu bar under **Help**. If the demo show is hidden, this entry shows it again.
- **At the end** LuxStage asks whether you want to create your own show or look around a bit more. Without an account, **"Create my own show"** leads to registration.
- The tour is available in the web app and the desktop app from a window width of 768 pixels, not in the smartphone apps.

## Demo without an account

You can try the web app at **demo.luxstage.app** without an account, also in the desktop app via **"View demo"**. To open it, enter username **demo** and password **demo**. Everyone gets their own copy of the demo show. The demo needs an internet connection.

- The copy is deleted after **20 minutes of inactivity**. The demo then offers a restart.
- **Reset** restores the original state at any time.
- The lighting plan can be viewed as a **PDF preview** but not downloaded. CSV export is not available either.
- Also not available: uploading photos, import, settings, team, users and billing.
