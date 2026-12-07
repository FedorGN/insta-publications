# FIELDNOTES Codex publishing instructions

Use the existing HTML/CSS photo-first design system. Do not draw the post with PowerShell, PIL, or arbitrary canvas text.

Source material: source image files and the user's text. Choose the most fitting template (`essay`, `trail`, `book`, or `quote`). Preserve the supplied story and photography. Each post must have a photograph occupying the full 2160 × 2700 background; it may be darkened or blurred only for readability. Use the existing typography and colors; do not invent new palette values. Text is editable DOM content, not rasterized into the source photo.

Production: launch the Vite server, open with Playwright at `deviceScaleFactor: 1`, click the template button, fill `#titleInput`, `#subtitleInput`, `#metaInput`, and `#numberInput`, and upload a local photo to `#photoInput`. Wait for fonts and images to resolve. Move `#artboard` to the page origin outside the preview wrapper, set its transform to `none`, and screenshot it at CSS scale in a 2160 × 2700 viewport. Check that text is fully visible, not clipped and readable. Do not publish if the photographic background failed to load. Export the final 2160 × 2700 px PNG to `output/`.

## Editorial typeface update (v3)

Use the tokens in `design-system/typography.json`: headlines are **Libre Baskerville Bold 700**, with Georgia Bold as a classic fallback and Newsreader Bold as an alternative. Never use Bodoni Moda. Use `IBM Plex Mono` for metadata and `DM Sans` for app UI. Always wait for `document.fonts.ready` before automated rendering. Preserve the 4:5 artboard and photo-first hierarchy. The font preset is controlled by `#fontInput` in the editor.
