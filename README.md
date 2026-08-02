# shivam1410.github.io

Terminal-styled personal site — resume, projects and write-ups.
Live at **https://shivam1410.github.io/**

Plain static HTML/CSS/JS. No framework, no build step, no dependencies.
Push to `main` and GitHub Pages serves it.

## Layout

```
index.html                      the resume / portfolio page
404.html                        terminal-flavoured not-found page
resume.json                     machine-readable resume (JSON Resume schema)
robots.txt · sitemap.xml · site.webmanifest
.nojekyll                       serve files as-is, no Jekyll pass

assets/
  site.css                      themes + terminal chrome (shared)
  article.css                   long-form layer for the write-ups
  print.css                     print/PDF stylesheet (media="print")
  site.js                       theme, ⌘K palette, rain, boot sequence
  search-index.js               the ⌘K search corpus — hand-maintained
  icon.svg                      favicon

projects/
  activity-hub.html             write-up: on-device LLM activity tracker
  ai-feed.html                  write-up: static site + nightly LLM pipeline
```

## Themes

Three, cycled with the button in the title bar and persisted to
`localStorage`:

| Theme | Notes |
|---|---|
| `matrix` | **default** — green on black, digital rain behind the content |
| `dark` | muted GitHub-dark palette, rain off |
| `light` | for printing and for people who like sunlight |

The rain canvas and every animation respect `prefers-reduced-motion`.

## Keyboard

| Key | Does |
|---|---|
| `⌘K` / `Ctrl+K` | Search the whole site + run commands |
| `/` | Same palette, focused on search |
| `j` / `k` | Next / previous section |
| `?` | Shortcut cheatsheet |
| `⌘P` | Print / save as PDF |
| `↑↑↓↓←→←→BA` | — |

## Editing

**Adding a role.** `index.html` → `#experience`. There is a commented
`<div class="commit">` template in that section; copy it, fill it in,
newest at the top.

**Adding an article.** Copy either file in `projects/`, keep the same
`<head>` block (both stylesheets, the theme bootstrap script, and the
two scripts at the bottom), then add it to `sitemap.xml`.

**Search.** `assets/search-index.js` is maintained by hand — a new
section or article needs an entry there or `⌘K` will not find it. Each
entry is `{ title, where, url, tags, text }`; `text` is what gets
matched and snippet-highlighted, so keep it plain prose.

**Commands.** The `⌘K` command list lives in the `commands` array in
`assets/site.js`.

## Local preview

```bash
python3 -m http.server 4000
# http://localhost:4000
```

Root-relative paths (`/assets/…`) are used throughout, so open it via a
server rather than `file://`.
