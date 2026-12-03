---
name: Max Nishibuchi
description: A hand-painted dawn of layered ridges and mist that a researcher's career descends through, ending at a lamp-lit cabin.
colors:
  bg: "#e2e8ec"
  surface: "#f4f6f8"
  border: "#c3ced5"
  fg: "#14241c"
  strong: "#1e3028"
  body: "#2f3f37"
  muted: "#55655d"
  link: "#2b5a44"
  accent: "#f2b24a"
  on-accent: "#1a1410"
  floor: "#1e3a2e"
  on-scene: "#f3ead7"
  on-scene-muted: "#e2d7c1"
  band-1: "#435a64"
  band-2: "#3f5a45"
  band-3: "#6b4a2e"
  sky-top: "#a9bcc6"
  sky-mid: "#d9d6c8"
  sky-low: "#efcd98"
  dusk-low: "#e8a266"
  ridge-1: "#a6b5b9"
  ridge-2: "#8398a0"
  ridge-3: "#5d7666"
  ridge-4: "#38533f"
  cabin: "#2a1d14"
  cabin-hi: "#4a3424"
  night-bg: "#17120e"
  night-surface: "#1d2a22"
  night-border: "#33402f"
  night-fg: "#f0e7d4"
  night-body: "#cec6b3"
  night-muted: "#a49f8e"
  night-link: "#f2c470"
  night-floor: "#0b130f"
  night-sky-top: "#0a1016"
typography:
  display:
    fontFamily: "Young Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(3.6rem, 9.4vw, 8.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Young Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(2.6rem, 6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Young Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(2rem, 4.4vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.08
  band-title:
    fontFamily: "Young Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 1.25
  title:
    fontFamily: "Young Serif, ui-serif, Georgia, serif"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.375
  lead:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  meta:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  blaze: "2px"
  inset: "3px"
  figure: "4px"
  cel: "6px"
  control: "6px"
  pill: "9999px"
spacing:
  gutter: "24px"
  cel-pad: "24px"
  cel-pad-wide: "28px"
  aside-pad: "20px"
  action-gap: "12px"
  section: "80px"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "48px"
  button-scene-outline:
    textColor: "{colors.on-scene}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "48px"
  button-ground-outline:
    textColor: "{colors.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "48px"
  cel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    rounded: "{rounded.cel}"
    padding: "{spacing.cel-pad}"
  aside-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    rounded: "{rounded.cel}"
    padding: "{spacing.aside-pad}"
  employer-band:
    backgroundColor: "{colors.band-1}"
    textColor: "{colors.on-scene}"
    typography: "{typography.band-title}"
    padding: "4px 32px 24px"
  nav-link:
    textColor: "{colors.strong}"
    typography: "{typography.label}"
  icon-button:
    textColor: "{colors.fg}"
    rounded: "{rounded.control}"
    size: "44px"
  footer:
    backgroundColor: "{colors.floor}"
    textColor: "{colors.on-scene-muted}"
    padding: "40px 24px"
---

# Design System: Max Nishibuchi

## Overview

**Creative North Star: "Painted Morning"**

The site is a multiplane gouache landscape. Every page opens on a painted scene of stacked mountain ridges, mist bands and paper grain, built as separate planes that drift at different speeds as the visitor scrolls. The home page descends from a dawn sky through the ridges, follows a trail of employer bands and project cels, and arrives at a lamp-lit cabin at dusk where the ways to get in touch live. Inner pages carry a short painted header band from the same world, so every page begins in the landscape and then settles onto a quiet haze-colored ground.

Content never floats on the painting. It sits either directly on the nearest, darkest plane (cream type, amber action) or on flat "cels": clear, pale mounted panels with a hairline inner border and a soft, diffuse lift. Between those two registers the page is calm and readable; the painting does the atmosphere so the text does not have to. Night mode is the same scene after dusk, not a different theme: the same token names swap to umber ground, pine cels, starlit sky and a brighter lamp.

Hierarchy comes from scale contrast, not from labels or color noise: a very large serif title card against generous, highly legible text. Motion is damped and eased, planes settle and never snap, and reduced motion shows the composed still.

