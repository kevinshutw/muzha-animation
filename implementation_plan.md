# Muzha Animation Studio — Implementation Plan

> Reference implementation plan documenting the deployed static multi-page architecture for **Muzha Animation** (`muzha-animation`), based on the existing repository files and project PRD requirements. *(Note: no standalone `PRD.md` file is present in the repository root; requirements are derived from the Muzha Animation PRD specification provided during build.)*

---

## 1. Folder Tree

Pure static HTML5, CSS3, ES6+ JavaScript, and local JPEG assets—designed to serve directly from GitHub Pages with **no** `package.json`, `node_modules`, bundler, CSS framework, or frontend JS framework.

```text
muzha-animation/
├── .gitattributes
├── implementation_plan.md        # Architecture, tokens, layout & asset documentation
├── index.html                    # Home — hero showcase, featured works, capabilities, CTA
├── about.html                    # About — philosophy, studio facts, 4 pipeline pillars, FAQ
├── works.html                    # Works — category filters, 6-project grid, detail modal
├── contact.html                  # Contact — inquiry details, availability, validated form
├── style.css                     # Shared stylesheet (:root tokens, layout, RWD breakpoints)
├── script.js                     # Shared vanilla ES6+ script with DOM existence guards
└── img/                          # Optimized progressive JPEG visual assets (~1.1 MB total)
    ├── hero-pavilion.jpg         # 1344×756 (16:9) — Hero showcase plate
    ├── about-lighting-plate.jpg  # 700×525  (4:3)  — About page material/lighting plate
    ├── work-tea-house.jpg        # 1152×864 (4:3)  — 3D & Lighting: Quiet Steeping
    ├── work-lantern-alley.jpg    # 1152×864 (4:3)  — 3D & Lighting: Hillside Steps at Blue Hour
    ├── work-character-courier.jpg# 1152×864 (4:3)  — Characters: Rainy Route Courier
    ├── work-character-artisan.jpg# 1152×864 (4:3)  — Characters: The Kiln Keeper
    ├── work-motion-monsoon.jpg   # 1152×864 (4:3)  — Motion: After the Monsoon
    └── work-motion-dusk.jpg      # 840×630  (4:3)  — Motion: First Mist Over Muzha
```

---

## 2. `:root` CSS Variables & RWD Breakpoints

All design tokens are defined once inside `:root` in `style.css`.

### Core PRD Color Tokens

| Custom Property | Value | Role |
| --- | --- | --- |
| `--bg-color` | `#F6F5F2` | Warm off-white paper page background |
| `--surface-color` | `#FFFFFF` | Card, modal, form, and footer surface |
| `--border-color` | `#E2DDD5` | Hairline borders and section dividers |
| `--primary-color` | `#1F2933` | Deep slate charcoal for headings, nav, primary buttons, CTA band |
| `--accent-color` | `#C86D51` | Terracotta accent for eyebrows, active indicators, highlights, CTAs |
| `--accent-hover` | `#B15B41` | Hover state for terracotta accent buttons |
| `--text-color` | `#2A2E33` | Primary body text |
| `--muted-text` | `#5F666D` | Secondary/caption text and inactive nav links |

### Supporting Neutral & Feedback Tokens

| Custom Property | Value | Role |
| --- | --- | --- |
| `--surface-subtle` | `#EFECE6` | Image placeholder backdrop during load |
| `--primary-hover` | `#141B22` | Hover state for primary charcoal buttons |
| `--accent-soft` | `#F7ECE8` | Soft terracotta tint |
| `--error-color` | `#A63A3A` | Inline form validation errors and invalid input borders |
| `--success-color` | `#2D6249` | Confirmation panel heading |
| `--success-soft` | `#EDF4F0` | Confirmation panel background |

### Typography, Layout, Elevation & Motion Tokens

