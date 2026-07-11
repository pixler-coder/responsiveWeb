# BRUT.NAV — Red Glass-Brutalist Navigation

> A scroll-aware navigation system that fuses **Apple's frosted-glass translucency** with the **uncompromising rawness of web brutalism**. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies.

---

## ✦ Design Philosophy

BRUT.NAV is built on intentional contradiction:

| Layer | Influence | Expression |
|---|---|---|
| **Glass** | Apple glassmorphism | `backdrop-filter: blur(16px)`, semi-transparent backgrounds, content flowing underneath |
| **Brutalism** | Raw web brutalism | Thick `4px` black borders, hard drop-shadows with zero blur, no rounded corners |
| **Red Signal** | Pure `#E60000` | Used sparingly but aggressively — active states, hover inversions, CTA buttons, focus outlines |

The palette is deliberately constrained to **black**, **white**, and **red** — nothing else.

---

## ✦ Features

### Navbar
- **Fixed position** — pinned to the viewport, always accessible
- **Frosted glass base** — `backdrop-filter: blur(16px)` with translucent white background
- **Scroll-aware state change** — after scrolling past `50px`, the navbar hardens: background opacity increases, a brutal `8px 8px 0px` drop-shadow appears
- **Snap hover inversion** — links instantly flip to solid black background with red text (`step-end` timing)
- **Active section tracking** — red underline bar follows the currently visible section
- **CTA button** — red background with brutalist shadow, hover lifts with red offset shadow

### Mobile (< 768px)
- **Thick red hamburger toggle** — `48px` square, black-bordered, red background
- **Full-viewport glass overlay** — slide-in menu with `blur(24px)` frosted backdrop
- **Animated X state** — hamburger lines rotate into an X
- **Body scroll lock** — prevents background scrolling when menu is open

### Accessibility
- Full **keyboard navigation** — Arrow keys, Home, End cycle through nav links
- **WCAG AA contrast ratios** throughout
- `4px dashed red` **focus-visible outlines** that maintain the brutalist aesthetic
- Proper ARIA attributes: `role="menubar"`, `aria-expanded`, `aria-controls`, `aria-label`
- **Escape key** closes the mobile menu and returns focus to the hamburger

### Scroll Reveal
- Elements animate in with `translateY(24px)` → `0` using **IntersectionObserver**
- Staggered delays (`0.07s` per sibling) for cascading entrance effects
- Graceful fallback for browsers without IntersectionObserver support

### Smooth Scrolling
- All `#` anchor links scroll smoothly with navbar height offset
- `scroll-padding-top` set via CSS for native scroll-snap alignment
- History state updated via `pushState` for proper back-button behavior

---

## ✦ Page Sections

| # | Section | Description |
|---|---|---|
| — | **Hero** | Full-viewport intro with grid-line background, noise texture, decorative red blocks, animated headline, and scroll cue |
| 001 | **Manifesto** | Dark section with 3-column card grid explaining the Glass / Brutalism / Red design pillars |
| 002 | **Features** | 6 feature cards on a light background — Fixed Position, Frosted Glass, Scroll-Aware, Hover Inversion, Brutalist Mobile, Accessible |
| 003 | **Showcase** | Asymmetric grid with a live mini-nav demo showing glass→brutal state transition |
| 004 | **Voices** | Dark testimonial section with 3 blockquote cards, avatars with initials |
| 005 | **Contact** | Form with name, email, and message fields — brutalist inputs with red focus shadows and simulated submission feedback |

---

## ✦ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic structure with ARIA roles |
| **Vanilla CSS** | Design system with CSS custom properties (tokens), no preprocessors |
| **Vanilla JavaScript** | IIFE-wrapped, rAF-throttled scroll handling, IntersectionObserver |
| **Google Fonts** | [Inter](https://fonts.google.com/specimen/Inter) (headings) + [Space Mono](https://fonts.google.com/specimen/Space+Mono) (body/mono) |

**Zero dependencies. Zero build tools. Zero frameworks.**

---

## ✦ Project Structure

```
responsiveWeb/
├── index.html      # Page structure and semantic markup
├── styles.css      # Design system tokens, components, responsive breakpoints
├── script.js       # Scroll handling, hamburger, keyboard nav, reveal, form
└── README.md       # This file
```

---

## ✦ Getting Started

1. **Clone or download** the project
2. **Open `index.html`** in any modern browser — no build step required

```bash
# Or serve locally with any static server
npx -y serve .
```

---

## ✦ Design Tokens

All styling is driven by CSS custom properties defined in `:root`. Key tokens:

```css
/* Palette */
--black:    #000000;
--white:    #FFFFFF;
--red:      #E60000;

/* Glass */
--glass-bg:         rgba(255, 255, 255, 0.40);   /* default */
--glass-bg-scroll:  rgba(255, 255, 255, 0.85);   /* scrolled */
--glass-blur:       16px;

/* Brutalist Shadows (zero blur) */
--shadow-sm:   4px  4px  0px  var(--black);
--shadow-md:   6px  6px  0px  var(--black);
--shadow-lg:   8px  8px  0px  var(--black);
--shadow-red:  6px  6px  0px  var(--red);

/* Borders */
--border-thick:  4px solid var(--black);
--border-thin:   2px solid var(--black);
--border-red:    4px solid var(--red);
```

Override these in `:root` to reskin the entire system.

---

## ✦ Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| **> 1024px** | Full desktop — 3-column grids, inline nav links |
| **769px – 1024px** | Tablet — 2-column feature/testimonial grids, 3-column manifesto |
| **≤ 768px** | Mobile — single-column stacking, hamburger menu, glass overlay |

---

## ✦ Browser Support

- Chrome / Edge 76+
- Firefox 103+
- Safari 14+ (with `-webkit-backdrop-filter`)
- Mobile Safari & Chrome on iOS/Android

> **Note:** `backdrop-filter` requires a Chromium 76+, Firefox 103+, or Safari 14+ browser. Older browsers will see a solid fallback background.

---
## ✦ webLink
[text](https://brutnev.netlify.app/)

---
## ✦ License

© 2026 BRUT.NAV — RAW BY DESIGN
