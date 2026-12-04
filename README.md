# TD Audio Designer

Preliminary loudspeaker system design and production planning for Technical Directors. Installable, works offline.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (interface, calculations, speaker library) |
| `manifest.webmanifest` | App name and icons, so it can be installed |
| `sw.js` | Service worker: stores the app on the device for offline use |
| `favicon.ico` | Browser tab icon (plus 16 and 32 px PNG versions in `icons/`) |
| `icons/` | App icons: 192 and 512 px, Android maskable 512 px, 180 px Apple Touch Icon, 32 px favicon |

## Publish on GitHub Pages

1. Put these files at the top level of the `tdaudiodesigner` repo, with `index.html` at the root.
2. In the repo, open **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, and save.
3. After a minute the app is at `https://jcmld.github.io/tdaudiodesigner/`.

Offline mode needs HTTPS, which GitHub Pages provides. Opening `index.html` straight from disk still works online, but it won't install or cache.

## Install it as an app

- **iPhone / iPad (Safari):** open the site, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the site, tap **⋮**, then **Install app** (or **Add to Home screen**).
- **Laptop (Chrome or Edge):** click **Install app** in the app's top bar, or the **install** icon at the right end of the address bar, or **⋮ → Cast, save and share → Install page as app**.

After you have opened it online once, it works with no internet. It opens in its own window with the gold TD AUDIO icon (new design in v1.09: small "TD" over the flown speakers, large "AUDIO" underneath) and is called **TD Audio** on the home screen. If an installed copy still shows the old icon after updating, remove it from the home screen and add it again — phones keep the icon from the day it was installed. It uses the device's own fonts, so nothing has to download.

## Projects and system names (v1.07)

- **Project Dashboard:** the **Project** box comes first. Use **Choose project** to switch projects, then **New**, **Duplicate** or **Delete** (Delete asks you to confirm, and the deletion reaches your other devices through the sync file). The project details follow; totals come after.
- **System names:** in **Main Array Designer → Per-array overrides**, each system has a **System name** drop-down: Main Left, Main Right, Center, Front Fill, Delay 1, Delay 2, Out Fill, Subs, or **Custom name...**, which shows a text box. Names you typed before keep working and show as custom. **Reset to automatic** keeps the name.
- Forms are laid out in rows: related inputs sit on one row and each new group starts a new row.
- A new zone or room object always gets all its default settings, and older saved items that are missing some are completed when the project opens (without changing its date).

## Equipment list and Excel (v1.08)

**Equipment Inventory** shows one count column per system (named after it, e.g. Main Left, Center, Main Right), then **Need (total)**, **Spare %**, **Order**, **On ERF**, **Short / over** and **Note** — the same layout as the TD LED equipment list. Type the spare percentage or the ERF quantity in the table; Order and Short / over update. Rows the app does not calculate yet (subwoofers, fills, delays, amplifiers, motors) say "enter".

**Download Excel equipment list** (Equipment Inventory or Reports and Export) saves `<project> Rev <rev> - Audio Equipment List.xlsx`. In Excel, Need is a SUM formula across the system columns, and Order and Short / over are formulas too, so changing a blue input cell updates the sheet.

## Speaker library data (v1.02–v1.04)

L-Acoustics records now come from official documents the owner supplied. Each record shows its source document and revision.