| Custom Property | Value | Role |
| --- | --- | --- |
| `--font-sans` | `"Inter", "Noto Sans TC", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Primary editorial sans-serif stack (Google Fonts + system fallback) |
| `--container-max` | `1180px` | Max content container width |
| `--header-height` | `76px` | Sticky header height and mobile drawer top offset |
| `--radius-sm` | `4px` | Buttons, inputs, tags, close buttons |
| `--radius-md` | `6px` | Cards, figures, CTA band, modal dialog |
| `--shadow-card-hover` | `0 12px 30px -14px rgba(31, 41, 51, 0.14)` | Subtle paper lift on card hover |
| `--shadow-modal` | `0 28px 64px -18px rgba(31, 41, 51, 0.28)` | Modal dialog elevation |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Shared easing curve |
| `--transition-fast` | `180ms var(--ease-out)` | Hover, focus, link, and button transitions |
| `--transition-base` | `280ms var(--ease-out)` | Drawer, accordion, card, and modal transitions |

### Responsive Web Design (RWD) Breakpoints

| Media Query | Key Layout Adjustments |
| --- | --- |
| **Desktop (`> 1024px`)** | Base layout: `32px` container horizontal padding, 3-column `.works-grid`, 4-column `.capabilities-grid`, 2-column `.pipeline-grid`, asymmetric split grids for `.hero-top`, `.about-split`, `.faq-layout`, and `.contact-grid`, 3-column `.footer-grid`. |
| **`@media (max-width: 1024px)`** | `.works-grid` and `.capabilities-grid` drop to 2 columns; `.hero-top`, `.about-split`, `.faq-layout`, and `.contact-grid` stack to 1 column (`gap: 36px`); `.cta-band` stacks vertically with left-aligned actions; `.footer-grid` becomes 2 columns. |
| **`@media (max-width: 768px)`** | Container padding tightens to `20px`; section spacing reduces (`64px 0`, hero `48px 0 64px`); `.menu-toggle` hamburger button appears; `.site-nav` becomes a fixed full-width dropdown drawer below `--header-height` (toggled via `.is-open`); `.works-grid`, `.capabilities-grid`, `.pipeline-grid`, `.form-row`, `.modal-specs`, `.studio-facts`, and `.footer-grid` collapse to 1 column; `.section-header`, `.hero-caption`, and `.footer-bottom` stack vertically; card/modal paddings tighten to `24px`. |
| **`@media (prefers-reduced-motion: reduce)`** | Disables smooth scrolling and clamps transition/animation durations to `0.01ms` for reduced-motion accessibility. |

---

## 3. Shared Navbar Structure, Active States & Page Sections

### Shared Header & Navigation (All 4 Pages)

- **Landmarks & Accessibility:** Skip-to-content link (`.skip-link` → `#main-content`), sticky `<header class="site-header">` with translucent warm-paper backdrop, and `aria-label="Primary navigation"` on `<nav class="site-nav" id="site-nav">`.
- **Brand Wordmark:** `<a class="brand" href="index.html">` featuring a two-frame inline SVG monogram (`#1F2933` charcoal + `#C86D51` terracotta) paired with `Muzha Animation`. Matching inline SVG favicon (`<link rel="icon" type="image/svg+xml">`) is included in every page `<head>`.
- **Relative Links Only (No Leading Slashes):**
  - `href="index.html"` — `Home`
  - `href="about.html"` — `About`
  - `href="works.html"` — `Works`
  - `href="contact.html"` — `Contact`
- **Active State Per Page:**
  - `index.html`: `Home` carries `class="nav-link active"` and `aria-current="page"`.
  - `about.html`: `About` carries `class="nav-link active"` and `aria-current="page"`.
  - `works.html`: `Works` carries `class="nav-link active"` and `aria-current="page"`.
  - `contact.html`: `Contact` carries `class="nav-link active"` and `aria-current="page"`.
  - Desktop styling displays a `2px` `--accent-color` underline via `.nav-link.active::after`; mobile (`<= 768px`) hides the underline and switches `.nav-link.active` text to `--accent-color` (`font-weight: 600`).
- **Mobile Toggle:** `<button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="site-nav">` animates three bars into a close icon when open. Managed in `script.js` with auto-close on nav link click, outside click, `Escape` key, or resize above `768px`.

### Shared Footer (All 4 Pages)

- 3-column `.footer-grid`: Studio brand + tagline, Quick Navigation links (`index.html`, `about.html`, `works.html`, `contact.html`), and Contact summary (`studio@muzha-animation.tw`, Muzha, Wenshan District, Taipei).
- Bottom bar (`.footer-bottom`): `© 2026 Muzha Animation. All rights reserved.` and edition label.

### Page Sections Breakdown

1. **`index.html` — Home**
   - **Hero Showcase (`.hero`):** Split headline/lead (`<h1>` *"Quiet worlds built with light, texture, and motion."*), primary CTA (`works.html`) + quiet text link (`contact.html`), and full-width 16:9 figure (`img/hero-pavilion.jpg`) with metadata caption.
   - **Featured Projects (`.section--bordered`):** 3-column `.works-grid` showcasing `Quiet Steeping` (`works.html#tea-room`), `Rainy Route Courier` (`works.html#rainy-route`), and `After the Monsoon` (`works.html#after-monsoon`).
   - **Capabilities (`.section--surface`):** 4-column `.capabilities-grid` (`01 3D Environments`, `02 Atmospheric Lighting`, `03 Character Design`, `04 Short-Form Motion`).
   - **Studio Inquiry Callout (`.cta-band`):** Charcoal band inviting Q1–Q2 2027 collaborations with terracotta CTA linking to `contact.html`.

2. **`about.html` — About**
   - **Page Intro (`.page-intro`):** `<h1>` *"Observation first, rendered second."* and studio context lead.
   - **Studio Story & Philosophy (`.about-split`):** Editorial narrative + 3-column `.studio-facts` (`Taipei`, `4 Stages`, `Remote-Ready`) paired with `img/about-lighting-plate.jpg`.
   - **Core Pipeline Pillars (`.section--surface`):** 2×2 `.pipeline-grid` covering `Lookdev`, `Lighting`, `Rigging`, and `Editing` with deliverables.
   - **FAQ Accordion (`.faq-layout`):** 5 accessible `<button class="faq-trigger" aria-expanded>` items (`#faq-accordion`) wired to `script.js`. First item starts expanded (`is-open`).
   - **CTA Band:** Links to `contact.html`.

