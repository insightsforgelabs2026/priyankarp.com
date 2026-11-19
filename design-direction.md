# Design Direction (binding for all coders this round)

Brand: keep forest green (#0b6e4f family), Manrope, dark band #0f2a21, off-white surfaces. First-person independent senior designer. NO invented facts. No em/en dashes, arrows, middle dots, emojis anywhere in rendered copy.

Techniques to implement (from design research — do not downgrade):
1. Type scale: REDUCE display sizes site-wide. Hero headline fluid clamp ~2.6rem-4.5rem max (currently much larger). Section h2 ~2-2.6rem. Tight tracking (-0.02em to -0.03em) on display, body line-height 1.6. Small-caps meta labels at 0.75rem / tracking 0.08em (existing eyebrow token).
2. Asymmetric hero: text column ~62%, image column ~38% (or full-width heading above a 38/62 split). Image = real product screenshot with layered soft shadow (ambient 0 36px 70px rgba(0,0,0,.18) + contact 0 2px 8px), fluid radius clamp(0.5rem, 2vw, 1.5rem). NO device mockups, no decorative frames.
3. Work-led grids: featured project = large full-width image; secondary entries can be text rows with title + one-line description + meta. Image hover: scale 1.01 max, transition 500ms cubic-bezier(0.04,0.49,0.32,0.96). No zoom/rotate.
4. Page margins: px-5 mobile, ~10vw max-width container desktop (keep existing max-w containers near 1360-1440px).
5. Vertical rhythm: sections 5-8rem padding desktop, 3.5-5rem mobile. Generous whitespace over borders.
6. Buttons: pill or subtle-radius with 1-1.5px border for secondary; solid brand or pale for primary. Underline-offset text links for tertiary.
7. Entrance motion: keep existing Reveal (opacity+translate). No new animation libraries, no scroll-driven parallax, no marquees.
8. Banners: each page gets its own composition, not the same template resized. Dark band reserved for home hero + case study mastheads; inner pages lighter, typographic-led.
9. Remove: serial-number decorations, excessive hairline duplication, meaningless symbols, gradients, decorative AI elements.
10. Contrast: body text on dark bands rgba(255,255,255,.72)+. Focus rings: 2px var(--focus) outline, offset 2px (already global, keep).
