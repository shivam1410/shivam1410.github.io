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
  print-resume.js               builds the print résumé from resume.json
  search-index.js               the ⌘K search corpus — hand-maintained
  icon.svg                      favicon

projects/
  activity-hub.html             write-up: on-device LLM activity tracker
  gi-hub.html                   write-up: shared on-device inference runtime
  local-expenses.html           write-up: SMS-driven expense tracker
  sketch-seed.html              write-up: 100-day drawing habit app
  ai-feed.html                  write-up: static site + nightly LLM pipeline
```

## Printing

`⌘P` (or the `./print-resume.sh` button) produces a clean one-page PDF.

It does **not** print the visible page. The screen markup is deliberately
stylised — literal `**bold**`, `# headings`, JSON braces, yaml keys — which
reads well as a terminal and terribly on paper, and CSS cannot strip literal
text. So `assets/print-resume.js` builds a separate, semantic résumé DOM from
**`resume.json`**, and `print.css` hides everything else.

That means `resume.json` is the single source of truth for the PDF. Update it
and the printed résumé follows; there is no second copy to keep in sync. The
tradeoff: the print path needs `fetch`, so preview over a local server rather
than `file://`.

## Analytics

[GoatCounter](https://www.goatcounter.com/) — no cookies, no personal data,
skips localhost, GDPR-clean. One script tag per page pointing at
`https://shivam1410.goatcounter.com/count`; dashboard at the same host.

> **Setup:** the site code must be registered once at
> [goatcounter.com/signup](https://www.goatcounter.com/signup) as
> **`shivam1410`**. Until then the count request 404s harmlessly — no
> broken UI, just no data.

The previous komarev `ghpvc` badge was removed: it counts *GitHub profile*
views keyed by username, so hosting it here mixed profile visits and site
hits into one meaningless number, and leaked every visitor's IP to a third
party for the privilege.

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
