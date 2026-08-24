# LEARN THIS PORTFOLIO
## Reverse-Engineering Learning & Architecture Manual for Phani Kumar's Portfolio

> **Target Audience:** Developers maintaining, modifying, or learning software engineering through this exact portfolio codebase.  
> **Source-of-Truth:** Built entirely by reverse-engineering `/home/candy/Projects/portiflio`.

---

## 0. Executive Overview

This project is a high-performance, single-page application (SPA) developer portfolio for **Hemanth Naga Venkata Phanikumar (Phani Kumar)**, a B.Tech Information Technology student at Sasi Institute of Technology & Engineering (2024–2028).

The project transitions standard web design into a **"Sketchbook Editorial" visual aesthetic**, combining paper-like background textures (`#f8f6f1`), hard offset drop shadows (`3px 3px 0px #1a1a1a`), hand-drawn doodles, and interactive React 3D Fiber canvases with deep engineering case studies.

### Core Specifications
* **Framework:** React 19.2.8 + Vite 8.2.0
* **Language:** TypeScript 6.0.2
* **Styling:** Vanilla CSS + Tailwind CSS 4.3.3 + CSS Variables
* **Routing:** React Router DOM 7.18.2 (`HashRouter`)
* **Animations:** Framer Motion 13.1.0, GSAP 3.15.0, Lenis 1.3.26 smooth scroll
* **3D Engine:** Three.js 0.185.1 + `@react-three/fiber` 9.7.0 + `@react-three/drei` 10.7.8
* **Deployment Target:** GitHub Pages (`base: '/portiflio/'`)

---

## 1. Repository Discovery

A full recursive scan of `/home/candy/Projects/portiflio` reveals 61 tracked source files across public, source, configuration, and build directories.

```text
/home/candy/Projects/portiflio
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── README.md
├── LEARN.md (This File)
├── public/
│   ├── favicon.svg
│   ├── ph-favicon.svg
│   ├── icons.svg
│   ├── projects/
│   │   ├── vaani_preview.png
│   │   ├── clipvault_preview.png
│   │   ├── complaint_system_preview.png
│   │   ├── ai_exam_preview.png
│   │   └── expense_tracker_preview.png
│   └── assets/
│       ├── brand/
│       │   └── phani_brand_logo.png
│       ├── profile/
│       │   └── phani_avatar.png
│       ├── illustrations/
│       │   ├── grav_airgapped_ai.png
│       │   ├── grav_engineering_loop.png
│       │   └── grav_semantic_extraction.png
│       └── projects/
│           ├── grav_airgapped_ai_1787407185890.png
│           ├── grav_engineering_loop_1787407170642.png
│           ├── grav_semantic_extraction_1787407197702.png
│           └── media__1787407450299.png
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── App.css
    ├── index.css
    ├── vite-env.d.ts
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    ├── config/
    │   ├── backgrounds.ts
    │   ├── projects.ts
    │   └── socials.ts
    ├── context/
    │   └── AppContext.tsx
    ├── hooks/
    │   ├── useLenis.ts
    │   └── useReducedMotion.ts
    ├── utils/
    │   ├── asset.ts
    │   └── theme.ts
    ├── styles/
    │   └── globals.css
    ├── components/
    │   ├── three/
    │   │   ├── AudioWaveform.tsx
    │   │   ├── FloatingParticles.tsx
    │   │   ├── HolographicPanel.tsx
    │   │   └── PostProcessing.tsx
    │   └── ui/
    │       ├── AnimeIllustrations.tsx
    │       ├── CustomCursor.tsx
    │       ├── Doodles.tsx
    │       ├── HeroCanvas.tsx
    │       ├── Loader.tsx
    │       ├── Navigation.tsx
    │       ├── ProjectCaseStudyView.tsx
    │       ├── SketchButton.tsx
    │       ├── SketchCard.tsx
    │       ├── SoundToggle.tsx
    │       └── TechIcons.tsx
    └── sections/
        ├── About/
        │   ├── AboutEdge3D.tsx
        │   └── index.tsx
        ├── Beyond/
        │   └── index.tsx
        ├── Contact/
        │   └── index.tsx
        ├── Experiments/
        │   └── index.tsx
        ├── GithubCode/
        │   └── index.tsx
        ├── Home/
        │   ├── DevRoomScene.tsx
        │   └── index.tsx
        ├── Journey/
        │   └── index.tsx
        ├── Skills/
        │   └── index.tsx
        └── Projects/
            ├── index.tsx
            ├── ProjectShowcaseVisual.tsx
            ├── AIExam/
            │   └── index.tsx
            ├── ClipVault/
            │   └── index.tsx
            ├── ComplaintSystem/
            │   └── index.tsx
            ├── ExpenseTracker/
            │   └── index.tsx
            └── VAANI/
                └── index.tsx
```

