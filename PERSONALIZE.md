# Personalizing Your Combined 3D Portfolio

All personal details, links, stats, projects, skills, certifications, and media paths live in **one file**:

- [`src/config/portfolio.js`](./src/config/portfolio.js)

No personal facts, phone numbers, or addresses are invented or hardcoded anywhere else. Leave any link as `""` to hide it automatically.

## 1. Add your résumé details
Edit `src/config/portfolio.js` to fill in:
- `identity` (`firstName`, `fullName`, `wordmark`, `roleLines`, `tagline`, `quote`, `location`, `timezone`)
- `links` (`email`, `github`, `linkedin`, `resume` — leave blank to omit)
- `whyMe` (4 real metrics + arch copy)
- `about` (word-by-word glowing statement + 6 short facts)
- `workReel` (up to 8 showcase items; add video MP4 or WebP screenshot URLs in `media.src`)
- `coreProjects` (top 3 projects, each with 3 narrative beats: problem / built / result + live mock preview preset)
- `skills` (grouped into `black`, `blue`, and `white` glossy physics spheres + marquee words)
- `journey` (education, internships, milestones across your start–graduation years)
- `recognition` (achievements counter + certifications register)
- `sketchbook3D` (room titles for the walkable 3D gallery mode)

## 2. Add your portrait / sketch / 10s video (optional)
Drop your files into `public/assets/` and update `media` inside `src/config/portfolio.js`:

| Guide | File | Config Key |
| --- | --- | --- |
| Guide 3 (Transparent portrait) | `public/assets/portrait.png` | `identity.portraitSrc` |
| Guide 1 (Pencil-art sketch avatar) | `public/assets/sketch-avatar.png` | `identity.sketchAvatarSrc` |
| Guide 2 (10s video → WebP frames) | `public/assets/frames/frame_0001.webp` ... | `frameSequence` |
| Guide 3 (Project clips / screenshots) | `public/assets/work/*.mp4` or `.webp` | `workReel[].media` |

When `portraitSrc` or `sketchAvatarSrc` is empty, the site renders a refined procedural editorial silhouette / ink sketch so it looks complete immediately.

## 3. Check before publishing
- Confirm zero placeholder brackets (`[Your ...]`, `you@example.com`) remain in `src/config/portfolio.js`.
- Confirm **no phone number or home address** appears anywhere on the page or in `index.html`.
- Run `npm run build` and preview `dist/` before deploying to Vercel or Netlify.