3. **`works.html` — Works**
   - **Page Intro (`.page-intro`):** `<h1>` *"Selected works & visual studies"*.
   - **Category Filter Bar (`.filter-bar`):** `#works-filter` buttons (`All`, `3D & Lighting`, `Characters`, `Motion`) using `data-filter` / `aria-pressed`, paired with live counter `#works-count` (`aria-live="polite"`).
   - **Projects Grid (`#works-grid`):** 6 filterable `<article class="work-card">` items tagged with `data-category` (`3d-lighting`, `characters`, `motion`) and `data-*` metadata for the modal (`#tea-room`, `#hillside-steps`, `#rainy-route`, `#kiln-keeper`, `#after-monsoon`, `#first-mist`).
   - **Project Detail Notes Modal (`#project-modal`):** Accessible `role="dialog" aria-modal="true"` preview displaying image, category, year, notes, scope, schedule/runtime, deliverable format, and inquiry CTA. Supports close button, dismiss button, backdrop click, `Escape` key, focus restoration, initial URL hash deep-link, and `hashchange` updates.
   - **CTA Band:** Links to `contact.html`.

4. **`contact.html` — Contact**
   - **Page Intro (`.page-intro`):** `<h1>` *"Start a conversation"*.
   - **Contact Grid (`.contact-grid`):**
     - Left column: Direct email (`mailto:studio@muzha-animation.tw`), Taipei UTC+8 studio base, portfolio notes, and `.availability-box` (`Q1–Q2 2027`).
     - Right column: `.form-card` containing `#contact-form` (`novalidate`) with `Name`, `Email`, `Project Scope` (`<select>`), and `Project Message` (`<textarea>`). Inline validation errors render per field via `aria-invalid` / `aria-describedby`. Valid submission displays `#form-confirmation` with a summary built safely via DOM text nodes and a `#reset-form-btn` control.

### `script.js` Existence Guards

Every feature block is wrapped inside an element check so zero console errors occur across pages:
- Mobile menu toggle: `if (menuToggle && siteNav)`
- Category filtering: `if (filterGroup && worksGrid)`
- Project modal & hash navigation: `if (projectModal && worksGrid)`
- FAQ accordion: `if (faqAccordion)`
- Contact form validation: `if (contactForm)`

---

## 4. Image Asset List (`img/`)

All assets are progressive JPEGs stored locally under `img/` and referenced with relative paths (`img/<filename>`).

| Filename | Dimensions | Aspect Ratio | Size | Used On | Description |
| --- | --- | --- | --- | --- | --- |
| `hero-pavilion.jpg` | 1344 × 756 | `16:9` | 219.8 KB | `index.html` (Hero) | Atmospheric 3D architectural render of a minimalist timber and concrete hillside pavilion lit by warm lanterns in the misty tea hills of Muzha at dusk. |
| `about-lighting-plate.jpg` | 700 × 525 | `4:3` | 101.4 KB | `about.html` (Philosophy) | Material and roughness calibration detail plate cropped from *Dusk Tea Pavilion*, focusing on cedar slats, warm floor lanterns, raw concrete, and rain-wet slate stone. |
| `work-tea-house.jpg` | 1152 × 864 | `4:3` | 150.7 KB | `index.html` (Featured), `works.html` (`3D & Lighting`) | Overcast north-light interior 3D study of a minimalist wooden tea room overlooking misty bamboo hills with a steaming terracotta teapot. |
| `work-lantern-alley.jpg` | 1152 × 864 | `4:3` | 210.0 KB | `works.html` (`3D & Lighting`) | Blue-hour twilight render of a quiet hillside concrete staircase alley after rain, balancing cool slate reflections with warm wall sconces and mist. |
| `work-character-courier.jpg` | 1152 × 864 | `4:3` | 59.0 KB | `index.html` (Featured), `works.html` (`Characters`) | Stylized 3D character turnaround render of a young bicycle courier in a waxed slate raincoat, terracotta scarf, and canvas satchel against an off-white studio backdrop. |
| `work-character-artisan.jpg` | 1152 × 864 | `4:3` | 100.2 KB | `works.html` (`Characters`) | Stylized 3D three-quarter portrait bust of an elderly ceramicist artisan wearing an oat linen apron and thin round brass spectacles. |
| `work-motion-monsoon.jpg` | 1152 × 864 | `4:3` | 197.4 KB | `index.html` (Featured), `works.html` (`Motion`) | Close-up animated short still of raindrop ripples spreading across a mossy stone courtyard basin beside a glowing lantern and drifting maple leaf. |
| `work-motion-dusk.jpg` | 840 × 630 | `4:3` | 132.5 KB | `works.html` (`Motion`) | Wide-to-medium title sequence frame extracted from *Dusk Tea Pavilion*, capturing lantern-lit cedar eaves opening toward misty terraced tea ridges at dusk. |
