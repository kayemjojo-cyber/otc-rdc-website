# OTC design system (round 16)

One brand across Accueil, Expérience OTC and Logiciels. If a section breaks a rule below, the section is wrong, not the rule.

## 1. Type

| Role | Family | Size desktop | Size mobile (<768px) | Line height |
|---|---|---|---|---|
| H1 | Instrument Serif, roman | 64–88px (`clamp(64px, 6.2vw, 88px)`) | 46px | 1.0 |
| H2 | Instrument Serif, roman | 44–56px (`clamp(44px, 4.2vw, 56px)`) | 36px | 1.05 |
| Emphasis inside H1/H2 | Instrument Serif, *italic* | same | same | same |
| H3 | Inter 600 | 22px | 20px | 1.25 |
| Lead | Inter 400 | 20px | 18px | 1.5 |
| Body | Inter 400 | 17px | 17px | 1.6 |
| UI, labels, captions | Inter 500 | 15px | 15px | 1.4 |
| Small print | Inter 400 | 14px | 14px | 1.45 |

- Two families only. Instrument Serif comes in a single weight, so its "two weights" are roman and italic.
- Inter is self-hosted (variable, latin + latin-ext). Chinese falls back to the system CJK sans font.
- No monospace. No condensed capitals. No letter-spaced uppercase. No `// 0X` numbering.
- Section label: at most one short label in sentence case above an H2 (Inter 500, 15px, accent colour), or none at all. Never two stacked labels.
- Running text is at most 68ch wide.

## 2. Colour

Neutrals:
- `--paper` #F4F0E8 (background)
- `--ink` #0E1420 (background and text)
- `--ink-2` #4D5260 for muted text on paper (6.9:1)
- `--paper-2` #B4B8C2 for muted text on ink (9.3:1)
- `--line` rgba(14,20,32,.14) for lines on paper
- `--line-d` rgba(244,240,232,.16) for lines on ink

Brand palette: the eight service worlds. Use the deep value as a band or fill, and the tint for accents on ink.

| World | Deep (fill) | Text on deep | Tint (on ink) |
|---|---|---|---|
| Vidéosurveillance · VIDÉO | #1D3A8A | #FFFFFF (10.4:1) | #9DB4FF |
| Contrôle d'accès · ACCÈS | #0D5640 | #FFFFFF (8.7:1) | #6FD3A8 |
| Clôture électrique · PÉRIMÈTRE | #8F4A0C | #FFFFFF (6.7:1) | #F0A65A |
| Alarmes et incendie · ALARME (signal red) | #8E1B1B | #FFFFFF (9.0:1) | #FF8F86 |
| Réseaux et fibre · RÉSEAU | #0B525C | #FFFFFF (8.8:1) | #5FD0DC |
| Internet satellite · SATELLITE | #D6C49C | #0E1420 (10.7:1) | #D6C49C |
| GPS | #7A5C10 | #FFFFFF (6.2:1) | #E0BD5C |
| Téléphonie IP · VOIX | #2D3946 | #FFFFFF (11.8:1) | #B7C3D1 |

