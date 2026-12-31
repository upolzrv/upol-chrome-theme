# UPOL TAB

**A minimal, Japanese-inspired glass New Tab extension.**  
Made by UPOL · UPOLZRV

## Install in Chrome
1. Download the repository source (Code → Download ZIP) and extract it.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the extracted project folder containing `manifest.json`.

The ready-to-load extension runtime is provided as `app.js`; the editable application source is TypeScript in `src/app.ts`. To rebuild the runtime after editing TypeScript, install Node.js and run `npm install`, then `npm run build`. The compiler writes the generated `app.js` referenced by `index.html`.

## Project structure
- `src/app.ts` — main TypeScript application source.
- `src/settings.ts` — typed settings, wallpaper, and favourite models.
- `app.js` — browser-executable JavaScript output.
- `tsconfig.json`, `package.json` — TypeScript build configuration.
- `images/` — extension icon and default wallpaper.

## Features
- Minimal glassmorphism New Tab dashboard.
- Google, Bing, and DuckDuckGo search.
- Editable greeting and favourite website shortcuts.
- Japanese and English date/time.
- Image/video wallpaper import, glass blur and transparency controls.
- Settings stored locally in Chrome extension storage.

## Restore Chrome's default New Tab
Disable or remove UPOL TAB at `chrome://extensions`. This extension replaces the New Tab page; it does not theme Chrome's entire toolbar.