---

## 2. Technology Stack

### Dependency Table (`package.json`)

| Package Name | Version | Role in Project | File Usage | Effect if Removed |
| :--- | :--- | :--- | :--- | :--- |
| `react` | `^19.2.8` | Core UI Library | All components | App fails completely |
| `react-dom` | `^19.2.8` | DOM Renderer | `src/main.tsx` | App fails to mount |
| `react-router-dom` | `^7.18.2` | Routing System | `src/App.tsx`, `Navigation.tsx` | Page routing & detail views break |
| `framer-motion` | `^13.1.0` | Declarative UI Animations | All section views & UI components | Entrance/scroll animations break |
| `gsap` | `^3.15.0` | Timeline Animation Engine | `src/hooks/useLenis.ts` | Lenis smooth scroll ticker breaks |
| `lenis` | `^1.3.26` | Smooth Scroll Controller | `src/hooks/useLenis.ts`, `App.tsx` | Smooth inertia scroll turns off |
| `three` | `^0.185.1` | 3D WebGL Engine | `HeroCanvas.tsx`, Three components | 3D visual canvases crash |
| `@react-three/fiber` | `^9.7.0` | React Declarative Wrapper for Three | `HeroCanvas.tsx`, `DevRoomScene.tsx` | 3D Canvas rendering fails |
| `@react-three/drei` | `^10.7.8` | 3D Helper Primitives | `HeroCanvas.tsx`, `Float` component | 3D floating animation fails |
| `tailwindcss` | `^4.3.3` | Utility Styling Engine | `src/styles/globals.css` | Utility layouts fail to compile |
| `vite` | `^8.2.0` | Development Server & Bundler | `vite.config.ts`, `package.json` | Project cannot serve or build |
| `oxlint` | `^1.75.0` | High-speed Linter | `package.json` | Lint command fails |

---

## 3. Project Directory & Architecture Map

### Folder Responsibility Chart

* `src/config/`: Pure Data Layer. Contains social links, personal bio details, project metadata, and case study content.
* `src/context/`: Global Application State (`AppContext.tsx`) tracking loading completion and active section.
* `src/styles/`: Global Design System (`globals.css`). Contains CSS variables, typography imports, and utility primitives.
* `src/utils/`: Pure helper utilities for theme execution (`theme.ts`) and GitHub Pages base asset path resolution (`asset.ts`).
* `src/components/ui/`: Reusable interface primitives (`SketchCard`, `SketchButton`, `Navigation`, `Loader`, `ProjectCaseStudyView`).
* `src/sections/`: Layout sections corresponding to portfolio scroll targets (`Home`, `Projects`, `About`, `Skills`, `Journey`, `Experiments`, `Beyond`, `GithubCode`, `Contact`).

---

## 4. Application Startup Execution Chain

When a browser navigates to `https://phani-kumar-01.github.io/portiflio/`:

```mermaid
sequenceDiagram
    autonumber
    Browser->>index.html: 1. Fetch HTML Root & Google Fonts
    index.html->>src/main.tsx: 2. Load ES Module Script
    src/main.tsx->>src/utils/theme.ts: 3. Invoke initSignatureTheme()
    src/main.tsx->>src/styles/globals.css: 4. Apply CSS Custom Variables & Font Families
    src/main.tsx->>src/App.tsx: 5. Mount <App /> into DOM #root
    src/App.tsx->>src/context/AppContext.tsx: 6. Wrap in <AppProvider>
    src/App.tsx->>src/hooks/useLenis.ts: 7. Initialize Lenis Smooth Scroll & GSAP Ticker
    src/App.tsx->>src/components/ui/Loader.tsx: 8. Trigger 1.8s Notebook Loading Overlay
    src/App.tsx->>src/sections/Home/index.tsx: 9. Render Portfolio Layout Sections
```

