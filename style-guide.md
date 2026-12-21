# CFS Website — UI Style Guide

This guide describes the CrossFit Fitness Studio website. The stylesheet is the source of truth if a value changes.

## Brand colors

| Role | Value | Use |
| --- | --- | --- |
| Graphite background | `#0b0d11` | Main page background |
| Raised panel | `#141820` | Layered cards and controls |
| Main text | `#f8f7f4` | Headings and primary copy |
| Muted text | `#b2b7c0` | Supporting copy |
| Coral accent | `#f15a40` | Configurable primary accent in `assets/js/config.js` |
| Warm metal | `#dfb779` | Small secondary highlights |

The visual finish uses restrained gradients, fine borders, translucent overlays, and soft shadows. Photography stays natural; images and backgrounds do not receive a glow effect.

## Typography

- **Headlines and display text:** Oswald, with an Impact/Arial fallback. Headlines are uppercase, tightly spaced, and fluidly sized with `clamp()`.
- **Body and interface:** Manrope, with an Arial fallback.
- **Small labels:** Space Mono for selected category and detail labels.
- The web fonts load from Google Fonts. System fallbacks keep the page readable if the font service is unavailable.

## Layout and image treatment

- Content width is capped at 1160 px, expanding to 1440 px on screens at least 1600 px wide.
- Main spacing uses fluid padding; cards use grid layouts that collapse as the viewport narrows.
- Breakpoints in the main stylesheet: 950 px, 700 px, 430 px, and 1600 px.
- The gallery uses responsive columns and keeps each source image's natural proportions. Service cards use consistent image frames. The comparison slider uses a consistent 2:3 portrait frame.
- The hero uses a landscape background image with a dark readability overlay and a mobile-specific position adjustment.

## Motion and interaction

- A brief CFS intro, scroll reveals, a progress bar, ticker, active navigation state, and selected hover/focus responses add movement.
- Animation is reduced or removed when the visitor enables `prefers-reduced-motion`.
- The site keeps motion restrained and removes animation for visitors who prefer reduced motion.

## Editing the system

- Change the accent in `assets/js/config.js` (`accent`).
- Change fonts, colors, spacing, responsive behavior, and animation in `assets/css/style.css` and `assets/css/typography.css`.
- The page markup and fixed section copy are in `index.html`.
