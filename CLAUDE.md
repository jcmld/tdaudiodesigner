# CLAUDE.md – rules for every session on this repository

## Who you are working with

The owner is **not a programmer**. For every change:
- Explain what you changed in plain language and in detail.
- Define technical terms the first time you use them (e.g. "branch", "commit", "service worker").
- Say exactly what to click or check (which button, which screen, what they should see).

## The project

- **TD Audio Designer** (short name `tdaudiodesigner`), repository `jcmld/tdaudiodesigner`.
- **Live site:** https://jcmld.github.io/tdaudiodesigner/ (GitHub Pages, served from `main`).
- Preliminary loudspeaker system design and production planning for technical directors: room, audience,
  acoustic environment, speaker library, main array design, coverage drawings. Same family and layout as
  TD LED Wall Designer and TD Projection Designer.

## Files

- `index.html` – the whole app (HTML, CSS and JavaScript in one file). `const APP_VERSION` is shown in the header.
- `sw.js` – service worker (offline support), same method as TD LED Wall Designer: pages network-first with a 3-second
  timeout, everything else cache-first. Its `VERSION` (`X.YY`) must always equal `APP_VERSION`; every new file goes in `PRECACHE`.
- `manifest.webmanifest`, `favicon.ico` and `icons/` (192, 512, maskable 512, 180 Apple touch, 16 and 32 favicons) – make the app
  installable. Icons come from the owner's gold "TD AUDIO" logo; the top-bar logo (`.tlogo`) is embedded as a data URI.
- **System fonts only**, no web fonts and no outside requests (fully offline).
- `README.md` – user-facing documentation.
- No build step, no package manager. **Relative paths only** (the site lives in a sub-folder).

## Data rules (very important)

- Equipment values come **only** from manufacturer spec sheets. **Never invent, estimate or "typical" a value.**
  Missing values stay `null` and the app shows them as **missing**. Records entered from general reference are
  marked "Unverified Reference" and are never shown as Manufacturer Verified.
- **Never commit passwords, API keys or private data.**

## Storage, sync and offline

- Projects save on the device (localStorage keys `tdad.*`). Project files: `.tdaudio.json`.
- **Sync across devices** (v1.01): one file `TD-Audio-Sync.json` (`kind: "tdaudiodesigner-sync"`), same method and
  wording as TD LED Wall Designer v2.04. The linked-file handle is stored in IndexedDB **`tdaudio-sync`** – not
  `td-sync`, which the LED app uses on the same web address.
- Must work fully offline on phone and laptop.

## Branches

- `main` is the live site. **Work on the working branch `tdaudiodesigner-v1`** (version 1.xx) and push there.
- **Push to `main` only when the owner says "push to main" or "make it live"**, and only as a clean fast-forward:
  ```
  git fetch origin main && git merge-base --is-ancestor origin/main tdaudiodesigner-v1
  git push origin tdaudiodesigner-v1:main
  ```
  **Never force-push `main`.**

## Checklist for every change

1. Raise the version by 0.01 – `APP_VERSION` in `index.html` **and** `VERSION` in `sw.js`.
2. Update `README.md` when visible behaviour changes.
3. Test in a browser: serve the folder with `python3 -m http.server`, load it with Playwright/Chromium,
   check for console errors and try the changed feature (phone width too).
4. Commit with the message `vX.YY: Short plain description` – one version per commit.
5. Push to the working branch.

## After every push to main

Tell the owner: the site updates in **1 to 3 minutes**; check the **version number in the app header**; if it still
shows the old one, **refresh the page** (an installed app may need closing and reopening, or tapping *Update ready — reload*).
