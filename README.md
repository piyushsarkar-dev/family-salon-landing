<div align="center">

  <img src="./public/images/street-facade.webp" alt="Family Salon — Classic Barbershop & Grooming" width="100%" />

  <h1>FAMILY SALON</h1>

  <p>
    <strong>Classic Barbershop &amp; Grooming — Scroll-Driven Single-Page Landing Experience</strong>
  </p>

  <p>
    Since 2004, Family Salon has been a home for classic barbering — precision haircuts, skin fades, beard trims, and hot-towel straight-razor shaves.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-0F141E?style=flat-square&logo=next.js&logoColor=F1EEE8" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-0F141E?style=flat-square&logo=react&logoColor=D2A65A" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6-0F141E?style=flat-square&logo=typescript&logoColor=F1EEE8" alt="TypeScript 6" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0F141E?style=flat-square&logo=tailwindcss&logoColor=D2A65A" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-0F141E?style=flat-square&logo=greensock&logoColor=F1EEE8" alt="GSAP ScrollTrigger" />
    <img src="https://img.shields.io/badge/License-MIT-B8893A?style=flat-square" alt="MIT License" />
  </p>

</div>

---

## Preview Gallery

All visuals below come directly from the existing images in `public/images/`:

| Interior Chair Scene | Our Story — Straight-Razor Craft |
| :---: | :---: |
| <img src="./public/images/chair-scene.webp" alt="Barbershop Chair Scene" width="100%" /> | <img src="./public/images/story-shave.webp" alt="Straight-Razor Shave Close-up" width="100%" /> |

| Slick Back | Buzz Cut | Modern Mullet | Curly Top |
| :---: | :---: | :---: | :---: |
| <img src="./public/images/service-slick-back.webp" alt="Slick Back" width="100%" /> | <img src="./public/images/service-buzz-cut.webp" alt="Buzz Cut" width="100%" /> | <img src="./public/images/service-modern-mullet.webp" alt="Modern Mullet" width="100%" /> | <img src="./public/images/service-curly-top.webp" alt="Curly Top" width="100%" /> |

---

## Features

