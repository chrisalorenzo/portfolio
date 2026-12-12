# DESIGN.md

The UI and UX instructions for this site. Read this before any change to
layout, CSS, tokens, fonts, images, motion or page copy. The blog
(blog.chrisalorenzo.com) carries the same design in its own DESIGN.md; the
two sites are one person's work and ship the same stylesheet.

Direction, chosen 2026-12-06: the variant A layout with palette 04,
Charcoal and Violet, one shared design for both sites. It replaces the
2026-11-17 direction (slab headings, reading serif, still pages). Owner
decision, 2026-12-06: build it; drop the palette switcher; light and dark
follow the OS because the light variant below passes contrast; terminal
touches stay subtle (mono kickers, dates and data only).

## How this file relates to the others

- `src/site/site.css` is the shared stylesheet. The same file ships in the
  blog repository. Change it in both or in neither.
- `src/site/portfolio.css` holds the few portfolio-only rules. Role tokens
  only.
- `public/search.js` is the shared search dialog script, also shipped in
  both repositories.
- `docs/brand.md`, `docs/restyle-plan.md` and `design-history/` are
  history. Where they and this file disagree, this file wins.

## Principles

1. **Evidence before adjectives.** The first screen shows real work: the
   allow list diagram, three proof points that link to their case studies,
   the resume.
2. **A recruiter gets the answer in 60 seconds.** Name, role, value line,
   three proof points, resume and contact sit above the fold at 390px and
   at 1280px.
3. **One shape per case study.** Problem, constraints, what I did, outcome
   with numbers, what I'd do next. No exceptions.
4. **Every skill points at its proof.** A skill with no case study or
   project behind it is not on the skills page.
5. **Public-safe always.** See "Imagery" and "Voice".

## Colour

Charcoal and Violet. Dark is the palette as approved; light is the
matching variant built the same way (same hue, OKLCH lightness flipped).
`prefers-color-scheme` picks one. There is no theme switch.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#f8f7fa` | `#121217` | page |
| `--bg-2` | `#efeef4` | `#0c0c10` | alternate bands, table heads, code |
| `--surface` | `#ffffff` | `#1d1c23` | panels, cards |
| `--line` | `#d7d6df` | `#383740` | borders |
| `--line-soft` | `#e6e5ec` | `#29282f` | hairlines |
| `--wire` | `#868591` | `#686774` | diagram strokes, never text |
| `--fg` | `#16151b` | `#f1f1f6` | headings, body |
| `--fg-2` | `#3f3e48` | `#cdccd7` | secondary text |
| `--muted` | `#605f6b` | `#aaa9b7` | metadata, captions, kickers |
| `--accent` | `#6441a9` | `#c0abfe` | links, focus ring, current page |
| `--on-accent` | `#ffffff` | `#121217` | text on the accent |
| `--ok` | `#027347` | `#65e0a5` | `running` |
| `--warn` | `#915c08` | `#f3bd5c` | `building` |
| `--err` | `#af2934` | `#fb8083` | blocked, times out |
| `--info` | `#0d6891` | `#7ec9ed` | `staged` |
| `--tail` | `#973f6e` | `#efa3c7` | the VPS link in diagrams |

Contrast, WCAG 2.x, lowest ratio of each role against `--bg`, `--bg-2`
and `--surface` (computed 2026-12-06, no role needed a nudge):

| Role | Light min | Dark min |
| --- | --- | --- |
| `--fg` | 15.73 | 15.01 |
| `--fg-2` | 9.13 | 10.63 |
| `--muted` | 5.44 | 7.30 |
| `--accent` | 6.34 | 8.45 |
| `--ok` | 5.13 | 10.27 |
| `--warn` | 4.87 | 9.85 |
| `--err` | 5.71 | 6.85 |
| `--info` | 5.35 | 9.23 |
| `--tail` | 5.60 | 8.64 |
| on-accent on accent | 7.31 | 9.33 |
| wire on surface (graphic, 3:1) | 3.63 | 3.04 |

Rules:

- Text uses `--fg`, `--fg-2`, `--muted` or a status colour. `--wire` is
  for strokes only.
- Status is never colour alone: the word is always there.
- No gradients, no glass, no glows, no drop shadows.
- No colour literal outside the two token blocks at the top of
  `site.css`. A test enforces it.

## Type

Two families, both SIL OFL 1.1, self-hosted as latin woff2 in
`public/fonts/` with their OFL files, preloaded. No font host requests.

| Role | Family | Used for |
| --- | --- | --- |
| Sans | Rethink Sans (variable, 400 to 800) | headings, body, buttons |
| Mono | JetBrains Mono | kickers, dates, status words, table heads, code, diagram labels |

Metric-matched local fallbacks (`Rethink Fallback`, `Mono Fallback`) keep
the font swap from moving text. Mono is for data; a sentence is never set
in mono. The social cards use static Rethink Sans TTFs from `fonts/`
(build only, not served).

## Layout and components

