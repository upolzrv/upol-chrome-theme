# UPOL TAB

**A minimal, Japanese-inspired glass New Tab extension.**  
Made by UPOL · UPOLZRV

## Install in Chrome
1. Open the **Code** tab and download `UPOL-TAB-READY-TO-INSTALL.zip` from this repository.
2. Extract the ZIP.
3. Open `chrome://extensions` in Chrome and enable **Developer mode**.
4. Click **Load unpacked** and select the extracted `UPOL-TAB-READY` folder (the folder containing `manifest.json`).

No Node.js, npm, build step, or additional dependencies are required.

## Features
- Minimal glassmorphism New Tab dashboard.
- Google, Bing, and DuckDuckGo search selection.
- Editable greeting and favourite website shortcuts.
- Japanese and English date/time display.
- Import image/video wallpapers and switch between them.
- Adjustable glass transparency and blur.
- Settings stored locally in Chrome extension storage.

## Restore Chrome's default New Tab
Disable or remove UPOL TAB at `chrome://extensions`.

## Notes
This is a Manifest V3 extension that replaces the New Tab page; it does not theme Chrome's entire browser toolbar. The ready-to-load runtime is HTML, CSS, and JavaScript. A TypeScript settings type definition is included under `src/`.

External Google Fonts and favicon previews may load from the internet. Search queries are sent to the search engine selected in settings.
