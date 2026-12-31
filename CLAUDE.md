# CLAUDE.md: Nghi's Portfolio Website

You are helping Nghi (goes by Carot), a product designer, build her portfolio website from her Figma designs. Read this whole file before doing anything. Follow it exactly. When something here and the Figma file disagree, the **Figma file wins**; tell Nghi about the mismatch.

---

## 0. How to work with Nghi

- **One page or component per request.** Don't build the whole site at once.
- **Always read the Figma frame first** (Figma MCP: `get_design_context` + `get_screenshot`) and match it: spacing, sizes, colors, type.
- **Use the design tokens in section 3.** Never invent new colors, sizes, or spacing.
- **Font: Outfit only.** Never add another font.
- **No arrows in buttons or links** (no ↗ → ← ↑ ↓).
- After building something, tell her in 2–3 short lines what you made and how to check it (`npm run dev`, which URL).
- Keep her copy **exactly as written** in Figma. Don't rewrite text unless she asks.
- Voice for any UI text you need to add: casual, warm, short. **No em dashes.**
- If something is unclear (missing asset, unclear behavior), ask one short question instead of guessing.

---

## 1. Project overview

- **Who:** Nghi Tran (Carot). Cognitive Science (Design & Interaction) / HCI student at UC San Diego. Product designer who loves people, art, AR, and a little magic.
- **Goal:** a clean, fast portfolio that recruiters can skim in seconds, with a few small moments of magic.
- **Vibe:** sunshine and positive energy, clean white pages, hand-drawn touches (carrot logo, little stars), orange highlights on key words.
- **Core message:** "I tinker with tech, learn from people, and bring magic to life :)"

---

## 2. Tech stack

- **Astro** (static site), plain **HTML + CSS + a little vanilla JS**. No CSS framework (no Tailwind), no UI library.
- Global styles in `src/styles/tokens.css` (section 3) and `src/styles/global.css`.
- Case study content in `src/content/case-studies/*.md` (Astro content collections), rendered by one template.
- Images: `src/assets/` as **WebP**; videos as **MP4 (H.264), under ~3 MB each**, `autoplay muted loop playsinline`.
- Deploy: GitHub → **Netlify** (auto-deploy on push to `main`).

Suggested structure:
```
src/
  styles/tokens.css, global.css
  components/ SiteHeader.astro, ProjectCard.astro, Tag.astro, SideNav.astro,
              ImageSlot.astro, QuoteBox.astro, SectionHeading.astro, Footer.astro
  layouts/ BaseLayout.astro, CaseStudyLayout.astro
  pages/ index.astro, work.astro, play.astro, about.astro, work/[slug].astro
  content/case-studies/ fit-loop.md, transfer-resource-website.md, a-wish-from-home.md, carots-memories-camera.md
  assets/ (images, videos)
```

---

## 3. Design tokens (copy into `src/styles/tokens.css`)

These match the Figma variables (collections: Primitives, Color, Spacing, Radius) and text styles.

