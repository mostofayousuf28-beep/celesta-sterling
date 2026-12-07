# Celesta Advisory — website (Sterling edition)

Next.js 15 + Tailwind v4 + motion. Light/dark theme (light default).

## Images
Every photo is a placeholder defined in `src/content/media.ts`. Each entry has a
`brief` (shown as the caption on the placeholder, and a starting point for the
Flow prompt). To use a real image, put the file in `public/images/` and set
`src: "/images/your-file.jpg"` on that entry. Team portraits go in `media.team`
keyed by name, e.g. `"Radin Ahmed": { brief: "...", src: "/images/radin.jpg" }`.

## Scripts
- `npm run dev` · `npm run build` · `npm start`
