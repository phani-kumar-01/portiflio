# 🎨 Phani Kumar — Developer Portfolio (Anime Sketchbook Edition)

> **"Build. Learn. Experiment. Repeat."**  
> A high-fidelity, anime-inspired digital sketchbook developer portfolio built with React 19, TypeScript, Vite, Framer Motion, GSAP, and Lenis Smooth Scroll.

---

## 📌 Table of Contents
1. [🌟 Project Overview & Aesthetic Concept](#-project-overview--aesthetic-concept)
2. [🛠️ Tech Stack & Libraries Used](#️-tech-stack--libraries-used)
3. [🌈 Key Features & Custom Engines](#-key-features--custom-engines)
   - [🎨 Dynamic 6-Color Accent Engine](#-dynamic-6-color-accent-engine)
   - [🖼️ Base-Path Asset Resolution Engine](#️-base-path-asset-resolution-engine)
   - [🖋️ Manga Ink Text Selection System](#️-manga-ink-text-selection-system)
   - [✨ Custom Ink Cursor & Micro-Interactions](#-custom-ink-cursor--micro-interactions)
   - [🖋️ Hand-Drawn SVG Doodle System](#️-hand-drawn-svg-doodle-system)
4. [📂 Section-by-Section Breakdown](#-section-by-section-breakdown)
5. [🎬 Animations, Motion Effects & Methods Called](#-animations-motion-effects--methods-called)
6. [📁 Directory & File Structure](#-directory--file-structure)
7. [🚀 Getting Started & Build Commands](#-getting-started--build-commands)

---

## 🌟 Project Overview & Aesthetic Concept

This developer portfolio transitions traditional web design into a **cinematic digital sketchbook / anime notebook**. It blends editorial typography, hand-drawn sketch cards, ink stroke dividers, interactive code terminals, and tactile paper textures to highlight the work, skills, and projects of **Hemanth Naga Venkata Phanikumar** (B.Tech IT Student at Sasi Institute of Technology & Engineering).

### 🎯 Key Design Elements:
- **Paper & Ink Palette**: Creamy textured paper background (`#f8f6f1`), rich manga ink borders (`#1a1a1a`), and tactile offset shadows (`3px 3px 0px var(--ink)`).
- **Handwritten Typography**: Google Fonts integration (`Caveat`, `Patrick Hand`, `Plus Jakarta Sans`, `Inter`).
- **Interactive Micro-Animations**: Page transitions, magnetic ink cursor, floating doodle animations, ink underlines, and interactive hover cards.

---

## 🛠️ Tech Stack & Libraries Used

### **Core Technologies**
- **React 19**: Modern component-based frontend framework.
- **TypeScript**: Static typing for props, state, project data, and themes.
- **Vite 8**: Next-generation bundler with instant HMR and Rollup production builds.

### **Animation & Scroll Engines**
- **Framer Motion**: Hardware-accelerated component animations, layout transitions (`layoutId`), gesture handlers (`whileHover`, `whileTap`), and route transitions (`AnimatePresence`).
- **GSAP (GreenSock Animation Platform)**: Smooth timeline animations and scroll-based triggers.
- **Lenis Smooth Scroll (`@studio-freight/lenis`)**: Inertia-based smooth scroll physics engine.

### **Routing & State Management**
- **React Router DOM 7 (`HashRouter`)**: Seamless client-side routing supporting GitHub Pages deployment with project detail routes (`/project/:id`).
- **React Context API (`AppContext`)**: Global active section tracking, mobile navigation state, and smooth scroll control.

### **Styling & Assets**
- **Vanilla CSS3 & CSS Variables**: Modular design tokens (`--paper`, `--ink`, `--yellow`, `--font-nav`, `--font-sketch`).
- **Tailwind CSS v4**: Utility-first grid, flexbox, and responsive layout primitives.
- **Lucide React Icons**: Vector UI icons.

---

## 🌈 Key Features & Custom Engines

### 🎨 Dynamic 6-Color Accent Engine (`src/utils/theme.ts`)
On every page open or browser refresh, the application dynamically picks one of **6 curated anime sketchbook palettes** and applies them across CSS variables:
1. 🟨 **Sketchbook Gold** (`#f5c518`)
2. 🟦 **Anime Royal Blue** (`#2563eb`)
3. 🟩 **Emerald Green** (`#059669`)
4. 🟥 **Crimson Red** (`#dc2626`)
5. 🟧 **Electric Orange** (`#ea580c`)
6. 🟪 **Cyber Purple** (`#9333ea`)

- **Live Theme Switcher**: Visitors can click the **`🎨 Theme`** shuffle button in the navigation header at any time to instantly cycle colors without reloading.

---

### 🖼️ Base-Path Asset Resolution Engine (`src/utils/asset.ts`)
To prevent broken asset 404 errors when deploying under Vite sub-directories (e.g. `base: '/portiflio/'` on GitHub Pages):
- `getAssetUrl(path)` dynamically prepends `import.meta.env.BASE_URL` to all static image assets in `/public`.

---

### 🖋️ Manga Ink Text Selection System (`src/styles/globals.css`)
When selecting any text on the website:
- Selected text converts into deep manga black ink (`var(--selection-bg)`) with glowing gold/accent text (`var(--selection-color)`), giving a tactile manga highlight effect.

---

### ✨ Custom Ink Cursor & Micro-Interactions (`src/components/ui/CustomCursor.tsx`)
- Follows cursor position smoothly using custom spring physics.
- Automatically transforms dot size and ring diameter (`.cursor--hover`) when hovering over interactive buttons, links, and sketch cards.

---

### 🖋️ Hand-Drawn SVG Doodle System (`src/components/ui/Doodles.tsx`)
Custom vector SVG doodle primitives used throughout the interface:
- `InkUnderline`: Animated hand-drawn underline for active nav items and section headings.
- `SketchCircle`: Hand-drawn circle highlighting key hero metrics.
- `SparkleDoodle`: Floating 4-point star decorations (`anim-float`).
- `TapeStrip`: Decorative masking tape strip on sketch cards.
- `InkDivider`: Wavy paper divider line.

---

## 📂 Section-by-Section Breakdown

### 1. **Navigation Header** (`src/components/ui/Navigation.tsx`)
- Sticky sketchbook header bar with logo badge, status subtitle (`Sasi IT · 2024–2028`).
- Smooth section scroll links with animated ink underlines.
- Social action links (GitHub, LinkedIn) and live `🎨 Theme` shuffle button.
- Mobile animated drawer navigation.

### 2. **Home / Hero Section** (`src/sections/Home/index.tsx`)
- Editorial hero heading: *"I build software, AI systems, and creative digital experiences."*
- Interactive `phani_notebook.py` code terminal card displaying real-time developer specs.
- Quick action CTA buttons (`VIEW PROJECTS`, `GITHUB`, `LINKEDIN`).

### 3. **Projects Section & Detail Pages** (`src/sections/Projects/`)
- Grid of core software engineering projects with tags, tech badges, GitHub links, and live demos:
  1. 🎙️ **VAANI**: Real-Time Multilingual Voice Assistant (Python, Whisper, Ollama, TTS).
  2. 🔒 **ClipVault**: Encrypted Offline Clipboard Manager (Java, JavaFX, AES-256).
  3. 📝 **AI Exam Evaluator**: Automated Descriptive Answer Assessment System.
  4. 🏫 **College Complaint System**: Digital Campus Feedback & Ticketing Platform.
  5. 💰 **Expense Tracker**: Smart Financial Management & Budgeting App.
- **Dedicated Project Modal & Detail Routes** (`/project/vaani`, `/project/clipvault`, etc.) displaying full architecture breakdowns, features, screenshot showcases, and tech stack details.

### 4. **About Section** (`src/sections/About/index.tsx`)
- Developer profile card with profile photo (`phani_avatar.png`), education info, location (India), contact info (+91-9398459542, `phanikumarkoppisetti01@gmail.com`).
- Core software engineering philosophy, interests in local AI, LLMs, Linux systems, and full-stack software development.

### 5. **Skills Section** (`src/sections/Skills/index.tsx`)
- Categorized skill breakdown:
  - **Languages**: Python, Java, JavaScript, TypeScript, SQL, HTML/CSS.
  - **Frameworks & Libs**: React, Node.js, Express, FastAPI, JavaFX, Tailwind CSS.
  - **Tools & Platforms**: Git, GitHub, Linux, Docker, VS Code, Ollama, Whisper.
  - **Domains**: Full-Stack Dev, AI/LLMs, Systems Programming, Database Design.

### 6. **Journey / Experience Section** (`src/sections/Journey/index.tsx`)
- Timeline of academic milestones at Sasi Institute of Technology & Engineering (2024–2028), personal projects, software milestones, and technical growth.

### 7. **Beyond / Creative Media Section** (`src/sections/Beyond/index.tsx`)
- Creative audiovisual and experimental projects gallery showcasing UI/UX designs, video editing projects, and 3D creative media.

### 8. **Contact Section** (`src/sections/Contact/index.tsx`)
- Sunset rooftop sketchbook card with direct contact details, email button, phone button, social links, and quick email copy utility.

---

## 🎬 Animations, Motion Effects & Methods Called

| Animation Library | Method / Feature Used | Implementation Purpose |
| :--- | :--- | :--- |
| **Framer Motion** | `<motion.div>`, `<motion.button>` | Animating section entrances, cards, nav underlines, and buttons |
| **Framer Motion** | `initial`, `animate`, `exit` | Smooth element mounting/unmounting transitions |
| **Framer Motion** | `whileHover={{ scale: 1.02, y: -4 }}` | Micro-interaction lift on hoverable sketch cards |
| **Framer Motion** | `layoutId="nav-underline"` | Smooth sliding ink underline between active nav items |
| **GSAP** | `gsap.timeline()`, `ScrollTrigger` | Synchronized entrance sequences and scroll-driven reveal triggers |
| **Lenis Smooth Scroll** | `lenis.raf(time)`, `useLenis()` | Frame-rate independent inertia smooth scrolling across routes |
| **CSS Keyframes** | `@keyframes floatDoodle` | Continuous floating doodle animation (`anim-float`) |
| **Vite Engine** | `import.meta.env.BASE_URL` | Dynamic asset resolution across development and production base paths |

---

## 📁 Directory & File Structure

```
portiflio/
├── public/
│   ├── assets/
│   │   ├── brand/          # Logo & branding assets
│   │   └── profile/        # Developer avatar imagery
│   └── projects/           # Screenshot showcases for project detail pages
├── src/
│   ├── components/
│   │   └── ui/             # Navigation, Doodles, CustomCursor, Loader, SketchCard
│   ├── config/             # Projects data, Social links, Profile info
│   ├── context/            # AppContext (Navigation & Scroll state)
│   ├── hooks/              # useLenis smooth scroll hook
│   ├── sections/           # Home, About, Projects, Skills, Journey, Beyond, Contact
│   │   └── Projects/       # Individual project detail view components
│   ├── styles/             # globals.css (CSS Tokens & Selection styles)
│   ├── utils/              # asset.ts (Asset URL helper), theme.ts (Dynamic theme switcher)
│   ├── App.tsx             # Root router & layout
│   └── main.tsx            # Entry point & theme initializer
├── index.html              # Google Fonts & HTML metadata
├── package.json            # Dependencies & build scripts
└── vite.config.ts          # Vite build configuration (base: '/portiflio/')
```

---

## 🚀 Getting Started & Build Commands

### 1. **Install Dependencies**
```bash
npm install
```

### 2. **Run Development Server**
```bash
npm run dev
```
Open [http://localhost:5173/portiflio/](http://localhost:5173/portiflio/) in your browser.

### 3. **Production Build**
```bash
npm run build
```
Generates optimized static assets in the `/dist` directory.

### 4. **Preview Production Build**
```bash
npm run preview
```

---

*Crafted with ❤️ by Hemanth Naga Venkata Phanikumar · 2026*
