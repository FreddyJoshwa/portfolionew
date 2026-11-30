# Freddy Joshwa — Cinematic Portfolio (v1)

A one-continuous-scene portfolio: a masked hero falls into a night city,
reveals his face, then swings scroll-by-scroll through four buildings
(About, Skills, Projects, Experience) before a final descent and a contact
scene. Built with React + Vite, GSAP + ScrollTrigger, and hand-drawn SVG
"web line" accents — no Three.js in this version.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Edit the content

Everything text-based lives in **`src/data/portfolioData.js`** — name,
subtitle, about copy, skills, projects, experience/education timeline, and
contact details/links. You should be able to update the whole site by
editing that one file.

## Swap the placeholder art

All visuals are original placeholder SVGs in **`public/assets/`**, referenced
by path in `portfolioData.js` under the `assets` export:

| File | Used for |
|---|---|
| `hero-masked.svg` | Front-facing masked hero (default state, city travel) |
| `hero-face.svg` | Front-facing hero with mask lifted (face reveal) |
| `hero-back.svg` | Back-facing hero silhouette (final landing) |
| `city-bg.svg` | Near-layer night skyline |
| `city-bg-far.svg` | Far-layer skyline (parallax depth) |
| `dust.svg` | Landing dust/impact puff |
| `project-placeholder-1/2/3.svg` | Project screenshots |

To swap any of them: drop a same-named (or re-pathed + updated in
`portfolioData.js`) PNG/JPG/SVG into `public/assets/` — no other code
changes needed. For the hero images, keep roughly the same aspect ratio
(tall, ~4:7) and framing (full figure, similar scale) so the fall/landing/
crossfade animations still line up.

## How the experience is structured

```
src/
  components/
    Hero.jsx            Opening: city intro, fall, landing, name reveal,
                         face reveal — plays once as an autoplay GSAP
                         timeline (scroll is soft-locked until it finishes).
    FaceReveal.jsx       Presentational: the big FREDDY / JOSHWA name text
                         and subtitle. Hero.jsx animates it via refs.
    WebLine.jsx           Reusable animated SVG "web strand" path + a
                         webPath() helper for drawing a sagging curve
                         between two points.
    CityJourney.jsx       The scroll-scrubbed core: one pinned stage, one
                         GSAP timeline mapped to scroll progress. Handles
                         the mask-return + first web shoot, hero travel
                         between buildings, and mounts each building panel.
    AboutBuilding.jsx     Building 1 — "WHO AM I?"
    SkillsBuilding.jsx    Building 2 — "MY POWERS" (HUD-style nodes)
    ProjectsBuilding.jsx  Building 3 — "MY MISSIONS" (cycles 3 projects
                         as you scroll through the building)
    ExperienceBuilding.jsx Building 4 — "MY JOURNEY" (vertical timeline,
                         milestones light up as you scroll)
    FinalLanding.jsx      Final descent + back-facing landing (own short
                         pinned/scrubbed scene)
    ContactFinale.jsx     Closing contact section (scroll-reveal, not
                         pinned)
  data/
    portfolioData.js      All editable copy + asset paths (see above)
  styles/
    global.css             Design tokens (CSS custom properties), layout,
                          and all component styling
    animations.css        A few ambient CSS keyframes (idle float, glow
                          pulse) that don't need scroll-scrubbing
  utils/
    gsapSetup.js           Registers ScrollTrigger once; small helpers for
                          prefers-reduced-motion and a mobile breakpoint
  App.jsx                  Composes Hero → CityJourney → FinalLanding →
                          ContactFinale
  main.jsx                 Vite/React entry point
```

## Motion & accessibility notes

- Respects `prefers-reduced-motion`: the intro timeline resolves instantly
  to its end state, and the scroll-jacked city journey falls back to a
  normal stacked, statically-visible layout with no pinning.
- On narrow viewports, parallax distance, camera shake, and dust intensity
  are scaled down, while the fall → face reveal → mask return → building
  journey → contact story beats are all preserved.
- Animations lean on `transform`/`opacity` and GSAP timelines (cheap to
  animate, no layout thrashing); there's no continuous filter/blur running
  at rest.

## Extending to v2

The scaffold is intentionally 2D (stacked images + CSS/SVG) so it runs
anywhere without a 3D budget. If you want to move to Three.js later, the
cleanest seam is swapping `CityJourney`'s flat `<img>` background layers
for a WebGL scene while keeping the same GSAP/ScrollTrigger timeline
driving camera + hero transforms.