- Text on colour always passes AA. Sand (satellite) takes ink text. Every other world takes white text.
- There are no gradients, glows or neon. The only gradients allowed are the software app icons.
- The signal red (#8E1B1B) is reserved for the main call to action: the CTA band and the WhatsApp action.

## 3. Layout

- Full-bleed horizontal bands. Each band is one of: paper, ink, or one service colour.
- Two touching bands never share a surface, except Partenaires → À propos, which are both paper by brief and are separated by a hairline.
- There is no background behind bands: no night sky, stars, WebGL world, dome, or painted fallback. Nothing floats over a scene.
- Grid: 12 columns, 24px gutter, content at most 1240px wide, page margin 32px (20px under 768px).
- Vertical rhythm: 136px band padding on desktop, 120px at 1024px, 80px on mobile. Heading to content: 56px (40px mobile).

Accueil, in order (round 16):
1. Hero (world colour)
2. Nos services (paper)
3. Votre site, protégé couche par couche (ink, layered overview teaser)
4. Réalisations (paper; pinned horizontal gallery on desktop)
5. SÉCURITÉ text mask (ink: the giant word is filled with a real OTC photo that pans on scroll)
6. Partenaires et marques (paper; brands run as a slow marquee with a pause button)
7. En action (ink: background-video slot and scroll-scrubbed image-sequence slot, real photos as posters)
8. À propos (paper)
9. Pourquoi OTC (emerald; pinned on desktop, the 4 values appear one by one)
10. Ce que nous faisons (ink, tabs)
11. Équipe (cobalt)
12. CTA "Parlons de votre site." (signal red)
13. Footer (ink)

Logiciels: an intro (ink), then one band per product in its app-icon colour (deep), then "sur mesure" (paper), then the footer.

Expérience: the layered site overview "Dites-nous ce que vous protégez" (ink; pinned on desktop at least 760px tall, each scroll step adds a layer; tap-through on mobile), then:
- Diagnostic (paper)
- Concevez votre installation (ink frame, with a paper plan inside)
- Visite (paper: each real photo large, up to 70vh, slow Ken Burns, pins kept inside the frame)
- Repérez l'intrus (ink, the night-vision console needs a dark band)
- Calculateur (paper)
- the footer

## 4. Components

- **Button:** pill, 52px high, 0 28px padding, Inter 600 16px. It comes in two variants:
  - solid: a fill of ink, white or a world colour
  - outline: a 1.5px currentColor border, transparent

  There are no other button shapes. Icon-only controls are 44px circles.
- **Card radius:** 20px, for cards, photos, the plan canvas and tiles. Form controls use 12px.
- **Photo treatment:** a rounded 20px rectangle, everywhere, including in the hero. Cut-outs (transparent PNG/WebP) stand on the band with no frame. Photos are never upscaled: each is shown at most at its native width.
- **Icons:** Lucide (ISC licence), outline, 1.5px stroke, currentColor, 24px (32px in value and sector tiles). They are used for services, values, contact and sectors. Emoji appear only in the five software app icons and the "sur mesure" icon.
- **Logos:** official files only, shown monochrome ink on paper at equal optical size (height adjusted per mark), in original colours on hover and focus, with clear space of at least half the mark's height. Brands with no official file available are written in plain text and never redrawn.
- **Tabs:** text buttons on a hairline. The active tab has a 2px underline in the band's accent colour. Tabs are keyboard operable (arrow keys).
- **Forms:**
  - Inputs are 52px high with a 12px radius and a 1.5px line.
  - Labels sit above, in Inter 500 15px.
  - Checkboxes and radios are styled as outline pills (52px solid/outline language).
- **Unknown facts:** never printed. A field with no value (place, year, client logo) is hidden. Placeholders are kept in the code only.

## 5. Motion (round 16)

Stack: GSAP 3 + ScrollTrigger + SplitText, and Lenis smooth scroll on desktop only (1025px and wider, fine pointer). Phones keep native scroll and load the motion layer on the first scroll or touch. Local copies of the libraries in js/vendor/ are used if the CDN fails.

- **Hero worlds:** autoplay 5.5 s per world, looping, no pause on hover, no arrows. A thin progress line (8 segments, the active one fills) and one small pause/play button at its left (WCAG 2.2.2). Pause only when the tab is hidden, while dragging/swiping (resumes 6 s later), with the button, or with reduced motion. Transition: colour field wipes in from the right (0.8 s), giant word reveals by characters from a mask (40 ms stagger), headline lines slide up from a mask, photo scales 0.92 → 1, slight mouse parallax.
- **Headings:** every H1/H2 reveals by lines from a mask, once, when it enters the viewport.
- **Photos:** clip-path wipe left to right (1.1 s), once.
- **Tiles:** Nos services tiles lift on hover; the photo zooms to 1.06.
- **Pinned scenes (desktop only):** Réalisations horizontal gallery, Pourquoi OTC values, Expérience layered overview.
- **Marquee:** partner brands, slow, pauses on focus and with its button.
- **Visite:** slow Ken Burns (scale 1 → 1.06 over 12 s).
- Nothing bounces or springs.
- `prefers-reduced-motion`: the motion layer is not loaded at all; everything is static, the hero does not advance, the marquee does not move, all 5 layers are shown.

## 5b. Video (see VIDEO.md)

Video slots show the real photo as poster until OTC supplies its own footage. No AI or stock footage. Videos are muted, looping, inline, lazy, WebM then MP4, never for reduced motion or data saver.

## 6. Content rules (unchanged from earlier rounds)

- French is the default on every first visit. EN, SW, ZH and PT are machine translations, noted in code only.
- Facts come from otc-rdc.com and the 2025 company profile only. Clients, figures and testimonials are never invented.
- Real photos only. Nothing generated by AI. Cut-outs are made locally and checked at 100%.
- WCAG AA contrast, full keyboard use, visible focus (a 2px outline in the accent colour, 3px offset).
