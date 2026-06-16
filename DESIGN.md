---
name: Open Paws
description: A spirited, trustworthy donation experience for shelter care.
colors:
  forest: "#123B35"
  forest-deep: "#082723"
  coral: "#F45A3A"
  coral-deep: "#B72E18"
  sunflower: "#F6C945"
  sky: "#BDE7F2"
  mint: "#BCE8C9"
  canvas: "#F7F8F4"
  surface: "#FFFFFF"
  ink: "#102421"
  muted-ink: "#48615C"
  line: "#C9D8D3"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 7vw, 5.8rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "0"
  body:
    fontFamily: "Atkinson Hyperlegible, Verdana, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  label:
    fontFamily: "Atkinson Hyperlegible, Verdana, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  sm: "6px"
  md: "10px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "clamp(72px, 10vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
---

# Design System: Open Paws

## 1. Overview

**Creative North Star: "The Rescue Signal"**

Open Paws should feel like a clear signal cutting through a busy day: one real animal, one immediate need, and one easy way to help. The design is energetic and humane without borrowing the sentimental visual language common to nonprofit templates.

The surface uses decisive color blocks, legible type, documentary photography, and mostly flat composition. It rejects cream-paper warmth, nested cards, ornamental metrics, and effects that weaken trust at checkout.

**Key Characteristics:**
- Full-bleed animal photography with readable, high-contrast messaging
- A compact palette with distinct emotional and semantic roles
- Strong geometric display type paired with accessibility-led body type
- Flat sections, crisp dividers, and a single framed donation tool
- One cinematic hero motion moment, then restrained interaction feedback

## 2. Colors

The palette combines shelter-green credibility with coral action, sunflower optimism, and cool supporting tints.

### Primary
- **Shelter Forest:** The dominant brand field for the hero, footer, and trust moments.
- **Care Coral:** Reserved for donation actions, active focus, and urgent emphasis.

### Secondary
- **Sunflower Proof:** Highlights selected amounts and positive evidence.
- **Kennel Sky:** Separates factual or informational sections.
- **Recovery Mint:** Marks positive state and monthly commitment.

### Neutral
- **Clean Canvas:** The page background; neutral rather than cream.
- **Clear Surface:** The donation form and input background.
- **Deep Ink:** Primary text and structural strokes.
- **Quiet Ink:** Supporting text that still meets WCAG AA.
- **Soft Line:** Dividers and inactive controls.

**The Action Color Rule.** Coral belongs to actions and urgent emphasis, never broad decoration.

## 3. Typography

**Display Font:** Bricolage Grotesque (with Arial Narrow fallback)
**Body Font:** Atkinson Hyperlegible (with Verdana fallback)

**Character:** Bricolage feels poster-like and spirited; Atkinson keeps donation details exceptionally legible. The contrast is intentional and domain-specific.

### Hierarchy
- **Display** (800, fluid up to 5.8rem, 0.92): Hero statements only.
- **Headline** (700-800, fluid up to 4rem, 0.98): Section promises and result pages.
- **Title** (700, 1.25-1.5rem, 1.2): Form groups and proof points.
- **Body** (400, 1rem-1.125rem, 1.6): Explanations capped near 68ch.
- **Label** (700, 0.875rem, 0.06em, uppercase): Short navigational or status labels only.

**The Plain Body Rule.** Decorative type never appears in form instructions, errors, or security copy.

## 4. Elevation

The system is flat by default. Depth comes from full-color bands, image layering, and crisp borders. The donation tool may use a short hard offset on large screens, but never a wide soft shadow paired with a hairline border.

**The Payment Calm Rule.** The form is the quietest surface on the page.

## 5. Components

### Buttons
- **Shape:** Full pill for commands only.
- **Primary:** Care Coral with white text and a short press response.
- **Hover / Focus:** Darker coral on hover; a visible sunflower focus ring.
- **Secondary:** Transparent or white with a full forest perimeter.

### Chips
- **Style:** Amount and frequency controls use full-perimeter borders.
- **State:** Selected choices use Sunflower Proof or Recovery Mint plus a check glyph.

### Cards / Containers
- **Corner Style:** Restrained curves (10px maximum for framed tools).
- **Background:** Clear Surface.
- **Shadow Strategy:** Flat by default; no decorative ambient shadows.
- **Border:** One crisp Deep Ink perimeter where framing is functionally useful.
- **Internal Padding:** 24-32px.

### Inputs / Fields
- **Style:** White field, Soft Line stroke, 6px corners.
- **Focus:** Forest border and Sunflower outer ring.
- **Error / Disabled:** Error text is specific and adjacent; disabled actions remain readable.

### Navigation
- Overlay navigation uses light text above the hero image. Mobile keeps the brand and direct Donate action, removing nonessential links.

### Donation Receipt
- A live amount summary at the top of the form keeps the donor's current commitment visible without repeating the entire form.

## 6. Do's and Don'ts

### Do:
- **Do** lead with one full-bleed animal photograph.
- **Do** use Care Coral only for actions and urgent emphasis.
- **Do** keep body copy at or above 16px with AA contrast.
- **Do** use flat bands and dividers to group related information.
- **Do** keep payment decisions within four visible options per group.

### Don't:
- **Don't** use generic nonprofit templates or editorial-serifs as instant warmth.
- **Don't** use cream-paper backgrounds, nested cards, or oversized decorative metrics.
- **Don't** use weak gray text, clipped overlays, or gray text on colored backgrounds.
- **Don't** pair a 1px border with a wide soft shadow.
- **Don't** add playful effects that compete with payment trust.
