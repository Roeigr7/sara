# DESIGN.md: saralaw.co.il

Solo lawyer, Hebrew RTL, mostly older clients planning wills and enduring power of attorney, plus families.
The page's job is to get a call or a WhatsApp message. Modern, calm, readable, never flashy.

## Idea
Her logo joins the scales of justice with a peace sign, and her quote is "עושה שלום". The palette takes
olive (peace) instead of the usual law-firm navy-and-gold. One memorable moment: the topic picker at the top,
which turns "what do you need?" into a ready WhatsApp message.

## Color (tokens in `src/app/globals.css`)
| Token  | Value     | Role |
|--------|-----------|------|
| paper  | `#ffffff` | page background |
| stone  | `#f3f4f0` | quiet section background, picker panel |
| sage   | `#e5ebdd` | featured service tiles, selection |
| ink    | `#1c2a21` | text, primary buttons, dark contact section |
| olive  | `#4f6a32` | icons, value rules, hover, focus ring |
| muted  | `#56605a` | secondary text (7:1 on white) |
| line   | `#dfe3da` | borders and dividers |
| wa     | `#1a7f4b` | WhatsApp actions only |

## Type
One family: IBM Plex Sans Hebrew 400 / 500 / 600. No serif, no all caps, no labels above headings.
Body 18px / 1.7. Headings 600, tracking -0.015em, balanced wrap.
Scale: 16 · 18 · 20 · 22 · 28 · 32–42 (h2) · 44–70 (h1). Lines under ~75 characters.

## Space and shape
Content width 72rem, side padding 20px. Sections 80px mobile / 112px desktop.
Radius by hierarchy: buttons and chips fully round; tiles and panels 24px; photo 28px; inputs 12px.
No shadows except the small badge on the photo.

## Components
- Primary button: ink, white text, hover olive. WhatsApp button: wa green. Both at least 48px tall.
- Chips (topic picker): white with line border, selected = ink.
- Services: two featured sage tiles (wills, power of attorney), the rest as a divided list. Not identical cards.
- Numbers only where the content is a sequence (the 3 steps).
- Motion: none on load; only the FAQ open/close responds to the user.

## Imagery
The real office photo of Sara, rounded, no filters. Line icons, 1.6 stroke, olive.