```css
:root {
  /* Primitives */
  --white: #FFFFFF;  --black: #111111;
  --gray-50: #F8F8F8; --gray-100: #EEEEEE; --gray-200: #E5E5E5; --gray-300: #D9D9D9; --gray-400: #B4B4B4; --gray-500: #767676; --gray-600: #6B6B6B; --gray-700: #555555;
  --teal-500: #89C2C9; --teal-700: #3F7F87;
  --orange-500: #FF842E; --orange-600: #F16C00; --orange-700: #D9621A;
  --yellow-100: #FEF0D4; --yellow-500: #FCAA1B;
  --red-500: #D74053;

  /* Semantic colors (use these in components) */
  --color-bg-page: var(--white);
  --color-bg-surface: var(--gray-50);
  --color-bg-placeholder: var(--gray-100);
  --color-bg-highlight: var(--yellow-100);
  --color-bg-inverse: var(--black);
  --color-text-primary: var(--black);
  --color-text-muted: var(--gray-600);
  --color-text-faint: var(--gray-500);     /* credentials line: lightest grey that passes 4.5:1 */
  --color-text-note: var(--gray-700);      /* the little "psst" note, 7.5:1 */
  --color-text-inverse: var(--white);
  --color-text-link: var(--teal-700);
  --color-border-default: var(--gray-200);
  --color-border-strong: var(--black);
  --color-icon-default: var(--black);
  --color-icon-subtle: var(--gray-400);
  --color-icon-star: var(--gray-300);
  --color-accent-teal: var(--teal-500);
  --color-accent-orange: var(--orange-500);   /* logo, quote box border, hover star. NOT for text */
  --color-accent-yellow: var(--yellow-500);  /* card + button hover outline */
  --color-accent-orange-hover: var(--orange-700); /* use this for orange TEXT highlights (passes contrast) */
  --color-accent-orange-text: var(--orange-600); /* homepage headline + "carot" wordmark, 3.05:1 (big text only) */
  --color-status-error: var(--red-500);

  /* Spacing (8pt system) */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 40px; --space-8: 56px; --space-9: 80px; --space-10: 120px;
  --page-margin: 88px; /* desktop */

  /* Radius */
  --radius-md: 12px; --radius-card: 30px; --radius-pill: 999px;

  /* Type */
  --font: "Outfit", system-ui, sans-serif;

  /* Layout */
  --content-max: 1297px; /* Figma "Home Content" width */
}
@media (max-width: 1439px) { :root { --page-margin: 56px; } }
@media (max-width: 1023px) { :root { --page-margin: 40px; } }
@media (max-width: 767px)  { :root { --page-margin: 24px; --space-10: 80px; } }
```

**Text styles** (Outfit from Google Fonts, weights 300/400/600/700):

| Figma style | Size / line height | Weight | Use |
|---|---|---|---|
| Heading 1 outfit | 62 / 80 | 700 | Hero headline, case study title (mobile: 40 / 48) |
| Heading 2 | 48 / 58 | 700 | Big numbers / stats (mobile: 32 / 40) |
| Heading 3 | 34 / 42 | 700 | Section headlines in case studies, tagline |
| Sub title 1 | 28 / 32 | 700 | Large card titles |
| Sub title 2 | 20 / 28 | 700 | Project card titles, captions, quotes |
| Body 1 | 18 / 28 | 400 | Paragraphs |
| Body 1 Bold | 18 / 28 | 600 | Point titles, meta line |
| Body 2 | 16 / 24 | 400 | Descriptions, side nav |
| Body 2 Bold | 16 / 24 | 600 | Section eyebrows (UPPERCASE, letter-spacing 8%) |
| Caption | 14 / 16 | 400 | Tags, image labels |
| Credentials | 18 / 28 | 600 | Homepage credentials line (`--color-text-faint`; phone 16 / 24) |
| Nav | 20 / 32 | 400 | Top nav links (black at 60%; hover / current page = primary) |
| Note | 14 / 20 | 400 | The "psst" note by the character (`--color-text-note`) |

The homepage headline uses Heading 1 scaled to **40 / 50** at 1440 (`min(2.8vw, 41px)`) so it fits the center column.

**Spacing rules:** related things close (8–24), separate groups far (56–120). Padding inside a card is always smaller than the gap between cards. Sections in case studies are 120px apart.

---

## 4. Figma source of truth

- **File:** https://www.figma.com/design/hCuIuS3mgHvAzHG9Hvdro9/Untitled (fileKey `hCuIuS3mgHvAzHG9Hvdro9`)
- Pages: `DESIGN` (site pages), `Case Study` (case studies + components), `Design System` (type + colors).

| What | Page | Node ID |
|---|---|---|
| Home (desktop, **live**) | DESIGN | `706:252` ("Home — Desktop (LIVE, matches carot.work)") |
| Home (older explorations) | DESIGN | `662:889` ("Home — Desktop CHOOSEN FINAL"), `279:1203` |
| Hello character (component) | DESIGN | `662:1025` ("Group 33") → `src/assets/doodles/hello-illustration.svg` |
| Work (desktop) | DESIGN | `355:285` |
| Play (desktop) | DESIGN | `355:433` |
| About (desktop) | DESIGN | `355:508` and `497:1939` (two versions, ask Nghi which) |
| Project Card component (Default/Hover) | DESIGN | `344:81` |
| Navigation & Button components | DESIGN | `350:115` |
| Hero reference (split layout) | DESIGN | `171:179` (Desktop 15) |
| Case study: Fit Loop | Case Study | `411:199` |
| Case study: Transfer Resource Website | Case Study | `423:217` |
| Case study: A Wish From Home | Case Study | `432:258` |
| Case study: Carot's Memories Camera | Case Study | `433:293` |
| Case study components | Case Study | `388:21` |
| Side nav item (Default / Hover / Current) | Case Study | `449:330` |
| Typography + Colors sheets | Design System | `202:254`, `202:384` |

