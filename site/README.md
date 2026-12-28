# Fieldnotes landing page

From `site/`, use Node.js 24 or later.

```sh
npm ci
npm run dev
```

Open `/a11y.fieldnote.md/`. `npm run build` writes the static site to `dist/`. The snippets come from the repository’s [button focus fieldnote](../examples/button-focus.fieldnote.md) and [starter file](../examples/base/component.fieldnote.md).

To publish, set **Settings → Pages → Source** to **GitHub Actions** and run **Deploy fieldnotes to GitHub Pages** from the default branch.

## Assets

- [Inclusive Sans](https://fonts.google.com/specimen/Inclusive+Sans) · [SIL Open Font License](public/licenses/inclusive-sans.txt)
- [Material Symbols Rounded `sticky_note_2`](https://fonts.google.com/icons?selected=Material+Symbols+Rounded:sticky_note_2:FILL@0;wght@300;GRAD@0;opsz@24) · [Apache License 2.0](public/licenses/material-symbols.txt)