---

## 5. Package Scripts Analysis

From `package.json`:

### 1. `npm run dev`
* **Command:** `vite`
* **Purpose:** Starts the local development server with Hot Module Replacement (HMR).
* **Port:** Default `http://localhost:5173/portiflio/`.

### 2. `npm run build`
* **Command:** `tsc -b && vite build`
* **Purpose:** First executes TypeScript strict type check (`tsc -b`), then builds production artifacts into `/dist`.
* **Output:** Split Rollup chunks (`three`, `r3f`, `gsap`, `framer`, `ProjectCaseStudyView`).

### 3. `npm run preview`
* **Command:** `vite preview`
* **Purpose:** Serves the built `/dist` directory locally for pre-deployment testing.

### 4. `npm run lint`
* **Command:** `oxlint`
* **Purpose:** Scans TypeScript/JSX files for potential code quality bugs.

---

## 6. Component Encyclopedia & API Reference

### Primitives Catalog (`src/components/ui/`)

#### 1. `<SketchCard />`
* **Source:** `src/components/ui/SketchCard.tsx`
* **Purpose:** Core visual primitive rendering a white or paper box with hard ink border, offset drop-shadow, and interactive hover elevation.
* **Props API:**
  * `children`: `React.ReactNode` (Required)
  * `rotate`: `number` (Default: `0`deg)
  * `hover`: `boolean` (Default: `true`)
  * `paper`: `boolean` (Default: `false`)
  * `shadow`: `'sm' | 'md' | 'lg' | 'none'` (Default: `'sm'`)
  * `padding`: `string` (Optional CSS padding)

#### 2. `<SketchButton />`
* **Source:** `src/components/ui/SketchButton.tsx`
* **Purpose:** Custom button component rendering either an HTML `<button>` or `<a>` anchor tag styled with sketchbook ink borders and offset shadows.
* **Variants:** `'default'` (White), `'primary'` (Black Ink), `'yellow'` (Gold Accent).

#### 3. `<ProjectCaseStudyView />`
* **Source:** `src/components/ui/ProjectCaseStudyView.tsx`
* **Purpose:** Standardized deep-dive renderer for project detail routes.
* **Consumes:** `ProjectInfo` object from `src/config/projects.ts`.

---

## 7. State Management & Data Architecture

```mermaid
graph TD
    AppProvider[<AppProvider>] -->|State: loadingComplete| Loader[<Loader />]
    AppProvider -->|State: activeSection| Navigation[<Navigation />]
    Navigation -->|Scroll Observer| SectionWatcher[window.scrollY Listener]
    ProjectsData[src/config/projects.ts] -->|Metadata & Case Studies| ProjectsSection[<ProjectsSection />]
    ProjectsData -->|Case Study Data| DetailPages[Project Detail Routes]
    SocialsData[src/config/socials.ts] -->|Links & Profile Info| Navigation
    SocialsData -->|Links & Profile Info| HomeSection[<HomeSection />]
    SocialsData -->|Links & Profile Info| ContactSection[<ContactSection />]
```

---

## 8. Theme System & Visual Token Index

### CSS Variable Tokens (`src/styles/globals.css`)

```css
:root {
  /* Paper Palette */
  --paper:     #f8f6f1;
  --paper-2:   #f0ece3;
  --white:     #ffffff;

  /* Ink Palette */
  --ink:       #1a1a1a;
  --ink-mid:   #444444;
  --ink-light: #888888;

  /* Signature Yellow Accent */
  --yellow:      #f5c518;
  --yellow-bg:   #fef9e7;
  --yellow-dark: #c9a006;

  /* Hard Offset Drop Shadows */
  --shadow-xs: 2px 2px 0px var(--ink);
  --shadow-sm: 3px 3px 0px var(--ink);
  --shadow-md: 5px 5px 0px var(--ink);
  --shadow-lg: 7px 7px 0px var(--ink);

  /* Typography Families */
  --font-sketch:  'Caveat', cursive;
  --font-hand:    'Patrick Hand', cursive;
  --font-display: 'Plus Jakarta Sans', sans-serif;
  --font-body:    'Inter', system-ui, sans-serif;
}
```

