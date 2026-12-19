# DESIGN.md: Nghi's Portfolio

How the site looks and feels. When building, always use the values in this file. Don't invent new sizes, colors, or spacing.

## Vibe
- People first, magic second :D
- Clean and white, with hand-drawn details (sketchy strokes, little stars) that make it feel human
- Interactions feel like small surprises: things draw in, wake up, or come to life
- Lots of breathing room. When in doubt, add space, not stuff

---

## Spacing (8pt system)

Every margin, padding, and gap uses one of these. No in-between numbers.

| Token (Figma: space/1...) | Value | Use it for |
|---|---|---|
| `space-1` | 4px | Tiny nudges (icon next to text) |
| `space-2` | 8px | Inside small things (tag padding, gap between icon + label) |
| `space-3` | 12px | Gap between items in a row (credential items, tags) |
| `space-4` | 16px | Padding inside buttons and small cards |
| `space-5` | 24px | Gap between related elements (title → description) |
| `space-6` | 32px | Gap between groups inside a section, nav link gap |
| `space-7` | 40px | Headline → credentials line |
| `space-8` | 56px | Gap between project cards |
| `space-9` | 80px | Logo → headline, space above a section title |
| `space-10` | 120px | Between big homepage sections |

### Quick rules
- **Closer = more related.** Things that belong together get small gaps (8–24). Different groups get big gaps (56–120).
- **Inside < outside.** Padding inside a card is always smaller than the gap between cards.
- **Sections breathe.** Use 120px between homepage sections on desktop and 80px on mobile.

### Page margins
| Screen | Side margin |
|---|---|
| Desktop (1440) | 88px |
| Laptop (1024–1439) | 56px |
| Tablet (768–1023) | 40px |
| Mobile (< 768) | 24px |

---

## Layout (homepage, live on carot.work)
Figma: "Home — Desktop (LIVE, matches carot.work)" on the DESIGN page.

- **Header:** thin bar, 64px tall (48px content + 8px top and bottom). Small carrot (18×36) + "carot" wordmark on the left, nav on the right. Sticky; a 1px `border/default` line appears once you scroll.
- **Split 40 / 60.** Content is 1297px wide, centered.
  - 1440 and up: hello column takes the rest (~497px), cards are 680px wide, 120px (`space-10`) between them.
  - 1024 to 1439: hello 2 parts, cards 3 parts, 56px gap.
- **Hello column** (headline, credentials, character + note) is centered vertically in the screen below the header, and stays put while the cards scroll.
- **Tablet and phone (under 1024):** everything stacks and is centered: hello first, then cards (max 640px wide).
- Project order: A Wish from Home, Fit Loop, Transfer Resource Website, Carot's Memories Camera.

---

## Type

Font: **Outfit** (Google Fonts) only. Don't add other fonts. These match the text styles in Figma.

| Figma style | Size / line height | Weight | Used for |
|---|---|---|---|
| Heading 1 outfit | 62 / 80 | Bold 700 | Case study titles. Homepage headline is 44 / 55 at 1440 (scales down to 32 on laptops) so it fits the 40% column |
| Heading 2 | 48 / 58 | Bold 700 | Section titles |
| Heading 3 | 34 / 42 | Bold 700 | Page sub-sections |
| Sub title 1 | 28 / 32 | Bold 700 | Big card titles |
| Sub title 2 | 20 / 28 | Bold 700 | Project card titles |
| Body 1 | 18 / 28 | Regular 400 | Paragraphs |
| Body 1 Bold | 18 / 28 | SemiBold 600 | Emphasis in paragraphs |
| Body 2 | 16 / 24 | Regular 400 | Card descriptions |
| Body 2 Bold | 16 / 24 | SemiBold 600 | Buttons |
| Caption | 14 / 16 | Regular 400 | Tags, image captions |
| Credentials | 18 / 28 | SemiBold 600 | Homepage credentials line (`text/faint`), 16 / 24 on phones |
| Nav | 20 / 32 | Regular 400 | work / play / about / contact (black at 60%) |
| Wordmark | 18 / 24 | Light 300 | "carot" next to the logo (`accent/orange-text`). Light so it matches the carrot's line weight. Hidden on phones |
| Note | 14 / 20 | Regular 400 | The "psst" note by the character (`text/note`) |

On mobile, Heading 1 drops to 40 / 48 and Heading 2 to 32 / 40.

---

## Color

Brand colors come from the Nghi logo: black, orange, teal, and yellow. In Figma these are variables. Use the **Color** collection; the Primitives are hidden on purpose.

**Primitives**
| Name | Hex |
|---|---|
| white | #FFFFFF |
| black | #111111 |
| gray/50 | #F8F8F8 |
| gray/100 | #EEEEEE |
| gray/200 | #E5E5E5 |
| gray/300 | #D9D9D9 |
| gray/400 | #B4B4B4 |
| gray/500 | #767676 |
| gray/600 | #6B6B6B |
| gray/700 | #555555 |
| teal/500 | #89C2C9 |
| teal/700 | #3F7F87 |
| orange/500 | #FF842E |
| orange/600 | #F16C00 |
| orange/700 | #D9621A |
| yellow/100 | #FEF0D4 |
| yellow/500 | #FCAA1B |
| red/500 | #D74053 |