- **Scroll-Driven Walk-In Hero (`WalkHero`)** — Pinned GSAP `ScrollTrigger` dolly transition from the night storefront facade into the live barbershop chair video with bottom gradient, italic serif payoff line, and responsive CTAs.
- **Accessible Fixed Navigation (`SiteHeader`)** — Animated burger-to-X morph, pre-scroll dark gradient scrim, frosted bone light mode over the sheet, fullscreen wipe overlay menu (`Story`, `Services`, `Prices`, `FAQ`), `Tab`/`Shift+Tab` focus trap, `Escape`-to-close, and background `inert` locking.
- **Our Story (`StorySection`)** — Two-column editorial layout with GSAP scroll-reveal typography and an intersection-aware seamless dual-player looping barber video.
- **Services Showcase (`ServicesSection`)** — Four-card grid (`Slick back`, `Buzz cut`, `Modern mullet`, `Curly top`) with staggered scroll rise and smooth vertical portrait parallax across desktop (`4 cols`), tablet (`2×2`), and mobile (`2×2`).
- **Pinned Printing Price List (`PriceListSection` + `CalculatorReceipt`)** — Three desk calculators (`Classic`, `Senior`, `Master`) whose LCD counters add up as torn-edge receipts print downward via `clip-path` and repeating SVG sawtooth masks. Pinned on desktop/tablet (`>= 768px`) and unpinned per-column on mobile (`< 768px`).
- **Editorial FAQ (`FaqSection`)** — Base UI Accordion (`src/components/shadcnui/accordion.tsx`) with smooth height/opacity transitions, numbered `DM Mono` indices, brass active states, and readable closed contrast on bone paper.
- **Monochrome Wordmark Spotlight Footer (`FooterSection`)** — Cursor-tracking radial spotlight illuminating the full-width `FAMILY SALON` display wordmark over obsidian `#08080A`, with smooth section navigation and `Back to top ↑`.
- **SEO & Structured Data** — Next.js `metadata` & `viewport`, OpenGraph, Twitter Card (`summary_large_image`), and JSON-LD `@graph` combining `HairSalon` and `FAQPage` schemas synced from `src/lib/constants.ts`.
- **Reduced Motion Support** — Honors `prefers-reduced-motion: reduce` for ambient animations.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React Compiler) |
| UI Library | [React 19](https://react.dev/) & [TypeScript 6](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) with fluid `--u` unit (`1440` / `1000` / `420`) |
| Animation & Smooth Scroll | [GSAP 3](https://gsap.com/) (`ScrollTrigger`, `@gsap/react`) + [Lenis](https://lenis.darkroom.engineering/) |
| Primitives & Icons | [@base-ui/react](https://base-ui.com/) Accordion + [lucide-react](https://lucide.dev/) |
| Typography | Google Fonts via `next/font/google`: **Archivo** (variable, `wdth 125`), **Instrument Serif** (italic), **Inter**, **DM Mono** |
| Tooling | ESLint 9, Prettier + `prettier-plugin-tailwindcss`, Bun / Node.js `>= 24` |

---

## Color Palette

| Token | Hex | Usage |
| --- | --- | --- |
| `dark` | `#0F141E` | Hero background, fullscreen menu overlay, theme color |
| `ink` | `#141821` | Headlines on bone sheet, ink buttons, light nav text |
| `brass` | `#B8893A` | Primary `Book now` button, active FAQ accents, receipt tier labels |
| `brass-hi` | `#D2A65A` | Wordmark over hero, hover accents |
| `bone` / `cream` | `#F1EEE8` | Editorial sheet background, light text over hero |
| `paper` | `#F7F4ED` | Printed calculator receipts |
| `footer` | `#08080A` | Monochrome spotlight footer background |

---

## Project Structure

```text
family-salon-landing/
├── public/
│   ├── favicon.ico
│   └── images/
│       ├── street-facade.webp
│       ├── chair-scene.webp
│       ├── story-shave.webp
│       ├── service-slick-back.webp
│       ├── service-buzz-cut.webp
│       ├── service-modern-mullet.webp
│       └── service-curly-top.webp
└── src/
    ├── app/
    │   ├── globals.css          # Tokens, fluid --u breakpoints, typography & masks
    │   ├── layout.tsx           # Google Fonts, SEO metadata, HairSalon & FAQPage JSON-LD
    │   └── page.tsx             # Mounts all 6 self-contained sections
    ├── components/
    │   └── shadcnui/
    │       └── accordion.tsx    # Base UI Accordion wrapper
    ├── custom-ui/
    │   ├── ActionButton.tsx     # Reusable brass, ghost, and ink buttons
    │   ├── CalculatorReceipt.tsx# Desk calculator LCD + torn-edge receipt
    │   ├── FaqSection.tsx       # Editorial numbered FAQ accordion
    │   ├── FooterSection.tsx    # Monochrome wordmark-spotlight footer
    │   ├── PriceListSection.tsx # Pinned/mobile GSAP receipt printing section
    │   ├── SeamlessLoopVideo.tsx# Dual-<video> seamless crossfade loop player
    │   ├── ServicesSection.tsx  # Staggered rise + parallax portrait grid
    │   ├── SiteHeader.tsx       # Fixed header, burger menu, focus trap & inert lock
    │   ├── StorySection.tsx     # Two-column editorial story & looping video
    │   └── WalkHero.tsx         # Pinned scroll dolly hero & chair payoff
    └── lib/
        ├── constants.ts         # Brand info, assets, services, pricing, FAQ data
        ├── fonts.ts             # next/font/google loaders
        ├── gsap-setup.ts        # GSAP ScrollTrigger & useGSAP registration
        ├── scroll-controller.ts # Shared Lenis + GSAP ticker & nav pub/sub
        ├── types.ts             # Shared TypeScript interfaces
        └── utils.ts             # Class name merge utility
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 24.x` (or [Bun](https://bun.sh/) `>= 1.x` — recommended, matches `bun.lock`)

### 1. Clone the repository

```bash
git clone https://github.com/piyushsarkar-dev/family-salon-landing.git
cd family-salon-landing
```

### 2. Install dependencies

```bash
bun install
# or
npm install
```

### 3. Run the development server

```bash
bun run dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build & run

```bash
bun run build
bun run start
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Compile and build for production |
| `bun run start` | Start the production server |
| `bun run lint` | Run ESLint across the project |
| `bun run prod` | Run `eslint && next build && next start` |
| `bunx tsc --noEmit` | Run strict TypeScript type checking |

---

## Environment Variables (Optional)

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL used for OpenGraph, Twitter Card, and JSON-LD image URLs | `http://localhost:3000` |

Create a `.env.local` file for deployment if needed:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## Media Credits

- Storefront, chair scene, story still, and haircut portraits are stored locally under `public/images/`.
- Looping barbershop videos stream directly from royalty-free **Coverr** 1080p MP4 URLs (no local video files committed).

---

## License

Licensed under the [MIT License](./LICENSE) © [Piyush Sarkar](https://github.com/piyushsarkar-dev/family-salon-landing).