Node IDs can change if Nghi edits the file. If one is missing, list the page's frames and find it by name.

---

## 5. Global components

**SiteHeader** (`compactHeader` in BaseLayout, text style from Figma `964:3005`): 64px tall sticky bar. Left: small carrot logo (18×36, no wordmark), links home. Middle: `work · play · about · resume` (Nav style, black at 60%, 32px gaps). Right: sound button + envelope icon (starts an email). See-through at the top of the page; on scroll a soft `--color-bg-surface` rounded box fades in; it slides away on scroll down and comes back on scroll up, mouse near the top, or keyboard focus, and stays while the phone menu is open or in crayon mode. Speed and softness live in `src/data/nav-motion.json`. **Phones (< 768):** carrot, sound, envelope, and a 3-line menu button that drops down a small white box (closes on X, tap outside, Esc, or a link).

**ProjectCard** (from `344:81`): rounded image/video (radius 30, ratio 552:302) on a soft background, then title (Sub title 2) + 2 tags (pill, 1.5px black outline, Caption) on one row, then a 1–2 line description (Body 2, muted). Hover / focus: 5px `--color-accent-yellow` outline + springy flex (scale 1.025, 450ms `cubic-bezier(0.34, 1.56, 0.64, 1)`). Whole card is one link. Videos play only on hover / focus (on phones, while on screen).

**StarCursor** (`src/components/StarCursor.astro`, on every page): desktop mouse only. The cursor is a small star that inverts what it passes over (`mix-blend-mode: difference`). Over links/buttons it grows a bit and turns; elements tagged `data-cursor="…"` also show a tiny label next to it (cards "View project", wand "Pick up the wand", crayon "Grab the crayon", name "Click me"). Labels are a small black pill with white text. Steps aside while the wand is held; in crayon mode the crayon stays the cursor and each mark shows its own teaser pill (`data-teaser`), hidden while that note is open.

**Sound effects** (`src/scripts/sfx.ts`): tiny sounds made in code with Web Audio (no audio files), quiet, only ever played from a click / tap / key. Soft pop on links and buttons, sparkle up / down for the wand plus each letter it knocks free plays the next note of "Twinkle Twinkle Little Star" (restarts every pickup), scribbles when the crayon marks draw in, a scratch while drawing with the crayon (louder when faster), pops for notes opening / closing, a whoosh for Nghi ↔ Carot. Speaker button at the right of the header turns them on/off (remembered in localStorage `carot-sound`, `html.sound-off`). New interactions get a matching sound; elements with their own sound are listed in `OWN_SOUND` in SiteHeader.

**Tag**: pill, `padding: 4px 12px`, border 1.5px `--color-border-strong`, Caption.

**SideNav** (case studies, from `449:330`): sticky on desktop (`position: sticky; top: var(--space-7)`), 200px wide, items 16px apart, Body 2.
- Default: muted label, no marker.
- Hover: small **orange star** (logo orange) appears left of the label, label turns primary.
- Current (section in view, use IntersectionObserver): thin **2px grey line** left of the label, label primary.
- Clicking scrolls smoothly to the section. Top item: "Back to work".
- On mobile: hide the side nav (or turn it into a small horizontal scroller).

**SectionHeading**: eyebrow `01  PROBLEM` (Body 2 Bold, uppercase, 8% letter-spacing, muted) → headline (Heading 3) with **one key phrase in `--color-accent-orange-hover`** → optional 1–2 line intro (Body 1, muted, max-width 760px).

**ImageSlot**: rounded (radius 30) media box, `--color-bg-placeholder` until filled; images `object-fit: cover`; every image has alt text.

**QuoteBox**: border **1px `--color-accent-orange`**, radius 30, padding 24px, quotes 40px apart, each quote Sub title 2 in primary.

