# Sri Chaitanya Mangali — Portfolio

A personal portfolio for **Sri Chaitanya Mangali**, Diploma CSE graduate,
Web Developer and Software Developer. Built as a clean, component-based
React project — every section is its own file, all content lives in
plain data files, and there is no giant single-file HTML/CSS/JS blob.

## Tech Stack

- React
- Vite
- Three.js
- React Three Fiber (`@react-three/fiber`, `@react-three/drei`)
- Framer Motion

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

The production-ready site is generated in `dist/`.

```bash
npm run preview
```

Preview the production build locally.

## Where to edit things

### Personal Information

`src/data/personal.js`

Name, education, percentage, student ID, completion year, role, tagline,
intro paragraph, about paragraph, college name, contact links, stats,
journey timeline steps, and "Beyond Code" creative tools all live here.
Edit this one file and the whole site updates.

### Skills

`src/data/skills.js`

Skills are grouped by category (Programming, Web Development,
Frameworks/Backend, Databases, Tools, Other Areas). Each skill has a
`level` of `"comfortable"`, `"working"`, or `"learning"` — no fake
percentages. Add, remove, or re-level a skill here; `Skills.jsx` renders
whatever this file contains with `.map()`.

### Project

`src/data/projects.js`

Only one project is included on purpose: the **Railway Reservation
System**. Its description, technologies, features, system-architecture
steps, and links (`projectLink`, `githubLink`) all live in this file.
Replace `YOUR_PROJECT_LINK` and `YOUR_GITHUB_LINK` with real URLs when
you have them.

### Profile Image

`public/profile.png`

Replace this file with an updated photo (keep the filename `profile.png`,
or update the `photo` path in `src/data/personal.js` if you rename it).
The image is referenced directly as `/profile.png` — no base64 embedding.

### Contact Links

Also in `src/data/personal.js`, under `contact`:

```js
export const contact = {
  email: "YOUR_EMAIL",
  github: "YOUR_GITHUB",
  linkedin: "YOUR_LINKEDIN",
  instagram: "YOUR_INSTAGRAM",
};
```

Replace each placeholder with your real handle/URL.

## Project Structure

```
portfolio/
├── public/
│   ├── profile.png        # your portrait
│   └── favicon.svg
│
├── src/
│   ├── components/        # one component per file
│   │   ├── 3d/             # all Three.js / React Three Fiber code
│   │   │   ├── HeroScene.jsx
│   │   │   ├── RailwayScene.jsx
│   │   │   ├── FloatingParticles.jsx
│   │   │   └── FloatingGeometry.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── SkillCard.jsx
│   │   ├── Project.jsx
│   │   ├── Journey.jsx
│   │   ├── BeyondCode.jsx
│   │   ├── Stats.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Background.jsx
│   │   └── SectionTitle.jsx
│   │
│   ├── data/               # all editable content
│   │   ├── personal.js
│   │   ├── skills.js
│   │   └── projects.js
│   │
│   ├── styles/              # one CSS file per component/concern
│   │   ├── globals.css      # reset, variables, typography, buttons
│   │   ├── navbar.css
│   │   ├── hero.css
│   │   ├── about.css
│   │   ├── education.css
│   │   ├── skills.css
│   │   ├── project.css
│   │   ├── journey.css
│   │   ├── contact.css
│   │   ├── footer.css
│   │   ├── background.css
│   │   ├── cursor.css
│   │   ├── section-title.css
│   │   ├── stats.css
│   │   └── beyond-code.css
│   │
│   ├── App.jsx               # assembles all sections — stays simple
│   └── main.jsx               # renders <App />, nothing else
│
├── package.json
├── vite.config.js
└── README.md
```

## Notes

- **No inline CSS or inline event handlers** — every style lives in a
  `.css` file, and every interaction uses a React event handler
  (`onClick`, `onMouseMove`, etc.) inside the relevant component.
- **Three.js code only lives in `src/components/3d/`.** `Hero.jsx` and
  `Project.jsx` just render `<HeroScene />` / `<RailwayScene />` — they
  never touch Three.js directly.
- **Scroll reveals** use a single `IntersectionObserver` set up once in
  `App.jsx`, toggling the shared `.reveal` / `.in` CSS classes — no need
  to repeat that logic in every component.
- Respects `prefers-reduced-motion` and disables the custom cursor on
  touch devices automatically.
