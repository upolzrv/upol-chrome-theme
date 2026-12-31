# UPOL TAB wallpapers

Place bundled background assets in this folder and reference them from `src/app.ts` / `app.js`.

- Images: `.jpg`, `.png`, `.webp`, or `.svg`
- Videos: `.mp4` or `.webm` (muted, looping background)
- Keep large video files optimized; use a reasonable resolution/bitrate for smoother performance.

To make an asset the built-in default, add it to the `wallpapers` array in the app defaults with:
- `kind: "image"` or `kind: "video"`
- `src: "wallpapers/your-file.ext"`

The popup upload and New Tab upload controls also support local image/video files (20 MB per file) and immediately select the uploaded item as the active New Tab background.

Note: this folder controls the UPOL TAB New Tab background, not Chrome's toolbar/tab-strip theme.
