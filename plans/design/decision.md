# Design decision

**Date:** 2026-12-07
**Chosen:** Direction B, "Signal" (`direction-b-signal.md`), with ideas borrowed from A and C.

## Why Signal
- It gives the strongest 5-second read of the positioning (**Software Engineer · AI/ML**). The visual vocabulary comes from Matheus's own work (YOLO detection boxes, ByteTrack track IDs) and not from generic "AI" gradients.
- Both other directions independently arrived at the same "detection bracket" motif (A's "Tracking brackets", B's lock-on frames). That convergence suggests the motif is the right signature.
- Its mint/teal accent matches the Granosi app icon (`widget.png`), the only product brand asset in the repo.
- Editorial (A) risked reading as humanities rather than engineering, and it pushes evidence further down the page. Product (C) risked the "bento template" look and depends on product screenshots that don't exist yet.

## Borrowed
- **From C:** the pipeline "flow strip". Research roles show their real stages (Video → YOLO26 → ByteTrack → …) as a strip of chips, with a CSS-only "packet" traveling along it. I folded it into Signal's research pipeline strips. Also from C: converting the SafEye GIF to MP4 (5.6 MB → about 0.3 MB).
- **From A:** restrained motion, plus the rule that body text never animates.
- **From the content strategy:** no separate Research section. All roles are research roles, so there is one experience timeline. Pipelines live inside the experience cards. Section order: Hero → Experience → Projects → Skills → About → Contact.

## Implementation notes
- Astro 7, static output, GitHub Pages at `/portfolio/` (EN) and `/portfolio/pt/` (PT).
- Hero cluster motion uses pure CSS keyframes on SVG groups instead of a JS rAF loop: zero JS, and the browser pauses it offscreen. Legend highlighting uses CSS `:has()`.
- No numeric "confidence scores" anywhere. Track IDs and real stage names only.
- Every `TODO(matheus)` item from `plans/content-strategy.md` §9 is hidden until supplied (email, CV PDF, location, education, metrics).