---

## 9. Portfolio Projects Catalog (`src/config/projects.ts`)

| Project ID | Name | Category | Status | Core Architecture Key |
| :--- | :--- | :--- | :--- | :--- |
| `vaani` | **VAANI** | AI & SPEECH SYSTEMS | `BUILT` | `Mic Audio → Silero VAD → faster-whisper → Ollama → Piper TTS` |
| `clipvault` | **ClipVault** | FULL-STACK & DESKTOP | `BUILDING` | `Clipboard Listener → AES-256 Encryptor → SQLite DAO (WAL Mode)` |
| `complaint-system` | **College Complaint System** | ENTERPRISE JAVA WEB | `BUILT` | `JSP Views → Java Servlets → DAO Layer → MySQL 8 Database` |
| `ai-exam` | **AI Exam Evaluator** | COMPUTER VISION & NLP | `CONCEPT` | `Paper Scan → OpenCV → TrOCR → Ollama LLM Rubric` |
| `expense-tracker` | **Expense Tracker** | FULL-STACK DATABASE | `BUILT` | `Browser UI → Java Servlets → ExpenseDAO → MySQL Database` |

---

## 10. How to Modify & Extend the Portfolio

### Task 1: Adding a New Project
1. Open `src/config/projects.ts`.
2. Add a new `ProjectInfo` object to the `PROJECTS_DATA` array following the interface.
3. Add hero screenshot to `/public/projects/your_project.png`.
4. Register the route in `src/App.tsx` if creating a standalone detail sub-route.

### Task 2: Updating Resume Link
1. Place your updated PDF in `/public/resume.pdf`.
2. Open `src/config/socials.ts`.
3. Update `SOCIAL_LINKS.resume = '/resume.pdf'`.

---

## 11. Debugging Guide & Common Troubleshooting

### 1. Missing Image / Blank Screen in Production
* **Symptom:** Assets fail to load when hosted on GitHub Pages (`https://username.github.io/portiflio/`).
* **Root Cause:** Hardcoded absolute paths (`/projects/vaani.png`) instead of resolving with Vite's `base` path.
* **Fix:** Wrap all public image paths with `getAssetUrl(path)` from `src/utils/asset.ts`.

### 2. TypeScript Build Error: `Module has no exported member`
* **Symptom:** `npm run build` fails at `tsc -b`.
* **Fix:** Verify all named imports in `src/components/ui/Navigation.tsx` match exported symbols in `src/utils/theme.ts`.

---

## 12. Master Cheat Sheet & Quick Reference

* **Start Dev Server:** `npm run dev`
* **Typecheck & Build:** `npm run build`
* **Test Production Build:** `npm run preview`
* **Global CSS Token File:** `src/styles/globals.css`
* **Theme Config File:** `src/utils/theme.ts`
* **Projects Data Source:** `src/config/projects.ts`
* **Social Links Data Source:** `src/config/socials.ts`
* **Main Router File:** `src/App.tsx`

---

## Appendices

### Appendix A: Component Index
* `Navigation` (`src/components/ui/Navigation.tsx`)
* `SketchCard` (`src/components/ui/SketchCard.tsx`)
* `SketchButton` (`src/components/ui/SketchButton.tsx`)
* `ProjectCaseStudyView` (`src/components/ui/ProjectCaseStudyView.tsx`)
* `HeroCanvas` (`src/components/ui/HeroCanvas.tsx`)
* `Loader` (`src/components/ui/Loader.tsx`)
* `CustomCursor` (`src/components/ui/CustomCursor.tsx`)

### Appendix B: Route Index
* `/` -> `PortfolioLayout` (Main Single Page Section Scroll)
* `/projects/vaani` -> `VAINIDetailPage`
* `/projects/clipvault` -> `ClipVaultDetailPage`
* `/projects/complaint-system` -> `ComplaintSystemDetailPage`
* `/projects/ai-exam` -> `AIExamDetailPage`
* `/projects/expense-tracker` -> `ExpenseTrackerDetailPage`

---

> **Not present in this project:** External REST backend server, GraphQL API, Redux/Zustand state managers, Tailwind CSS v3 config file (uses Tailwind v4 `@import "tailwindcss"` engine).
