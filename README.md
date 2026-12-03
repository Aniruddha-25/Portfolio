

# Aniruddha Salvankar — Portfolio

A responsive single-page portfolio built with **React**, **TypeScript** and **Vite**.
It presents experience, skills, certifications, education and projects, with on-demand loading and automated deployment to GitHub Pages.


---

## Overview

A client-side React application with no backend. All content lives in typed data modules, and the only external service is [EmailJS](https://www.emailjs.com/), which delivers messages from the feedback form.

The page has nine sections, reached from a fixed sidebar: Home, About, Experience, Skills, Certifications, Education, Projects, Contact and Feedback.

**Live site:** [https://aniruddha-25.github.io/Portfolio/](https://aniruddha-25.github.io/Portfolio/)

## Key Features

| Feature | Details |
| --- | --- |
| Fast first load | Only what the first screen needs loads up front. Dialogs, EmailJS, the skill icons and images load when they are needed. |
| Lightweight rendering | The browser skips layout and paint for off-screen sections with `content-visibility: auto`. |
| Scroll-aware navigation | Smooth scrolling, active-section highlighting and links straight to a section. The sidebar becomes a hamburger menu on small screens. |
| Data-driven content | Experience, skills, certifications, education and projects render from typed data modules. Professional experience is computed from start dates and refreshes at midnight. |
| Certificate viewer | PDFs open in a modal with a progress ring driven by the bytes actually received. |
| Feedback form | Sends messages from the browser through EmailJS, so no backend is needed. |
| Hero and contact | A typing animation hook (`useAutoTyping`), a "Let's Connect" modal, and a downloadable [resume](public/Portfolio/Resume.pdf). |

## Technology Stack

```mermaid
flowchart LR
    subgraph CICD["`**Continuous Integration (CI) and Hosting**`"]
        ACTIONS["`**GitHub Actions**`"]
        PAGES["`**GitHub Pages**`"]
    end

    subgraph TOOLING["`**Tooling**`"]
        VITE["`**Vite 8**`"]
        ESLINT["`**ESLint**`"]
    end

    subgraph INTEG["`**Integration**`"]
        EMAIL["`**EmailJS**`"]
    end

    subgraph UI["`**User Interface (UI)**`"]
        CSS["`**Plain CSS**`"]
        ICONS["`**react-icons**`"]
        PROG["`**react-circular-progressbar**`"]
    end

    subgraph CORE["`**Core**`"]
        REACT["`**React 19**`"]
        TS["`**TypeScript**`"]
    end

    REACT ~~~ VITE
    CSS ~~~ ACTIONS

    classDef core fill:#bfdbfe,stroke:#2563eb,stroke-width:1.5px,color:#0f172a
    classDef ui fill:#e9d5ff,stroke:#9333ea,stroke-width:1.5px,color:#0f172a
    classDef integ fill:#fde68a,stroke:#d97706,stroke-width:1.5px,color:#0f172a
    classDef tool fill:#bbf7d0,stroke:#16a34a,stroke-width:1.5px,color:#0f172a
    classDef cicd fill:#c7d2fe,stroke:#4f46e5,stroke-width:1.5px,color:#0f172a

    class REACT,TS core
    class CSS,ICONS,PROG ui
    class EMAIL integ
    class VITE,ESLINT tool
    class ACTIONS,PAGES cicd

    style CORE fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#0f172a
    style UI fill:#faf5ff,stroke:#9333ea,stroke-width:2px,color:#0f172a
    style INTEG fill:#fffbeb,stroke:#d97706,stroke-width:2px,color:#0f172a
    style TOOLING fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,color:#0f172a
    style CICD fill:#eef2ff,stroke:#4f46e5,stroke-width:2px,color:#0f172a
```

| Dependency | Why it is used |
| --- | --- |
| `react`, `react-dom` | Reusable section components and simple state for modals, forms and navigation |
| `@emailjs/browser` | Sends feedback email from the client, avoiding a backend. Loaded on the first send |
| `react-icons` | Tree-shakeable SVG icons (Font Awesome 6, Simple Icons, Tabler) |
| `react-circular-progressbar` | Certificate download progress ring. Loaded with the viewer |
| `vite`, `typescript`, `eslint` | Bundling, `tsc -b` type checking and linting |
| `gh-pages` | Backs the optional `npm run deploy` script |

React features used directly: `useState`, `useEffect`, `useRef`, `lazy`, `Suspense` and `StrictMode`.

## Architecture

`index.html` loads `main.tsx`, which mounts `App` in `StrictMode`. `App` renders the sidebar, the theme toggle, the home hero and eight sections, all in the first bundle. Sections read typed data modules and share a shimmer skeleton for images that are still loading.

```mermaid
flowchart TB
    subgraph ENTRY["`**Entry**`"]
        direction TB
        HTML["`**index.html**`"] --> MAIN["`**main.tsx**`"] --> APP["`**App**`"]
    end

    subgraph PAGE["`**Loaded up front**`"]
        NAVBAR["`**Navbar and ThemeToggle**`"]
        HOME["`**Home and profile photo**`"]
        SEC["`**Eight sections**`"]
    end

    subgraph DEMAND["`**Loaded when needed**`"]
        MODAL["`**Let's Connect dialog**`"]
        VIEWER["`**Certificate viewer**`"]
        EMAIL["`**EmailJS**`"]
        SPRITE["`**SVG sprites**`"]
        IMGS["`**Content images**`"]
    end

    ENTRY --> PAGE
    HOME -->|"`**button click**`"| MODAL
    SEC -->|"`**button click**`"| VIEWER
    SEC -->|"`**valid feedback**`"| EMAIL
    SEC -->|"`**section is near**`"| SPRITE
    SEC -->|"`**image is near**`"| IMGS

    classDef entry fill:#bfdbfe,stroke:#2563eb,stroke-width:1.5px,color:#0f172a
    classDef comp fill:#e9d5ff,stroke:#9333ea,stroke-width:1.5px,color:#0f172a
    classDef demand fill:#fed7aa,stroke:#ea580c,stroke-width:1.5px,color:#0f172a

    class HTML,MAIN,APP entry
    class NAVBAR,HOME,SEC comp
    class MODAL,VIEWER,EMAIL,SPRITE,IMGS demand

    style ENTRY fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#0f172a
    style PAGE fill:#faf5ff,stroke:#9333ea,stroke-width:2px,color:#0f172a
    style DEMAND fill:#fff7ed,stroke:#ea580c,stroke-width:2px,color:#0f172a

    linkStyle default stroke:#64748b,stroke-width:2px
```

### Loading and rendering

| What | How |
| --- | --- |
| Dialogs | The Let's Connect dialog and certificate viewer use `React.lazy`, so their JavaScript and CSS arrive on first open. If that fails, a message appears and the page keeps working. |
| EmailJS | Imported only after the feedback form passes validation. |
| Icons and logos | [`vite.config.ts`](vite.config.ts) uses SVGO to combine the SVGs in each of `src/assets/img/skills/`, `experience/`, `certifications/` and `education/` into one sprite per folder, including new files. Each sprite is requested once, as its section approaches. |
| React icons | Regular named imports, tree-shaken into the bundle. |
| Images | The profile photo loads immediately. The other raster images use `loading="lazy"` and `decoding="async"`. |
| Skeletons | Every image and sprite logo shows a shimmer until it arrives, then fades in, through [`Skeleton.tsx`](src/components/common/skeleton/Skeleton.tsx). Quick (cached) loads and the profile photo skip the fade. The shimmer is a transform animation that runs only while its box is in the viewport. Sprite downloads are detected from the browser's resource timing, because not every browser fires events on `<use>`. |
| Off-screen sections | `content-visibility: auto` skips their rendering. |

When changing content:

- Each section has a placeholder height in [`base.css`](src/styles/base.css) (`contain-intrinsic-block-size`). Update it if the section's height changes a lot.
- Give a new logo its SVG `viewBox` proportions (`logoSize` in the data file, or the `width` and `height` in `experience.tsx`), so it keeps its shape and the card doesn't grow when it arrives.
- Keep fixed-position elements outside `<section>`, because `content-visibility` would trap them inside it.

## Project Structure

```text
.github/workflows/deploy.yml   GitHub Pages workflow
public/                        Resume and certificate PDFs
src/
├── main.tsx, App.tsx          Entry point and page composition
├── styles/, index.css         Global styles
├── utils/                     Experience calculator, image lookup, loading hooks
├── assets/img/                Logos, skill icons, project images
└── components/
    ├── sections/              home/, about/, experience/, skills/, certifications/,
    │                          education/, projects/, contact/, feedback/
    ├── common/                button/, contact_item/, info_card/,
    │                          load_error/, skeleton/, skill_icon/
    └── layout/                navigation_bar/ (sidebar), theme_toggle/
```

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 22 (the version used in CI) and npm.

**Git clone:**

```
git clone https://github.com/Aniruddha-25/Portfolio.git
```

**Navigate to project:**

```
cd Portfolio
```

**Install dependencies:**

```
npm install
```

**Start development server:**

```
npm run dev
```

The dev server listens on port **5000** (set in [`vite.config.ts`](vite.config.ts)), so open `http://localhost:5000`.

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check with `tsc -b`, then build into `dist/` |
| `npm run preview` | Serve the production build locally (port 5000) |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Manual publish to the `gh-pages` branch (see below) |

## Build and Deployment

The base path is set in [`vite.config.ts`](vite.config.ts): `/Portfolio/` when `GH_PAGES=1`, otherwise `/`. A local `npm run build` therefore serves from the site root, and CI sets the variable for GitHub Pages.

### GitHub Pages workflow

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) deploys on every push to `main` and can also be started manually (`workflow_dispatch`). It uses one concurrency group (`pages`) and cancels superseded runs.

```mermaid
flowchart TB
    TRIGGER["`**Push to main or manual run**`"]

    subgraph BUILDJOB["`**Job: build**`"]
        direction TB
        CHECKOUT["`**Checkout**`"] --> NODE["`**Setup Node 22 with npm cache**`"]
        NODE --> CI["`**npm ci**`"]
        CI --> BUILD["`**npm run build with GH_PAGES=1**`"]
        BUILD --> ARTIFACT["`**Upload dist/ as Pages artifact**`"]
    end

    subgraph DEPLOYJOB["`**Job: deploy**`"]
        direction TB
        ENV["`**Environment github-pages**`"] --> DEPLOY["`**actions/deploy-pages**`"]
    end

    LIVE["`**Live site on GitHub Pages**`"]

    TRIGGER --> BUILDJOB
    BUILDJOB -->|"`**needs: build**`"| DEPLOYJOB
    DEPLOYJOB --> LIVE

    classDef trigger fill:#e2e8f0,stroke:#475569,stroke-width:1.5px,color:#0f172a
    classDef build fill:#bbf7d0,stroke:#16a34a,stroke-width:1.5px,color:#0f172a
    classDef deploy fill:#c7d2fe,stroke:#4f46e5,stroke-width:1.5px,color:#0f172a
    classDef live fill:#bfdbfe,stroke:#2563eb,stroke-width:1.5px,color:#0f172a

    class TRIGGER trigger
    class CHECKOUT,NODE,CI,BUILD,ARTIFACT build
    class ENV,DEPLOY deploy
    class LIVE live

    style BUILDJOB fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,color:#0f172a
    style DEPLOYJOB fill:#eef2ff,stroke:#4f46e5,stroke-width:2px,color:#0f172a

    linkStyle default stroke:#64748b,stroke-width:2px
```

For the workflow to publish, **Settings → Pages → Source** must be set to **GitHub Actions**.

### Manual deployment (optional)

```bash
npm run build && npm run deploy
```

This runs `predeploy` first (`tsc -b && vite build --base=/Portfolio/`), then publishes `dist/` to the `gh-pages` branch. Use it only if Pages is configured to serve from that branch, since it is a different source from the workflow above.

## Author

**Aniruddha Salvankar**