**Key Characteristics:**
- Layered, hand-painted ridge planes with rough displaced edges and multiplied paper grain, drawn as build-time SVG.
- One warm light: lamp amber appears only on the primary action, the cabin windows and their glow, and current state.
- Two content registers: cream type on the painted planes, deep pine type on cels over the haze ground.
- Each employer owns a painted band color that carries its title band, trail and markers.
- Same scene at night: identical structure, night values on the same tokens.

## Colors

A cool dawn of haze, mist slate and pine greens, lit by a single lamp amber, with umber standing in for black.

### Primary
- **Lamp Amber** (accent): the scene's only warm light. Primary action fill (Email me), cabin windows and door, the lamp glow gradient, text selection tint, the nav's current-page underline, and the keyboard ring on painted scenes and at night. Same value in both modes.
- **Umber Ink** (on-accent): text on amber. Never used elsewhere as a fill.

### Secondary
- **Moss** (link): inline text links and link-like actions on cels; also the dawn focus ring. At night it becomes **Candle Gold** (night-link) so links stay distinct on pine.

### Tertiary
- **Employer Bands** (band-1 Mist Slate, band-2 Moss Band, band-3 Bark): wayfinding colors cycled in order across employers. Each band fills its employer's ragged title band, colors its dashed trail and its trail-blaze markers, and marks its entry in the jump index. Night values are darker siblings of the same three hues.

### Neutral
- **Dawn Haze** (bg): the page ground below every scene; also the color of the final mist plane, so scenes dissolve into the page. Night: **Umber Ground** (night-bg).
- **Clear Cel** (surface): the cel panel fill. Night: **Deep Pine Cel** (night-surface).
- **Mist Line** (border): cel borders, list dividers, figure frames. Night: night-border.
- **Deep Pine** (fg), **Strong Pine** (strong), **Body Pine** (body), **Lichen** (muted): text from headings to meta, strongest to softest. Night: cream (night-fg), parchment (night-body), dry grass (night-muted).
- **Forest Floor** (floor): the nearest painted plane and the footer, so the last scene runs straight into it.
- **Cream** (on-scene) and **Parchment** (on-scene-muted): text set on painted planes and on the footer and employer bands.
- **Scene paints** (sky-top, sky-mid, sky-low, dusk-low, ridge-1 to ridge-4, cabin, cabin-hi): read only by the painted scene. Ridges step from pale far mist to near pine; the dawn sky warms toward the horizon; the dusk sky (Closing) runs to a deeper apricot. At night all go to blue-black, stars fade in, and the lamp glow strengthens.

### Named Rules
**The One Lamp Rule.** Amber is the only warm active color. It marks the primary action, the lit cabin and current state, and nothing else. A second amber button in the same view, or amber used for decoration, dilutes the light the whole page walks toward.

**The Same Scene Rule.** Components use only the token names; night mode redefines values on `:root[data-theme="dark"]`. Never hard-code a dawn-only or night-only color in a component.

**The Two Registers Rule.** Text on a painted plane is cream on the darkest, shaded plane; text on the ground or a cel is pine (or cream at night). Never set body text over the bright sky or mid ridges.

## Typography

**Display Font:** Young Serif (with ui-serif, Georgia, serif)
**Body Font:** Atkinson Hyperlegible Next (with ui-sans-serif, system-ui, sans-serif)

**Character:** Young Serif is the painted title card: soft, heavy-bracketed, a little old-storybook, used at one weight. Atkinson Hyperlegible Next does all reading and labeling, chosen for legibility first, carrying weight changes (400 text, 600 labels and emphasis) where the serif cannot. Both are self-hosted.

