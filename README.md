# ACWI Facility Handbook — Interactive Web Version

An embeddable, wiki-style version of the Aspire Center Facility Handbook, with a
sidebar table of contents, full-text search, and glossary terms that show a
definition when you hover or tap them.

It's a set of plain static files — no server, no build step, no dependencies.

---

## Files

| File | What it is | Do you edit it? |
|------|-----------|-----------------|
| `content.js` | **All handbook text + the glossary.** | ✅ This is the only file that changes when the Doc changes. |
| `index.html` | Page shell (loads the other files). | Rarely. |
| `styles.css` | Look and feel (colors, layout). | Only for design tweaks. |
| `app.js` | The engine (TOC, search, glossary popups). | No. |
| `robots.txt` | Tells search engines not to index the page. | No. |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is. | No. |

---

## How updates work

The workflow is designed so you keep editing the **Google Doc** as usual:

1. You edit the master Google Doc.
2. You send the updated Doc to Claude and say *"update the handbook."*
3. Claude regenerates `content.js` to match, keeping the engine and styling the same.
4. You re-upload `content.js` (see **Deploy** below). The live page updates.

> Only `content.js` needs to change for a normal content/glossary update, so
> updates are small and low-risk.

---

## Hosting on GitHub Pages (free, no login required for viewers)

### First-time setup (about 10 minutes, all in the browser)

1. Create a free account at <https://github.com> if you don't have one.
2. Click **+ → New repository**. Name it e.g. `handbook`. Leave it **Public**
   (free GitHub Pages requires this), and create it.
   *(The page will still be hidden from search engines — see "Keeping it
   unlisted" below.)*
3. On the new repo page, click **uploading an existing file**.
4. Drag in **all** of these files and commit:
   `index.html`, `content.js`, `app.js`, `styles.css`, `robots.txt`, `.nojekyll`
5. Go to **Settings → Pages**. Under **Build and deployment → Source**, choose
   **Deploy from a branch**, pick branch **main** and folder **/ (root)**, and
   **Save**.
6. Wait ~1 minute. Your handbook is live at:
   `https://<your-username>.github.io/handbook/`

### Updating later

- **Web way (easiest):** open `content.js` in the repo → pencil (Edit) icon →
  paste the new version → **Commit changes**. Live in ~1 minute.
- Or drag the new `content.js` in via **Add file → Upload files** (replace).

---

## Embedding in the Office RnD member portal

Add an iframe pointing at your Pages URL. Give it a **fixed height** so it
scrolls nicely inside the portal:

```html
<iframe
  src="https://<your-username>.github.io/handbook/"
  title="Facility Handbook"
  style="width:100%; height:900px; border:0;"
  loading="lazy"
  referrerpolicy="no-referrer">
</iframe>
```

- Adjust `height` to fit your portal layout (800–1000px works well).
- On phones the sidebar collapses into a ☰ menu automatically.

---

## Keeping it unlisted (no web crawlers)

The page includes a `<meta name="robots" content="noindex, nofollow">` tag,
which is what actually keeps it out of Google and other search engines. This
works per-page regardless of the URL, so it covers you even at a
`username.github.io/handbook/` address.

(There's also a `robots.txt`, but note: on a GitHub Pages *project* site,
crawlers only read `robots.txt` at the domain root — not inside `/handbook/`.
So it's the `noindex` tag doing the real work here. The `robots.txt` only
becomes effective if you host at the domain root by naming the repo
`your-username.github.io`.)

Anyone with the link can still open it — there is no password (by design). If
you ever want the source *files* hidden too, that requires a paid GitHub plan
(private repo + Pages); the content is noindexed either way.

---

## Local preview (optional)

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/> in a browser.

---

## Notes on how the glossary works

- Glossary terms and definitions live in the `glossary: [...]` array in
  `content.js`.
- The engine automatically finds the **first mention** of each glossary term in
  the body text and turns it into a hover/tap definition — you don't tag terms
  by hand.
- Plurals are matched automatically (e.g. "key fobs" links to "Key Fob").
- If a term has a matching section, its popup shows a **"Read more →"** link that
  jumps there.
