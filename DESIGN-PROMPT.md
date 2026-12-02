# Design prompt — Rangeen Diaries 3D upgrade

Turn the Rangeen Diaries landing page into an immersive, premium 3D experience
for a client, without losing its identity.

## Keep (brand identity)
- Palette: jamun #4f204d, anaar #a92f50, haldi #edda8c, zari #b48952,
  pista #afc29c, aasman #c5d7f2, paper #f3f6fb.
- Fonts: Glass Antiqua (display), Inclusive Sans (body), VT323 (labels).
- Marigold garlands with hanging nav cards, the WhatsApp order CTA, the copy.
- Light, festive, handmade mood. Not dark, not neon, not generic "tech".

## Build
1. **3D background (Three.js, WebGL):** a field of slowly floating, rotating
   3D marigolds (cupped petal rings in haldi/zari/anaar) plus drifting gold
   zari dust. Camera parallax follows the mouse; flowers drift with scroll.
   Keep the centre column clear so the headline stays readable.
2. **Hero:** eyebrow → title → one line → CTA, stacked at different depths
   in a 3D stage that tilts with the mouse. Title letters flip in one by one
   in 3D; each letter hops on hover. Soft paper-coloured scrim behind text.
3. **CTA:** glossy pill with a light sweep, magnetic pull toward the cursor,
   lift on hover, press on click, visible focus ring.
4. **Garlands:** infinite marquee scroll (bottom one in reverse); hanging nav
   cards sway like they hang from a string.
5. **"What we make" section:** three glass cards (Mehndi thaals, Backdrops,
   Details) that tilt in 3D under the cursor with a moving glare; the motif
   art floats above the card surface. Cards reveal with a stagger on scroll.
6. **Closing CTA section** and a thin scroll-progress line at the top.

## Rules
- One motion language: 160 ms feedback, ~420 ms entrances, ~700 ms big moves;
  three easing tokens (out, in, spring). Stagger 45–70 ms.
- Animate only transform and opacity. Pixel ratio capped at 1.5; fewer
  flowers on phones; no animation loop with prefers-reduced-motion.
- Without WebGL or JS the page must still look complete.
- Content never hidden for reduced-motion users; keyboard focus always visible.