### Hierarchy
- **Display** (400, clamp 3.6 to 8.5rem, 0.9, -0.02em): the name on the home hero only, two lines, with a soft dark text glow to separate it from the plane.
- **Page title** (400, clamp 2.6 to 4.5rem, 1): inner-page h1 on the painted header band; the Closing "Get in touch" uses the same scale (clamp 2.4 to 4.5rem).
- **Headline** (400, clamp 2 to 3.4rem, 1.08): section openers on the ground (About statement, My Experience), max about 22ch.
- **Band title** (400, clamp 1.75 to 2.6rem, 1.25): employer names in cream on their band.
- **Title** (400, 1.35 to 1.4rem, 1.375): project and publication titles inside cels; aside cards step down to 1.125rem.
- **Lead** (400, 1.2rem, 1.625): opening paragraph under an inner-page header, max 46 to 60ch.
- **Body** (400, 1.0625 to 1.125rem, 1.65 to 1.7): reading text, held to about 36em.
- **Label** (600, 1rem): nav links, buttons, roles, dates; dates and spans use tabular numerals.
- **Meta** (400, 0.875rem): venue, card label, captions, in muted.

### Named Rules
**The Title Card Rule.** Young Serif is for names and titles only, always at 400. Never set it for paragraphs, buttons or labels, and never fake a bold.

**The No Kicker Rule.** Hierarchy is carried by scale contrast between the serif and the text face. No uppercase tracked eyebrows or small labels above headings.

## Layout

A single centered column with a 72rem maximum width and a 24px side gutter at every size; painted scenes run full bleed behind it. The home hero fills the viewport (100svh, between 42rem and 66rem) with content anchored lower left on the nearest plane; inner-page headers are 21rem (25rem from the sm breakpoint) with the title anchored at the bottom; the Closing scene is 36 to 42rem with its actions at the bottom.

Below the scenes, sections open with a generous top (80 to 112px) and employer groups are separated by 80px. Timeline projects sit on a dashed trail inset 36 to 48px from the column edge; at the lg breakpoint a project with papers becomes a two-column row (cel plus a 21rem column of aside cards joined by a short dashed spur), and a project without papers splits its own cel into a 15rem title column and the text. The experience index above the trail is a 1, 2 then 3 column grid. Breakpoints are Tailwind defaults (sm 40rem for nav and header height, lg 64rem for the timeline grid); below 40rem a scene can swap in a second, phone-shaped ridge for any plane and a second cabin placement, so the composition is redrawn for portrait rather than cropped (the hero raises its far ridges and lowers the near crest on phones). Contact rows keep label, value and arrow on one line at every width (a 5.5rem label column on phones, 9rem from sm); long values wrap after "@" and "/" and never truncate.

## Elevation & Depth

Depth belongs to the painting: planes are separated by haze bands, value steps and parallax rather than blur or shadow. Interface surfaces are nearly flat. Cels carry one soft, diffuse lift (a 1px contact shadow plus a long negative-spread shadow) and an inset hairline 4px inside the border, like a mounted cel; buttons on the scene carry a low dark drop; the nav gains a hairline and soft shadow only once it turns solid.

### Shadow Vocabulary
- **Cel lift** (`0 1px 1px rgb(20 36 28 / 0.05), 0 12px 28px -14px rgb(20 36 28 / 0.32)`; night `0 1px 1px rgb(0 0 0 / 0.3), 0 14px 30px -14px rgb(0 0 0 / 0.7)`): every cel panel, together with the inset mount line.
- **Lamp drop** (`0 8px 20px -8px rgb(0 0 0 / 0.5)`): the amber primary button on painted scenes.
- **Solid bar** (`0 1px 0 border, 0 10px 24px -16px rgb(0 0 0 / 0.35)`): the nav after it leaves the hero sky.
- **Blaze tick** (`0 1px 2px rgb(0 0 0 / 0.3)`): trail-blaze markers.

### Named Rules
**The Haze Not Blur Rule.** Separate depth with mist bands, value and motion. No backdrop blur, glass panels or glow blobs.

**The Soft Lift Rule.** Shadows are diffuse and low. No hard offset shadows.

## Shapes

Two shape languages meet. The painted world is organic: ridge lines are procedural noise curves pushed through a displacement filter so every edge is ragged, pines are irregular spikes, and employer bands begin with a torn painted ridge edge rather than a straight top. The interface is gently squared: cels at 6px corners, figures at 4px, portraits and inner hover fields at 3px, trail blazes as small 2px-cornered bars tilted about 3 degrees. Buttons are the one fully round shape, full pills, so actions read as distinct from panels. Trails are dashed lines (3px) in the band color.

