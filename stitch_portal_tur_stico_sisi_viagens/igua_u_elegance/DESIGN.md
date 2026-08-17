---
name: Iguaçu Elegance
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#554244'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#887274'
  outline-variant: '#dbc0c2'
  surface-tint: '#9f3d51'
  primary: '#6d162c'
  on-primary: '#ffffff'
  primary-container: '#8b2e42'
  on-primary-container: '#ffaab6'
  inverse-primary: '#ffb2bc'
  secondary: '#74575c'
  on-secondary: '#ffffff'
  secondary-container: '#fdd6dc'
  on-secondary-container: '#785b60'
  tertiary: '#5a2931'
  on-tertiary: '#ffffff'
  tertiary-container: '#753f47'
  on-tertiary-container: '#f6aeb6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9dd'
  primary-fixed-dim: '#ffb2bc'
  on-primary-fixed: '#400012'
  on-primary-fixed-variant: '#80253a'
  secondary-fixed: '#ffd9df'
  secondary-fixed-dim: '#e2bdc3'
  on-secondary-fixed: '#2a151a'
  on-secondary-fixed-variant: '#5a4045'
  tertiary-fixed: '#ffd9dd'
  tertiary-fixed-dim: '#fcb3bc'
  on-tertiary-fixed: '#360d15'
  on-tertiary-fixed-variant: '#6b373f'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.2'
spacing:
  margin-desktop: 64px
  margin-mobile: 20px
  gutter: 24px
  section-gap: 120px
  card-gap: 2px
---

## Brand & Style

The brand personality is sophisticated yet welcoming, designed to appeal to travelers seeking curated experiences in Foz do Iguaçu. It balances the raw power of nature with the refinement of professional tourism.

The design style is **Minimalism with High-Contrast / Bold typography**, drawing inspiration from high-end editorial layouts. The interface acts as a silent frame for breathtaking, full-bleed photography. It avoids clutter, using generous whitespace and precise alignment to create a sense of calm and luxury. Visual depth is achieved through layering text over high-quality imagery rather than through artificial shadows or effects.

## Colors

The palette is derived from the brand's heritage colors. The primary **Wine** (#8B2E42) is used for key actions and brand identifiers, while the **Soft Rose** (#F7D1D7) serves as a gentle alternative background to pure white, adding warmth and a premium feel. 

**Dark Wine** (#4A1C24) provides depth for text and borders where pure black would be too harsh. The **Neutral** tone is a softened black, ensuring high legibility for body copy. In many sections, the "color" is provided by the photography itself, with the UI elements appearing in white or semi-transparent overlays to maintain focus on the destination.

## Typography

The typography strategy focuses on a "modern technical" aesthetic. **Hanken Grotesk** is the workhorse, providing a clean, sharp, and highly legible sans-serif experience that feels more contemporary than traditional humanist fonts. For headlines, tight tracking and large scales create an impactful, editorial look.

**JetBrains Mono** is used sparingly for labels, tags, and navigation elements. This monospaced choice introduces a "catalog" or "itinerary" feel, suggesting precision and detail in the travel planning process. 

On mobile, display sizes scale down aggressively to ensure headlines remain impactful without causing excessive scrolling.

## Layout & Spacing

This design system uses a **Fluid Grid** model with extreme margins to create a high-end, spacious feel. 
- **Desktop:** A 12-column grid with 64px outer margins. Sections are separated by large 120px vertical gaps to allow each attraction to "breathe."
- **Mobile:** A 4-column grid with 20px margins. 

The layout relies on a "tight-edge" philosophy for content cards. Inspired by the reference images, cards for tours and packages use minimal internal spacing (2px gaps) to form a cohesive visual block, while the overall section maintains wide external breathing room.

## Elevation & Depth

To maintain a clean and modern aesthetic, the design system avoids traditional box shadows. Depth is communicated through:
- **Tonal Layering:** Using the Soft Rose and White surfaces to define different content areas.
- **Micro-Borders:** Hairline borders (1px) in Dark Wine or Light Gray are used to separate cards in a grid, mimicking a physical print layout.
- **Text Overlays:** Placing white text over darkened image backgrounds or using semi-transparent wine-colored overlays for hover states.
- **Flat Surface Stacking:** Elements like navigation bars are pinned to the top with a subtle backdrop-blur (glassmorphism) rather than a shadow, keeping the interface light.

## Shapes

The design system adopts a **Sharp (0)** roundedness profile. All buttons, image containers, and cards feature 90-degree corners. This reinforces the "architectural" and "editorial" feel of the brand, moving away from casual, rounded consumer apps towards a more professional and structured tourism service. 

This sharpness is balanced by the organic shapes found in the photography of the waterfalls and forests.

## Components

### Navigation
The header is split into three zones: primary categories (left), logo (center), and utility/search (right). Links are in `label-caps` for a technical, organized look.

### Buttons
Buttons are rectangular with zero border-radius. 
- **Primary:** Wine background with White text.
- **Secondary:** Transparent with a 1px Wine border.
- **Label:** `label-caps` for all button text.

### Content Cards
Following the reference style, cards feature full-bleed imagery with text labels placed immediately below or as a minimal overlay. In "Shop" or "Packages" sections, cards are joined with a 2px gutter to create a unified mosaic of destinations.

### Input Fields
Underlined rather than boxed, with labels placed above in a smaller mono font. This minimizes visual noise on search forms.

### Chips & Tags
Small, sharp-edged boxes with `label-caps` text, used to categorize tours (e.g., "ADVENTURE," "NATURE," "FAMILY").