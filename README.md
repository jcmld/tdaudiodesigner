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

## Your data

- Projects and the speaker library are saved in the browser on that device, not in the cloud.
- To keep a copy or move a project to another device, use **Export → Download project file** and **Import**.
- Clearing site data in the browser deletes saved projects, so export anything you want to keep.

## Updating

Replace the files in the repo with a new build. When the app next opens online it shows **Update ready — reload**. Saved projects are not affected.

## Important

This is a preliminary design tool. Equipment records marked *Unverified Reference* must be checked against current manufacturer spec sheets. Final designs require validation in manufacturer prediction software, manufacturer mechanical validation, qualified rigging approval and qualified electrical review.