**Semantic tokens (use these)**
| Token | Points to | Use |
|---|---|---|
| `bg/page` | white | Page background |
| `bg/surface` | gray/50 | Soft section backgrounds |
| `bg/placeholder` | gray/100 | Empty image / card placeholder |
| `bg/inverse` | black | Primary buttons |
| `text/primary` | black | Main text |
| `text/muted` | gray/600 | Card descriptions, tags, captions |
| `text/faint` | gray/500 | Credentials line (lightest grey that passes 4.5:1) |
| `text/note` | gray/700 | The "psst" note |
| `text/inverse` | white | Text on black |
| `text/link` | teal/700 | Inline links |
| `border/default` | gray/200 | Dividers, input borders |
| `border/strong` | black | Outline buttons, tags |
| `icon/default` | black | Doodles, logo |
| `icon/subtle` | gray/400 | Scroll chevron |
| `icon/star` | gray/300 | Small decorative stars |
| `accent/teal` | teal/500 | Magic moments |
| `accent/orange` | orange/500 | Logo strokes, crayon, borders. Not for text |
| `accent/orange-text` | orange/600 | Homepage headline lines 2–3, the wand, the "carot" wordmark. 3.05:1, so big text only |
| `accent/yellow` | yellow/500 | Hover outline on cards and the "more projects" button |
| `accent/orange-hover` | orange/700 | Orange text in case studies (passes 4.5:1) |
| `status/error` | red/500 | Errors |

**Contrast:** teal, orange/500 and yellow are too light for text on white. Use them for shapes, outlines and characters. `accent/orange-text` (#F16C00) is OK only for big bold text (the homepage headline, 3.05:1). For small colored text, use `text/link` (teal/700) or `accent/orange-hover`. Black text works on all three accents.

---

## Shapes
| Token | Value | Use |
|---|---|---|
| `radius/card` | 30px | Project cards, big images |
| `radius/md` | 12px | Inputs, small cards |
| `radius/pill` | 999px | Buttons, tags |

Hand-drawn strokes: black, rounded caps, 2.5–3px.

---

## Components

**Project card**
- Media: ratio 552 × 302, `radius/card`, soft inner shadow, `bg/placeholder` (or the project color) behind it. Videos play only on hover / focus (on phones, while on screen)
- Below it: title (Sub title 2) with the 2 tags on the same row, then the description (Body 2, `text/muted`)
- Whole card is one link. Hover / focus: 5px `accent/yellow` outline and a springy flex (scale 1.025, 450ms overshoot curve)

**Hello character**
- Figma component "Group 33" (DESIGN page), exported as `src/assets/doodles/hello-illustration.svg` (503 × 366 box, note text removed)
- 400px wide on desktop (320 on short laptop screens, 340 when stacked)
- The note is real text placed above the arrow, and moves above her hair on phones
- The crayon in her hand is a button that starts **crayon mode** (see CLAUDE.md, Home)

**Header**
- See Layout. On phones the links move into a 3-line menu button: a small white box (`radius/md`, `border/default`, soft shadow) drops down under it. Closes on X, tap outside, Esc, or picking a link

**Tag**
- Caption text, 8px × 12px padding, `radius/pill`, 1.5px `border/strong` outline
- Gap between tags: 8px

**"more projects" button**
- Text link style, 20 / 32. Hover / focus: 3px `accent/yellow` pill outline + springy flex (scale 1.06)

**Button**
- At least 48px tall (easy to tap), 16px × 24px padding, `radius/pill`, Body 2 Bold
- Primary: `bg/inverse` + `text/inverse`. Secondary: `bg/page` + `border/strong` outline. Hover: orange underline or `accent/orange-hover`

**Nav link**
- Nav style, 32px apart, black at 60%; full black on hover / focus / current page

---

## Motion
- Hovers: 200ms, ease-out. Card and button "flex": 450ms `cubic-bezier(0.34, 1.56, 0.64, 1)`
- The wand: click the "i" in magic to hold it; letters near the star float, letters it touches drift free; any click puts it back
- Doodles drawing in: 900ms, ease
- Things fading in: 400ms, slight move up (6px)
- Awake letters and characters: gentle hop loop, 1.3s
- Keep motion soft. Nothing should flash or spin

---

## Accessibility
- Text contrast at least 4.5:1 (`text/muted` #6B6B6B and `text/faint` #767676 on white pass). Big bold headline text needs 3:1 (`accent/orange-text` passes at 3.05:1)
- `prefers-reduced-motion` turns off the flex, the wiggle, the floating letters and the menu animation
- Everything you can hover, you can also tap or click (phones can't hover)
- Every image gets alt text, and decorative doodles are hidden from screen readers
- Buttons and links are real buttons and links, so keyboard users can Tab to them