- **Header**: sticky. Wordmark (the name hides under 640px, the CL mark
  stays), three destinations (Work, Skills, Lab), the search button, the
  Resume button. The current page carries `aria-current="page"` and an
  accent underline.
- **Search**: Pagefind, built into `dist/pagefind/` at build time. The
  header button, `/` or Cmd/Ctrl-K opens a `<dialog>`; Enter opens the
  first result, arrow keys move through results. Only `<main>` is indexed.
- **Hero** (home): role line in mono, the name, one value line, three proof
  points that link to their case studies, Download resume and Email me.
  The allow list diagram sits to the right on wide screens and under the
  text on phones.
- **Case summary**: status word, kicker, title linking to the case page,
  the problem, the result with a green rule, the tools, and a diagram or
  check table. Strongest first, alternating sides.
- **Case page**: `<dl class="shape">` with exactly five parts in order:
  Problem, Constraints, What I did, Outcome, What I'd do next. Outcome
  starts with number tiles. Then evidence links and the skills the case
  proves.
- **Skills matrix**: one table, grouped by area, each row: skill, what I
  did with it, links to the proof. Rows stack on phones.
- **Certifications**: a three-step track with honest status. Network+
  `building` (studying now), Security+ `staged` (next), a cloud
  certification after that. None is claimed as earned.
- **Lab**: the by-role diagram, the photo slot (dashed 3:2 frame, kept
  until the rack photo exists), the node table with role labels only.
- **Contact call to action**: ends every page, including the 404.
- **Footer**: blog, GitHub, LinkedIn, resume, type credits, the date of
  the last commit.

Not used: palette or theme switchers, typed or kinetic text, fake
terminal prompts, `git log` or `cat` styled navigation, tickers, live
clocks, card grids that say nothing, stat counters without a record.

## Motion

- Diagram flow lines animate (dashes moving along allowed paths). Nothing
  else loops.
- Hover and focus transitions on colour and borders, about 140ms.
- `prefers-reduced-motion: reduce` turns every animation and transition
  off; the flows become solid lines.
- Content is in the HTML on first paint. Nothing waits for script or
  scroll to appear.

## Rendering

React components are rendered to static HTML at build time with
`react-dom/server`. There is no client-side React. The only scripts are
the Umami tag and `public/search.js`. No inline scripts, so the CSP needs
no hashes; `'wasm-unsafe-eval'` is there for Pagefind.

`npm run build`: `gen-meta` (prebuild), `vite build` (shell and CSS),
`vite build --ssr src/entry-server.jsx` (into `.ssr/`, untracked),
`scripts/prerender.mjs` (every route plus one 1200x630 social card per
page in `dist/og/`), `pagefind --site dist`, `check-csp` (postbuild).
Routes live in `src/entry-server.jsx`.

## Imagery

- Diagrams over pictures. Inline SVG, role colours through `dg-*` classes,
  mono labels, a `<title>` that says what it shows.
- Screenshots only when they prove something a diagram cannot. Crop to
  the part that matters.
- Redaction before any image is committed: solid fill boxes, never blur,
  over every real address, hostname, tailnet name, hardware address,
  account ID, email and token. Re-check at 200% zoom.
- Examples use RFC 5737 ranges.
- No stock photos and no generated images.
- Every image has alt text, width and height.

## Voice

- First person, plain engineer notes. Say what changed, how it was
  checked, what broke.
- No em dashes or en dashes. No hype words: no "passionate", "cutting
  edge", "seamless", "robust", "leverage", "journey", "unlock",
  "supercharge".
- Sentence case for headings and buttons. ISO dates in metadata.
- Every number traces to a record. If a record cannot back it, cut it.
- No job-search announcements. Contact is a plain line about the work.
- Status words, one meaning each: `running` (live and checked),
  `building` (in progress), `staged` (built, not switched on),
  `documented` (written up, current state not shown).
- Private work is described by role. No private repository names, host
  names, addresses, cluster or bucket names, and no links to private
  repositories.

## Check before shipping

- `npm test` and `npm run build` pass; `check-csp` reports 0 missing, 0
  unused.
- `node scripts/check-text.mjs` reports 0 findings.
- Snapshots at 390px and 1280px in light and dark; the home hero fits
  above the fold at both.
- Reduced motion on: no animation.
- Keyboard only: skip link, every control reachable, focus ring visible,
  search opens with `/` and Cmd/Ctrl-K.
- No horizontal overflow at 320, 375, 390, 414, 768.
- Lighthouse mobile 95 or better in all four categories; axe with no
  serious issues.

## Exceptions

- 2026-12-06: the skills matrix, which the 2026-11-17 direction ruled out
  as a skills card, is in by the owner's go. It stays a table where every
  row links to its proof.

- 2026-12-12: the owner requested a linked outcomes band, a role sought
  in the hero, violet primary actions and result rules, and zoomable
  case diagrams. The case numbers link to the public check record.
- 2026-12-12: the owner requested entry motion, card hover lift and view
  transitions. Entry motion is limited to the section marker. Text
  stays visible from first paint. Portfolio-only CSS and the local
  diagram dialog script keep the shared blog assets unchanged.
