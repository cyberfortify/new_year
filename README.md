# For You, My Love — 2027

A complete original New Year gift site, built with plain HTML, CSS and JavaScript. No frameworks, npm dependencies, build steps, or backend are required.

## Run locally

1. Extract this ZIP and open the project folder in VS Code.
2. Right-click index.html and choose **Open with Live Server**, or run:

   ```bash
   python -m http.server 8000
   ```

3. Open http://localhost:8000 in Chrome.

Double-clicking index.html can open the website, but use localhost for the self-contained download feature (browsers often block file:// fetches).

## Personalize

- **index.html** — all HTML and the editable JSON under `gift-config`. Change `recipient`, `sender`, `intro`, `memory`, `letter`, `final`, `promises`, `photos`, and `captions`.
- **style.css** — layouts, colors, animated lantern, moon, paper, polaroids, and mobile styles. The main colors are CSS variables at the top.
- **script.js** — scene navigation, editing, photo uploads, local draft storage, interactive wish, letter, animated stars/fireworks, and single-file HTML export.

You can also open the website's **Personalize** panel and use its fields to enter your names, words, and photos. It saves a draft in your current browser only.

### Add photo files manually

Put your 3 photos inside `images/`, then edit the JSON in index.html:

```json
"photos": [
  "images/her.jpg",
  "images/me.jpg",
  "images/us.jpg"
]
```

Use the exact filenames and extensions of your photos. Remove any placeholder paths for photos you have not added yet. Paths must be relative to index.html.

If edits to the JSON don't appear, use the editor's **Reset to original** to clear an older browser draft (this replaces the saved draft with the updated code defaults).

## Host for your girlfriend

- To publish this project directly, set `"gift": true` in index.html's gift-config JSON. This hides the personalization panel and uses the photo paths and messages defined in the HTML.
- Upload all three code files and your images folder to any static hosting provider. Keep index.html at the hosted folder's root.
- Alternatively, use **Personalize → Download finished gift** to export a single standalone HTML file with your photos and messages embedded and no editor button. Host that file as index.html or send the file itself.
- **Download editable HTML** exports a standalone HTML with the editor enabled.

Browser drafts do not automatically transfer to someone else's device or into hosted files: edit the source JSON or download the personalized gift. Use photos you have permission to share, and do not publish them publicly unless you are comfortable with anyone who has the URL potentially viewing them.

No music, personal photo files or external fonts are preloaded.
