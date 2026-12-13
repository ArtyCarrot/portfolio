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

## Layout (desktop, 1440 wide)
- **Hero is split in two.** On the left are the logo, headline, credentials, and nav. It stays in place while you scroll. On the right is the column of project cards.
- Left column: starts at 88px, takes everything up to the card column
- Right column: 480px wide, with 104px from the right edge
- On tablet and mobile everything stacks: hero first, then cards full width

---

## Type

Font: **Outfit** (Google Fonts) only. Don't add other fonts. These match the text styles in Figma.

| Figma style | Size / line height | Weight | Used for |
|---|---|---|---|
| Heading 1 outfit | 62 / 80 | Bold 700 | Hero headline |
| Heading 2 | 48 / 58 | Bold 700 | Section titles |
| Heading 3 | 34 / 42 | Bold 700 | Page sub-sections |
| Sub title 1 | 28 / 32 | Bold 700 | Big card titles |
| Sub title 2 | 20 / 28 | Bold 700 | Project card titles |
| Body 1 | 18 / 28 | Regular 400 | Paragraphs |
| Body 1 Bold | 18 / 28 | SemiBold 600 | Emphasis in paragraphs |
| Body 2 | 16 / 24 | Regular 400 | Card descriptions |
| Body 2 Bold | 16 / 24 | SemiBold 600 | Buttons |
| Caption | 14 / 16 | Regular 400 | Tags, image captions |
| Meta | 24 / 32 | Light 300 | Credentials line (text/muted) |
| Nav | 24 / 32 | Regular 400 | play / about / contact (text/muted) |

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
| gray/600 | #6B6B6B |
| teal/500 | #89C2C9 |
| teal/700 | #3F7F87 |
| orange/500 | #FF842E |
| orange/700 | #D9621A |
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
| `text/muted` | gray/600 | Credentials, nav, captions |
| `text/inverse` | white | Text on black |
| `text/link` | teal/700 | Inline links |
| `border/default` | gray/200 | Dividers, input borders |
| `border/strong` | black | Outline buttons, tags |
| `icon/default` | black | Doodles, logo |
| `icon/subtle` | gray/400 | Scroll chevron |
| `icon/star` | gray/300 | Small decorative stars |
| `accent/teal` | teal/500 | Magic moments |
| `accent/orange` | orange/500 | Magic moments, highlights |
| `accent/yellow` | yellow/500 | Magic moments |
| `accent/orange-hover` | orange/700 | Hover on orange things |
| `status/error` | red/500 | Errors |

**Contrast:** teal, orange, and yellow are too light for text on white. Use them for shapes, highlights, and characters. For colored text, use `text/link` (teal/700). Black text works on all three accents.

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
- Image: 480 wide, 4:3-ish ratio (480 × 352), `radius/card`, `bg/placeholder` until there's a real image
- Below it: title (Sub title 2), then one line description (Body 2, `text/muted`), then tags
- Image → title: 16px. Title → description: 8px. Description → tags: 12px
- Hover: image lifts slightly (scale 1.02) and the cursor changes

**Tag**
- Caption text, 8px × 12px padding, `radius/pill`, 1.5px `border/strong` outline
- Gap between tags: 8px

**Button**
- At least 48px tall (easy to tap), 16px × 24px padding, `radius/pill`, Body 2 Bold
- Primary: `bg/inverse` + `text/inverse`. Secondary: `bg/page` + `border/strong` outline. Hover: orange underline or `accent/orange-hover`

**Nav link**
- Nav style, 32px apart, turns full black on hover

---

## Motion
- Hovers: 200ms, ease-out
- Doodles drawing in: 900ms, ease
- Things fading in: 400ms, slight move up (6px)
- Awake letters and characters: gentle hop loop, 1.3s
- Keep motion soft. Nothing should flash or spin

---

## Accessibility
- Text contrast at least 4.5:1 (`text/muted` #6B6B6B on white passes)
- Everything you can hover, you can also tap or click (phones can't hover)
- Every image gets alt text, and decorative doodles are hidden from screen readers
- Buttons and links are real buttons and links, so keyboard users can Tab to them
