# TD Audio Designer

Preliminary loudspeaker system design and production planning for Technical Directors. Installable, works offline.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (interface, calculations, speaker library) |
| `manifest.webmanifest` | App name and icons, so it can be installed |
| `sw.js` | Service worker: stores the app on the device for offline use |
| `favicon.ico` | Browser tab icon |
| `icons/` | App icons: 192 and 512 px, Android maskable 512 px, 180 px Apple Touch Icon, 32 px favicon |

## Publish on GitHub Pages

1. Put these files at the top level of the `tdaudiodesigner` repo, with `index.html` at the root.
2. In the repo, open **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, and save.
3. After a minute the app is at `https://jcmld.github.io/tdaudiodesigner/`.

Offline mode needs HTTPS, which GitHub Pages provides. Opening `index.html` straight from disk still works online, but it won't install or cache.

## Install

- **Chrome or Edge on a laptop:** open the site and click **Install app** in the app's top bar, or use the install icon in the address bar.
- **iPhone or iPad (Safari):** Share → **Add to Home Screen**.
- **Android (Chrome):** menu → **Install app**.

Open it once while online. After that it runs with no connection. The top bar shows **Offline** when there's no network.

## Sync across devices (new in v1.01)

Use the same projects on your laptop, phone and tablet. The card is on the **Project Dashboard**.

All your projects live in **one sync file, `TD-Audio-Sync.json`**, kept in a cloud folder every device can see (iCloud Drive, OneDrive, Google Drive or Dropbox).

**Laptop (Chrome or Edge)**
- First device: click **Create sync file** and save it in your cloud folder.
- Other laptops: click **Choose sync file** and pick that same file.
- After that, changes save to the file automatically. When you open the app, click **Sync now** once (the browser asks permission each time it opens).
- **Unlink** stops syncing on that computer; projects stay on it.

**Phone or tablet**
- When you start: tap **Open sync file** and pick `TD-Audio-Sync.json` from your cloud folder. Its projects are merged in.
- When you finish: tap **Save sync file**. On a phone the share sheet opens: choose **Save to Files**, pick the same cloud folder and choose **Replace**. On other devices the file downloads; move it into the cloud folder, replacing the old one.

**How merging works**
- Project by project: when two devices changed the same project, the newer change wins.
- Deleted projects are remembered, so they are deleted on every device.
- A project's date only changes when you really change something (opening or switching projects doesn't count).
- The untouched sample project is never copied to other devices.
- The Audio sync file is separate from the LED sync file; each app only opens its own.

## Your data

- Projects and the speaker library are saved in the browser on that device, not in the cloud.
- To move projects between devices, use **Sync across devices** (above). To send a single project to someone, use **Export → Download project file** and **Import**.
- Clearing site data in the browser deletes saved projects, so export anything you want to keep.

## Updating

Replace the files in the repo with a new build. When the app next opens online it shows **Update ready — reload**. Saved projects are not affected.

## Important

This is a preliminary design tool. Equipment records marked *Unverified Reference* must be checked against current manufacturer spec sheets. Final designs require validation in manufacturer prediction software, manufacturer mechanical validation, qualified rigging approval and qualified electrical review.