**Points**: grid of "bold title + one line" items (Body 1 Bold + Body 2 muted), no boxes, 32px gap, 2–4 columns, stacks on mobile.

**Footer** (`Footer.astro`, on every page): "Let's create magic together!" + resume, email icon, LinkedIn icon. Simple version for now; the planet footer is in Figma `964:3005`. Email, LinkedIn and resume links live in `src/data/contact.ts`; to update the resume, replace `public/nghi-tran-resume.pdf`.

---

## 6. Pages

### Home (`/`), Figma `706:252` (live)
- **Hello in the middle, projects around it** (built in code, not in Figma yet; Figma still shows the older 40 / 60 split). 900px and up: the intro (headline, credentials, character + hint) is centered, with 2 projects floating on each side (Fit Loop top left, A Wish from Home top right, Transfer bottom left, Camera bottom right), all visible on the first screen. On scroll the intro fades and the cards glide into a 2-column grid of all projects. Under 900: intro, then a stacked list of all projects. `prefers-reduced-motion`: no floating, intro beside a still 2-column grid. Float positions are `SPOTS` in `index.astro`.
- Headline: "Hi, I'm Nghi!" (black) / "I tinker with tech," / "learn from people, and" / "bring magic to life :)" (on phones it flows as one sentence). Figma still shows an older line. **Everything after line 1 is `--color-accent-orange-text` (#F16C00)**, from Figma "CHOOSEN FINAL". The "i" in magic is the hand-drawn wand from Figma, don't fake it with a font character.
- **The wand:** click the "i" to hold it as your cursor; letters near its star float, letters it touches drift free; any click (or Esc) puts it back and everything returns home. On phones: tap the "i", drag anywhere to move it (the page doesn't scroll and taps don't open links while holding), and a round X at the bottom puts it back. Keep this working.
- Credentials (`--color-text-faint`, grey star between): `Product Designer ★ HCI @UCSD ★ Prev AR @ Snap` (role first so recruiters see it right away; the crayon marks stay on UCSD and Snap).
- Character + hint: Figma "Home / Normal" (`772:878`) → `hello-illustration.svg` (414×301) + the crayon as its own button (`crayon.svg`, Figma `773:1008`). Hint "Grab the crayon to learn more about me :)" is real text above the arrow.
- **Crayon mode** (`src/components/CrayonMode.astro`, spec: `Crayon mode build spec.pdf`, Figma section "08 · Crayon mode prototype"): click the crayon → orange brush marks (`/crayon-underline.svg`, `/crayon-circle.svg`) draw in on the logo, "Nghi!", "magic", ":)", and both credentials. Each mark opens a note (copy from Figma components `773:1013`…`779:1245`); one at a time, closes on outside click, the same mark, or Esc. Toast once per visit, "Put the crayon back" pill (or Esc) exits. Phones: notes are a bottom sheet. The wand is off while crayon mode is on.
- All projects show on the homepage, no "more projects" button and no separate Work page. Order: Fit Loop, A Wish from Home, Transfer Resource Website, Carot's Memories Camera (these 4 float), then YOUtopia, Voice Note Drop, NAMI Website Redesign and Apple Photos Duplicates (grid only). The last two are coming soon: no `href` in `projects.ts` means the card isn't clickable (artwork: Figma `1013:6038`, `1013:6028`). Fit Loop, A Wish from Home and Transfer Resource Website open their case studies (`/work/fit-loop`, `/work/a-wish-from-home`, `/work/transfer-resource-website`); YOUtopia and Carot's Memories Camera link to their Notion pages (new tab); Voice Note Drop opens its full video in a big player (`VideoPopup.astro`, `fullVideo` in `projects.ts`).
- Nav for now: work → `/#work` (scrolls to the cards on home), play + about → Notion, resume → PDF, envelope → email.

### Work (`/work`), Figma `355:285`
- "work" heading, 2-column grid of all 8 project cards (section 7). Use **CSS grid** so cards in the same row line up.

### Case study template (`/work/[slug]`)
Same structure for all 4 (match the Figma frames in section 4):
1. Top nav (SiteHeader)
2. Body: **SideNav (left, sticky)** + main column
3. Overview: title (Heading 1), tagline (Heading 3, one orange phrase), meta line (Body 1 Bold muted, grey stars between), tags, hero media, 2–3 line summary, links (teal, no arrow)
4. Numbered sections (SectionHeading + visuals + Points), 120px apart
5. "Next project" card at the end + "Back to top"

Write each case study's content as Markdown/frontmatter. **Copy the text from the Figma frames exactly.** Anything in `[brackets]` is a placeholder Nghi still needs to fill. Leave it visible and tell her.

### About (`/about`), Figma `355:508` / `497:1939`
Intro, horizontal-scroll "journey" on desktop (vertical on mobile), what I bring, beyond design (hobbies), currently, let's connect. Follow the Figma frame.

### Play (`/play`), Figma `355:433`
Fun interactive page. Build it **last**, after everything else ships. Follow the Figma frame; ask Nghi which interaction she wants for v1 (e.g. "Let's create magic" letters that wake up when tapped, or a wand that reveals doodles).

---

## 7. Project content (cards)

| # | Title | Tags | Description | Links to |
|---|---|---|---|---|
| 1 | Fit Loop: an AR closet | Product Designer · AR & Mobile | Helps shoppers stop buying duplicates and guessing their size, with their closet in AR. | `/work/fit-loop` |
| 2 | A Wish from Home | UXUI & Visual · AR | Helps Vietnamese immigrants feel close to family during Tet, with a Snapchat lens used 58K+ times. | `/work/a-wish-from-home` |
| 3 | Transfer Resource Website | UXUI · Website redesign | Brings scattered transfer info into one place for community college students. | `/work/transfer-resource-website` |
| 4 | Carot's Memories Camera | Personal Project · Website | Turns a close friend’s birthday into a camera full of memories to explore. | `/work/carots-memories-camera` (live site: https://gabbday.netlify.app/) |
| 5 | YOUtopia | Project Manager · AR & 3D | Turns the nature around you into an AR treasure hunt where you build your own utopia. | ask Nghi (no case study yet) |
| 6 | Transfer Community Club | Leadership · Community | As president, I led 10+ events and grew CRC's transfer club to 100+ members. | ask Nghi |
| 7 | Posters & Social Media | Graphic Design · Social Media | Posters, social posts, and merch I designed for school clubs. | ask Nghi |
| 8 | Duck Class Shirt | Illustration · Character Design | A duck-themed class shirt with a character system so all 30 classmates felt represented. | ask Nghi |

Fit Loop card media: `Fit Loop card demo v2.mp4` (1104×604, loops). Use it as the card video.

Full project write-ups also live in her Notion portfolio: https://carotportfolio.notion.site/ (use only if Figma is missing something).

---

## 8. Quality bar (check before saying something is done)

- Matches the Figma frame at 1440px wide (spacing, sizes, colors, type).
- Works at 390px (phone) and 1024px (tablet): no horizontal scroll, columns stack, side nav hidden or compact.
- Accessibility: real `<a>`/`<button>`, visible focus styles, alt text on images, decorative doodles `aria-hidden`, text contrast ≥ 4.5:1 (orange text uses `--color-accent-orange-hover`), hover effects also work on keyboard focus, `prefers-reduced-motion` turns off non-essential animation.
- Performance: images WebP and lazy-loaded below the fold, videos compressed and muted, Lighthouse ≥ 90.
- No other fonts, no em dashes in copy, no placeholder lorem ipsum.

---

## 9. Build order (do these one at a time, check with Nghi after each)

1. Set up Astro project, `tokens.css`, `global.css`, Outfit font, BaseLayout.
2. Components: SiteHeader, Tag, ProjectCard, ImageSlot, SectionHeading, Points, QuoteBox, SideNav, Footer.
3. Home page.
4. Work page.
5. Case study template + Fit Loop (then the other 3).
6. About page.
7. Responsive + accessibility pass.
8. Deploy to Netlify, connect domain.
9. Play page and extra magic (only after v1 is live).

---

## 10. Deploy

1. `git init`, push to a new GitHub repo.
2. Netlify → Add new site → Import from GitHub → build command `npm run build`, publish directory `dist`.
3. Every push to `main` redeploys. Add a custom domain in Netlify settings if Nghi wants one.
