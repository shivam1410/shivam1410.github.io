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
  vendor/count.js               GoatCounter, vendored (no third-party JS)

projects/
  activity-hub.html             write-up: on-device LLM activity tracker
  chronological-history.html    write-up: 4.54 Ga interactive timeline
  gi-hub.html                   write-up: shared on-device inference runtime
  local-expenses.html           write-up: SMS-driven expense tracker
  nfc-explorer.html             write-up: Android NFC inspection tool
  sketch-seed.html              write-up: 100-day drawing habit app
  tick-tock-mac.html            write-up: macOS meeting detection via CoreAudio
  ai-feed.html                  write-up: static site + nightly LLM pipeline

tick-tock/privacy/             the Android app's privacy policy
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
skips localhost, GDPR-clean. Dashboard at
`https://shivam1410.goatcounter.com`.

The full payload it sends is path, title, referrer, screen **width**, and
query string. No IP, no user-agent, no cookie, no identifier. It touches
`localStorage` for exactly one key, `skipgc`, which is the per-browser
opt-out you set by loading any page with `#toggle-goatcounter`.

**`count.js` is vendored, not loaded from their CDN.** `assets/vendor/count.js`
is a byte-for-byte copy of `https://gc.zgo.at/count.js`, so the site executes
zero third-party JavaScript — what remains is a data request to GoatCounter,
which can return data but cannot run code. The tradeoff is that upstream fixes
are not picked up automatically.

| | |
|---|---|
| Vendored | 2026-08-03, 9213 bytes, ISC |
| sha256 | `792b7abd26c1fb6ae62906833e09a301251e2641816e69e4f95aba518f3fe3f0` |

To re-sync, and to see whether upstream actually changed:

```bash
curl -sS https://gc.zgo.at/count.js -o assets/vendor/count.js
shasum -a 256 assets/vendor/count.js   # compare against the row above
```

The previous komarev `ghpvc` badge was removed: it counts *GitHub profile*
views keyed by username, so hosting it here mixed profile visits and site
hits into one meaningless number, and leaked every visitor's IP to a third
party for the privilege.

## Content-Security-Policy

Every page carries a strict CSP as a `<meta http-equiv>` — GitHub Pages
cannot set response headers, so meta is the only option.

```
default-src 'none';
script-src  'self' 'sha256-…';   ← the inline theme bootstrap, by hash
style-src   'self' https://fonts.googleapis.com;
font-src    https://fonts.gstatic.com;
img-src     'self' data: https://shivam1410.goatcounter.com;
connect-src 'self' https://shivam1410.goatcounter.com;
manifest-src 'self';
base-uri 'none'; form-action 'none'; object-src 'none';
```

`default-src 'none'` denies everything not listed. There is no
`'unsafe-inline'` for scripts: the pre-paint theme bootstrap is allowed by
SHA-256 hash instead, and inline event handlers were removed so that stays
true (the print button binds via `addEventListener` in `site.js`).

> **If you edit an inline `<script>`, its hash changes and the browser will
> silently refuse to run it** — the page renders unstyled-dark with no theme.
> Recompute and update the `content=` in that page's meta tag:
>
> ```bash
> python3 - <<'EOF'
> import re,hashlib,base64
> s=open('index.html').read()
> b=re.search(r'<script>(.*?)</script>',s,re.S).group(1)
> print('sha256-'+base64.b64encode(hashlib.sha256(b.encode()).digest()).decode())
> EOF
> ```
>
> The six article pages share one identical bootstrap, so they share a hash;
> `index.html` has its own because it also sets `theme-color`.

`connect-src 'self'` is what lets `print-resume.js` fetch `resume.json`.
`frame-ancestors` is absent because it is ignored in meta form; it would need
real headers, which Pages does not offer.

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
