# Missing assets checklist

Light editorial portfolio — `porto-fayed`

The active UI has one unresolved media slot: the showreel video. It is rendered as an honest dashed placeholder in `ShowreelModal.jsx` with the label "Video Intro Segera Hadir"; no fake external image or video URL was introduced.

| Slot ID | Location | Needed asset | Current fallback | Priority |
| --- | --- | --- | --- | --- |
| `showreel-video` | `src/components/ShowreelModal.jsx` — intro modal | Local video file, e.g. `/showreel/fayed-showreel.mp4` (MP4/WebM, 16:9) | Dashed video frame with play glyph and honest "coming soon" copy | High |

## Assets already present and reused

- `/fayed.jpg` — hero and about portrait.
- `/logo-fayed.png` (public) and `src/assets/logo-fayed.png` (bundled) — brand mark in the navbar, footer, and browser icon.
- `/projects/ayoblajar.png` — AyoBlajar! card image.
- `/projects/hokky.png` — Hokky Creative Platform card image.
- `/projects/infociledug.png` — Info Ciledug Groups card image.
- `/projects/inspira.png` — Inspira card image and footer CTA preview.
- `/research/flowchart.png`, `/research/pie.png`, `/research/lr.jpeg`, `/research/ne.jpeg`, `/research/md.jpeg` — publication figures in the experience drawer.
- `/resume-fayed.pdf` and `/resume%20fayed%20(indo).pdf` — resume links in the navbar, about, and footer.
- Inline SVG doodles in `src/components/HandDoodle.jsx` — spark, burst, arrow, squiggle, and social marks.

## Retained but not used by the active page

- `src/assets/hero.png`, `src/assets/fayed.jpg`, `src/assets/vite.svg`, `src/assets/react.svg`.
- `public/Logo Fayed (1).png`, `public/icons.svg`, `public/favicon.svg`.
- `public/fonts/modern-sans-serif-7.ttf`; the current design loads Fraunces, Plus Jakarta Sans, and Caveat from Google Fonts.
- Legacy components such as `Showreel.jsx`, `Projects.jsx`, `Home.jsx`, and `Doodle.jsx` from earlier iterations.

## Notes

- No Lottie/DotLottie animation was added because no local animation file was supplied.
- Archive projects are intentionally text-only; no visual slot was created for them.
- Project screenshots were supplied locally and are used as-is; none were fabricated or hotlinked.
