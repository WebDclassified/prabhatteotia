# Prabhat Teotia — portfolio terminal

A CRT terminal portfolio: one orange phosphor tube, a working prompt, and the
work of Prabhat Teotia inside it. Built on the Retro terminal theme.

The home screen is a terminal. Arrow keys walk five sections (identity,
projects, experience, skills, contact), and the prompt answers real commands:
`help`, `whoami`, `projects`, `experience`, `skills`, `contact`, `resume`,
`now`, `open`, `copy`, `color`, `fx`, `shortcuts`, `signal`, `clear`.
`open <project>` jumps straight to a case file, `copy email` puts a detail on
the clipboard, and `Tab` completes commands, pages, project names, colours and
`fx` values.

Screens:

- `/` — terminal home, section menu, prompt, saved session log.
- `/projects` — the archive of six builds.
- `/projects/:id` — one case file per project, with its own shareable URL.
- `/about` — long-form bio, experience, leadership, skills, contact.
- `/resume` — the print-ready resume. "PRINT / SAVE AS PDF" uses the browser
  dialog; no PDF is generated on a server.

All content lives in `src/content.ts`, locked to facts verified in the source
repository (site, projects, experience) and each project's own README.

## Run it

```sh
bun install
bun run dev        # Vite + the Worker in workerd
bun run build      # dist/client (assets) + dist/retro_terminal/index.js (Worker)
```

`npm run typecheck` runs `tsc --noEmit`.

## Edit it

- `src/content.ts` holds every string, project, role and skill. Start there.
- `src/styles.css` holds the tokens and the print stylesheet. Each phosphor
  (orange, amber, green) is one block of `--ph*` variables keyed by
  `data-phosphor`; `--ph-faint` is for rules only, never text.
- `src/lib/commands.tsx` is the shell behind the prompt (parse, effects,
  output, Tab completion); `src/lib/ascii.ts` rasterises the illustrations.
- `src/components/*` are the design-system parts; `src/pages/*` are the five
  screens.
- `src/worker/index.ts` serves the built assets (SPA fallback in
  `wrangler.jsonc`); there is no API.

Saved in localStorage: colour, effects and the prompt session.

Motion: scanline drift, flicker (dips of 4% at most) and the signal packet are
decoration, and each screen fades up while colour swaps ease. `F` turns the CRT
effects off, and `prefers-reduced-motion` keeps every animation off.

Case files and `/resume` carry a SHARE button: the native share sheet where
there is one, otherwise the URL goes to the clipboard.

## Fonts and metadata

VT323 is self-hosted (`public/fonts/vt323-latin.woff2`) and preloaded, so first
paint makes no third-party request. `index.html` carries the Open Graph, Twitter
and JSON-LD tags; `src/lib/useTitle.ts` keeps title, description, canonical and
social tags in sync per route (and drops the canonical link, adding
`noindex`, on a 404). `public/og.jpg` is the 1200×630 share card.

`src/lib/routes.ts` is the one list of pages: the Worker uses it to tell a real
page from a miss, and `npm run sitemap` (part of `npm run build`) writes
`public/sitemap.xml` from it. Add a screen there and both follow.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy it with
the `sites_deploy` tool (or the Sites API) from this directory.

Live: <https://prabhat-teotia-portfolio-terminal-qa8nol.freebuff.site>

A custom domain can be attached to the site in the Sites panel; the URLs in
`index.html`, `public/robots.txt` and `siteUrl` in `src/content.ts` would need
to change with it (`sitemap.xml` follows `siteUrl` on the next build).
