

# Aniruddha Salvankar — Portfolio

A responsive single-page portfolio built with **React**, **TypeScript** and **Vite**.
It presents experience, skills, certifications, education and projects, with on-demand loading, automatic dark and light themes, and automated deployment to GitHub Pages.


---

## Overview

A client-side React application with no backend. Content lives in the source, much of it in typed data modules, and the only service it calls is [EmailJS](https://www.emailjs.com/), which delivers messages from the feedback form.

The page has nine sections, reached from a fixed sidebar: Home, About, Experience, Skills, Certifications, Education, Projects, Contact and Feedback.

**Live site:** [https://aniruddha-25.github.io/Portfolio/](https://aniruddha-25.github.io/Portfolio/)

## Key Features

| Feature | Details |
| --- | --- |
| On-demand loading | Dialogs, EmailJS, sprites and lazy images are requested only when they are needed. |
| Deferred rendering | The browser can skip layout and paint for off-screen sections with `content-visibility: auto`. |
| Skeleton loading | Images and sprite logos show a shimmer while they load, then appear immediately. |
| Dark and light themes | Picked automatically from the visitor's local time, with a manual toggle. |
| Scroll-aware navigation | Smooth scrolling, active-section highlighting and links straight to a section. The sidebar becomes a hamburger menu at 1024px and below. |
| Data-driven content | Skills, certifications, education, projects and experience dates come from typed data modules. Experience durations are computed from those dates, and the hero total refreshes at midnight. |
| Certificate viewer | PDFs open in a modal with a progress ring driven by the bytes received. |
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
        SVGO["`**SVGO 4**`"]
        ESLINT["`**ESLint 10**`"]
    end

    subgraph INTEG["`**Integration**`"]
        EMAIL["`**EmailJS 5**`"]
    end

    subgraph UI["`**User Interface (UI)**`"]
        CSS["`**Plain CSS**`"]
        ICONS["`**react-icons 5**`"]
        PROG["`**react-circular-progressbar 2**`"]
    end

    subgraph CORE["`**Core**`"]
        REACT["`**React 19**`"]
        TS["`**TypeScript 6**`"]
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
    class VITE,SVGO,ESLINT tool
    class ACTIONS,PAGES cicd

    style CORE fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#0f172a
    style UI fill:#faf5ff,stroke:#9333ea,stroke-width:2px,color:#0f172a
    style INTEG fill:#fffbeb,stroke:#d97706,stroke-width:2px,color:#0f172a
    style TOOLING fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,color:#0f172a
    style CICD fill:#eef2ff,stroke:#4f46e5,stroke-width:2px,color:#0f172a
```

| Dependency | Version | Why it is used |
| --- | --- | --- |
| `react`, `react-dom` | 19.3 | Section components and local state for modals, forms and loading |
| `@emailjs/browser` | 5.0 | Sends feedback email from the client, avoiding a backend. Imported on demand |
| `react-icons` | 5.7 | SVG icons as named imports (Font Awesome 6, Simple Icons, Lucide, Tabler) |
| `react-circular-progressbar` | 2.2 | Certificate download progress ring. Loaded with the viewer |
| `vite`, `@vitejs/plugin-react` | 8.4, 6.3 | Dev server and bundling |
| `typescript` | 6.0 | Type checking with `tsc -b` |
| `svgo` | 4.1 | Optimises SVGs and builds the sprites |
| `eslint`, `typescript-eslint` | 10.16, 8 | Linting, with the React Hooks and React Refresh plugins |
| `gh-pages` | 6.3 | Backs the optional `npm run deploy` script |

React features used directly: `useState`, `useEffect`, `useRef`, `lazy`, `Suspense`, `startTransition`, `StrictMode` and callback refs with cleanup.

## Architecture

`index.html` runs [`theme-init.js`](public/theme-init.js), then loads `main.tsx`, which mounts `App` in `StrictMode` inside an `IconContext` that hides the decorative icons from screen readers. `App` renders the sidebar, the theme toggle, the home hero and eight sections, none of them code-split. Sections build on a small set of shared components.

```mermaid
flowchart LR
    subgraph ENTRY["`**Entry**`"]
        direction TB
        HTML["`**index.html**`"] --> THEME["`**theme-init.js**`"] --> MAIN["`**main.tsx**`"] --> APP["`**App**`"]
    end

    subgraph PAGE["`**Rendered by App**`"]
        LAYOUT["`**Navbar and ThemeToggle**`"]
        HOME["`**Home**`"]
        PROJ["`**Projects**`"]
        EXPEDU["`**Experience and Education**`"]
        CERT["`**Certifications**`"]
        SKILLS["`**Skills**`"]
        FEEDBACK["`**Feedback**`"]
        OTHER["`**About and Contact**`"]
    end

    subgraph SHARED["`**Shared components and hooks**`"]
        INFO["`**InfoCard**`"]
        SKIMG["`**SkeletonImage**`"]
        SKSPR["`**SpriteImage**`"]
        HOOK["`**useSpriteWhenNear**`"]
    end

    subgraph DEMAND["`**Loaded when needed**`"]
        MODAL["`**ContactModal**`"]
        VIEWER["`**CertificationViewer**`"]
        EMAIL["`**EmailJS**`"]
        SPRITE["`**SVG sprites**`"]
    end

    APP --> PAGE
    HOME --> SKIMG
    PROJ --> SKIMG
    EXPEDU --> INFO
    EXPEDU --> SKSPR
    EXPEDU --> HOOK
    CERT --> INFO
    CERT --> SKSPR
    CERT --> HOOK
    SKILLS --> SKSPR
    SKILLS --> HOOK
    HOOK -->|"`**section is near**`"| SPRITE
    HOME -->|"`**button click**`"| MODAL
    CERT -->|"`**button click**`"| VIEWER
    FEEDBACK -->|"`**valid feedback**`"| EMAIL

    classDef entry fill:#bfdbfe,stroke:#2563eb,stroke-width:1.5px,color:#0f172a
    classDef comp fill:#e9d5ff,stroke:#9333ea,stroke-width:1.5px,color:#0f172a
    classDef shared fill:#bbf7d0,stroke:#16a34a,stroke-width:1.5px,color:#0f172a
    classDef demand fill:#fed7aa,stroke:#ea580c,stroke-width:1.5px,color:#0f172a

    class HTML,THEME,MAIN,APP entry
    class LAYOUT,HOME,PROJ,EXPEDU,CERT,SKILLS,FEEDBACK,OTHER comp
    class INFO,SKIMG,SKSPR,HOOK shared
    class MODAL,VIEWER,EMAIL,SPRITE demand

    style ENTRY fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#0f172a
    style PAGE fill:#faf5ff,stroke:#9333ea,stroke-width:2px,color:#0f172a
    style SHARED fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,color:#0f172a
    style DEMAND fill:#fff7ed,stroke:#ea580c,stroke-width:2px,color:#0f172a

    linkStyle default stroke:#64748b,stroke-width:2px
```

### Reusable components

| Component | Used by | Purpose |
| --- | --- | --- |
| [`Button`](src/components/common/button/Button.tsx) | Home, Experience, Certifications, Education, Projects, Feedback | Renders a link when given `href`, otherwise a button |
| [`InfoCard`](src/components/common/info_card/InfoCard.tsx) | Experience, Certifications, Education | Logo, title, dates and actions in a shared card |
| [`SkeletonImage`, `SpriteImage`](src/components/common/skeleton/Skeleton.tsx) | Home, Projects; Experience, Skills, Certifications, Education | Raster image or sprite symbol with a loading skeleton |
| [`SkillIcon`](src/components/common/skill_icon/SkillIcon.tsx) | Experience, Projects | Technology badge with an icon |
| [`ContactItem`](src/components/common/contact_item/ContactItem.tsx) | Contact, ContactModal | One contact link; holds all contact details |
| [`LoadError`](src/components/common/load_error/LoadError.tsx) | Home, Certifications | Fallback when a lazy dialog fails to load |

### On-demand imports and deferred rendering

| What | How |
| --- | --- |
| Dialogs | `ContactModal` and `CertificationViewer` use `React.lazy`, so their JavaScript and CSS arrive on first open. They are opened inside `startTransition`. If the import fails, `LoadError` is shown and the page keeps working. |
| EmailJS | Dynamically imported only after the feedback form passes validation. |
| React icons | Regular named imports, tree-shaken into the bundle. |
| Images | The profile photo loads eagerly with high fetch priority. Project images use `loading="lazy"`. Both use `decoding="async"`. |
| Off-screen sections | Every section except Home uses `content-visibility: auto`. Before an anchor jump or a deep link, [`useNavigation`](src/components/layout/navigation_bar/useNavigation.ts) renders all sections so the scroll lands in the right place; they stay rendered until reload. |

### SVG sprites

A Vite plugin in [`vite.config.ts`](vite.config.ts) uses SVGO to combine the SVGs in each of `skills/`, `experience/`, `certifications/` and `education/` under [`src/assets/img/`](src/assets/img/) into one sprite per folder.

- Each file becomes a `<symbol>` whose id is its path inside the folder without `.svg` (for example `languages/python`). Internal ids are prefixed to avoid clashes.
- The three logo sprites also inline `<style>` rules and drop `<title>` elements.
- Builds emit hashed `assets/<name>-sprite-<hash>.svg` files; the dev server generates them on request.
- Components get the URL from `import spriteUrl from "virtual:<name>-sprite"`.
- [`useSpriteWhenNear`](src/utils/useSpriteWhenNear.ts) requests a sprite once its section is within 600px of the viewport, and all images in that section share the download.

New SVG files in these folders are picked up by the plugin. A new folder must be added to `SPRITES` in `vite.config.ts`.

### Skeleton loading

Skeletons shimmer until their asset has loaded. The image then appears immediately, without waiting for the animation cycle to finish and without a fade-in transition.

```mermaid
flowchart TB
    subgraph RASTER["`**Raster images**`"]
        direction TB
        MOUNT["`**SkeletonImage mounts with skeleton**`"] --> FETCH["`**Eager hero photo or browser lazy loading**`"]
    end

    subgraph VECTOR["`**Sprite logos**`"]
        direction TB
        NEAR["`**Section within 600px**`"] --> REQUEST["`**Sprite requested, skeleton shown**`"]
    end

    SHIMMER["`**Shimmer runs only while in viewport**`"]
    SHOWN["`**Image shown immediately**`"]
    FAILED["`**Skeleton removed on error**`"]

    FETCH --> SHIMMER
    REQUEST --> SHIMMER
    SHIMMER -->|"`**loaded**`"| SHOWN
    SHIMMER -->|"`**failed**`"| FAILED

    classDef raster fill:#bfdbfe,stroke:#2563eb,stroke-width:1.5px,color:#0f172a
    classDef vector fill:#e9d5ff,stroke:#9333ea,stroke-width:1.5px,color:#0f172a
    classDef state fill:#fed7aa,stroke:#ea580c,stroke-width:1.5px,color:#0f172a

    class MOUNT,FETCH raster
    class NEAR,REQUEST vector
    class SHIMMER,SHOWN,FAILED state

    style RASTER fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#0f172a
    style VECTOR fill:#faf5ff,stroke:#9333ea,stroke-width:2px,color:#0f172a

    linkStyle default stroke:#64748b,stroke-width:2px
```

- **Transform-based shimmer:** a gradient highlight on a pseudo-element moves with `translateX` ([`Skeleton.css`](src/components/common/skeleton/Skeleton.css)), which the compositor can animate without repainting.
- **Shared `IntersectionObserver`:** [`Skeleton.tsx`](src/components/common/skeleton/Skeleton.tsx) creates one observer for all skeletons and sets `data-in-view` on those in the viewport.
- **Automatic pausing:** the highlight exists only while `data-in-view` is set, so off-screen skeletons do not animate.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, the highlight stays still.
- **Sprite detection:** completion comes from the browser's resource timing, with `<use>` `load` and `error` events as a backup, because not every browser fires them. If no signal arrives within 30 seconds, the skeleton is removed.

### Automatic theme

[`theme-init.js`](public/theme-init.js) runs before first paint and picks light from 6:00 AM to 5:59 PM (visitor's local time), dark otherwise. [`ThemeToggle`](src/components/layout/theme_toggle/ThemeToggle.tsx) switches it manually. The choice is not stored, so the time decides again on reload. Colour variables for both themes are in [`colour.css`](src/styles/colour.css).

### When changing content

- Each section has a placeholder height in [`base.css`](src/styles/base.css) (`contain-intrinsic-block-size`). Update it if the section's height changes a lot.
- Give a new logo its SVG `viewBox` proportions (`logoSize` in the data file, or the `width` and `height` in `experience.tsx`), so its space is reserved before it loads.
- Keep fixed-position elements outside `<section>`, because `content-visibility` would trap them inside it.

## Project Structure

```text
.github/workflows/deploy.yml   GitHub Pages workflow
index.html                     HTML entry
vite.config.ts                 Base path, SVG sprite plugin, CSP, server ports
public/                        Resume, certificate PDFs, theme-init.js, favicon
src/
├── main.tsx, App.tsx          Entry point and page composition
├── skills-sprite.d.ts         Types for virtual:*-sprite imports
├── styles/, index.css         Global styles and theme colours
├── utils/                     experienceCalculator, loadState, resolveImage,
│                              useSpriteWhenNear
├── assets/img/                Logos, skill icons, profile photo, project images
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

Production builds also add a Content Security Policy `<meta>` tag, because GitHub Pages cannot send custom headers. It blocks inline scripts, which is why the theme script is a separate file. A new external service must be added to the policy in `vite.config.ts`.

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