- **Manufacturer Verified** (from spec sheets): K2 (K2_SPS_EN_3.1), K3 (K3_SP_EN_1.0), KIVA II (KIVA II_SPS_EN_4.0), A10 Focus and A10 Wide (A10_SPS_EN_1.2), A15 Focus and A15 Wide (A15_SP_EN_1.2), KS21 (KS21_SPS_EN_1.2), SB18 (SB18_SPS_EN_7.0), SB15m (SB15m_SP_EN_4.0).
- Added in v1.03: **KS28** (KS28_SPS_EN_3.0), **JBL VRX932LAP** (self-powered, JBL spec sheet), **Meyer UPJ-1P** (datasheet 04.134.097.01 C4, including AC current draw).
- **Partly Verified**: K1 and KARA II (max SPL, drive capacity and frames verified; other values still need their spec sheets), X series fills and the LA amplified controllers (Amplification Reference v16.0).
- Added in v1.04: **Meyer LEOPARD** and **LEOPARD-M80** (datasheet 04.243.004.02 E2), now usable in the Main Array Designer. **Meyer M'elodie** is entered as Unverified Reference (values read from Meyer's datasheet 04.152.004.01 A through a web summary; upload the PDF to verify).
- **Meyer 600-HP** is listed as discontinued with no values yet. Meyer only offers its documents as a ZIP on the legacy page; upload the datasheet to fill it in.
- Maximum SPL is measured differently by each manufacturer (L-Acoustics: pink noise, crest factor 4; Meyer: M-noise; JBL: IEC shaped noise). Each record shows its method; compare across brands with care.
- Amplification data from the **Amplification Reference technical bulletin v16.0**: how many cabinets each controller output drives, maximum SPL per controller, and controller output power. Used by the Amplification module when it is built.
- Wedge-shaped cabinets now use their real front and rear heights, so trim heights are more accurate.
- A Series cabinets are constant curvature (fixed 10° or 30° enclosures). They are in the library but the main array designer does not model them yet.
- When the library is updated, records you edited yourself are kept. Updating does not change a project's date, so it never wins a sync over a real edit.

## Sync across devices (new in v1.01)

Use the same projects on your laptop, phone and tablet. The card is on the **Project Dashboard**.

All your projects live in **one sync file, `TD-Audio-Sync.json`**, kept in a cloud folder every device can see (iCloud Drive, OneDrive, Google Drive or Dropbox).

**Laptop (Chrome or Edge)**
- First device: click **Create sync file** and save it in your cloud folder.
- Other laptops: click **Choose sync file** and pick that same file.
- After that, changes save to the file automatically. When you open the app, click **Sync now** once (the browser asks permission each time it opens).
- If the file is linked but not connected, a gold **Reconnect sync file** button appears in the top bar. Until you click it, changes are NOT going to the sync file.
- **Unlink** stops syncing on that computer; projects stay on it.

**Phone or tablet**
- The top bar has a **Sync file** button that takes you straight to the sync card.
- When you start: tap **Open sync file** and pick `TD-Audio-Sync.json` from your cloud folder. Its projects are merged in.
- When you finish: tap **Save sync file**. On a phone the share sheet opens: choose **Save to Files**, pick the same cloud folder and choose **Replace**. On other devices the file downloads; move it into the cloud folder, replacing the old one.

**How merging works**
- Project by project: when two devices changed the same project, the newer change wins.
- Deleted projects are remembered, so they are deleted on every device.
- A project's date only changes when you really change something. Opening, viewing or switching projects doesn't count, and neither does the app filling in new settings or library data when it loads an older project (it compares the content itself, ignoring order and blank values).
- The untouched sample project is never copied to other devices.
- The Audio sync file is separate from the LED sync file; each app only opens its own.

## Your data

- Projects and the speaker library are saved in the browser on that device, not in the cloud.
- To move projects between devices, use **Sync across devices** (above). To send a single project to someone, use **Export → Download project file** and **Import**.
- Clearing site data in the browser deletes saved projects, so export anything you want to keep.

## Updating

Replace the files in the repo with a new build. Each time the app opens online it checks for a newer version (it waits at most 3 seconds, then uses the saved copy). When a new version has arrived, the top bar shows **Update ready — reload**; tap it to switch. Saved projects are not affected. The version number is shown next to the app name.

## Important

This is a preliminary design tool. Equipment records marked *Unverified Reference* must be checked against current manufacturer spec sheets. Final designs require validation in manufacturer prediction software, manufacturer mechanical validation, qualified rigging approval and qualified electrical review.