## Components

### Buttons
Tactile pills, few per view.
- **Shape:** full pill, 48px minimum height, 28px side padding, label weight.
- **Primary:** amber fill with umber text and the lamp drop; lifts 2px on hover. One per view, always the first action.
- **Scene outline:** 2px cream border at 70% with cream text, for secondary actions on painted planes (LinkedIn, Google Scholar); border goes solid and a 10% cream wash appears on hover.
- **Ground outline:** 2px pine border at 25% with pine text, for secondary actions on the page ground (404); border darkens to 60% on hover.
- **Focus:** 2px ring offset 3px, moss on the ground, amber on painted scenes and at night.

### Cards / Containers (Cels)
- **Corner Style:** 6px.
- **Background:** Clear Cel (Deep Pine Cel at night) with a Mist Line border and the inset mount hairline.
- **Shadow Strategy:** Cel lift (see Elevation).
- **Internal Padding:** 24px, 28px from sm; aside cards 20px; the portrait frame 8px.
- Used for timeline projects, publication entries, the contact method list (one-line rows of muted label, serif value and arrow, divided by hairlines, a faint pine wash on hover; values wrap, never truncate), the mobile menu and side cards.

### Navigation
- Fixed bar, 72rem container. Transparent over the home hero sky, turning solid ground with the solid-bar shadow after 24px of scroll; solid from the start on inner pages.
- Wordmark in Young Serif at 1.25rem; links in label weight, strong pine, with a 2px amber underline on hover and on the current page.
- Below sm: a 44px square bordered menu button opening a cel dropdown; closes on link tap, outside tap or Escape. The theme toggle is a matching 44px square showing the mode you would switch to.

### Painted Scene (signature)
A reusable multiplane scene used by the hero, inner-page headers and Closing. A sky gradient (dawn or dusk), optional stars, 4 to 5 ridge planes in ridge tones far to near, haze bands after chosen planes, a left-side shade so cream text reads, optional cabin on a mid plane, a multiplied grain overlay, and then, above the grain, an optional final mist plane and an optional ragged top-mist bank in the page color, so the scene dissolves into the ground with no value step. Any plane may carry a phone-width ridge override shown below 40rem. Planes move on scroll by depth (far moves most), settle on load on the hero only (expo out, 2.6s, nearest last) and drift with a fine pointer; nothing moves under reduced motion.

### Lit Cabin (signature)
A small log cabin standing on a ridge with amber windows, a door ajar, chimney smoke and a radial lamp glow whose strength rises at night. It is the destination of the page and appears in the hero, the Contact header and the Closing scene.

### Employer Band and Trail (signature)
Each employer opens with a band-colored block topped by a ragged painted ridge edge, carrying its name in cream band-title type and its span and location in parchment. Below, a dashed trail in the band color runs past the project cels, each with a tilted blaze marker that paints on (scaling up from its base) as the cel settles into view. Papers sit beside their project as aside cards with an Enlarge pill on figures, opening a dialog viewer.

## Do's and Don'ts

### Do:
- **Do** start every page in the painted landscape (hero, header band or closing scene) and then rest on the haze ground.
- **Do** put content on cels with the 6px corner, mount hairline and cel lift, or directly on the darkest shaded plane in cream.
- **Do** reserve lamp amber for the single primary action, the cabin light and current state.
- **Do** give each employer its band color across its title band, trail, blazes and index entry, cycling band-1 to band-3.
- **Do** use only token names in components so dawn and night both hold.
- **Do** keep motion damped and eased (expo out, scrubbed parallax) and show the composed still under reduced motion.
- **Do** use inline stroked SVG for the few functional icons (menu, theme, external link, enlarge, close).

### Don't:
- **Don't** use glow blobs, glass panels, backdrop blur or a centered name over a dark gradient.
- **Don't** add uppercase tracked eyebrows or kicker labels above headings.
- **Don't** use hard offset shadows or heavy borders on cels.
- **Don't** set Young Serif in paragraphs, buttons or labels, or at any weight other than 400.
- **Don't** place body text over the bright sky or mid ridges.
- **Don't** introduce a second warm accent or a second amber button in the same view.
