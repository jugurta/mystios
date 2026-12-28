# Jugurtha AIT OUFELLA — Personal Developer Portfolio

> Premium, interactive, multilingual developer portfolio built with **Nuxt 4**, **Nuxt UI v4**, **Vue 3**, **TypeScript**, and **Tailwind CSS v4**, inspired by the design philosophy and visual craftsmanship of [ui.nuxt.com](https://ui.nuxt.com/).

[![Nuxt 4](https://img.shields.io/badge/Nuxt-4.7.1-00DC82?logo=nuxt.js&logoColor=white)](https://nuxt.com)
[![Nuxt UI](https://img.shields.io/badge/Nuxt%20UI-v4.13.1-00DC82?logo=nuxt.js&logoColor=white)](https://ui.nuxt.com)
[![Vue 3](https://img.shields.io/badge/Vue.js-3.5-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

---

## 🌟 Highlights

* **Nuxt UI v4 First-Class Aesthetic:**
  * Thin, subtle borders, rounded containers, semantic tokens (`border-default`, `bg-default`, `text-highlighted`, `text-muted`).
  * Full integration of native Nuxt UI components: `UApp`, `UContainer`, `UButton`, `UBadge`, `UPopover`, `UDropdownMenu`, `UModal`, `USlideover`, `UFormField`, `UInput`, `UTextarea`.
* **Dynamic 13-Color Theming System:**
  * Interactive popover palette selector in navigation bar supporting:
    **Green, Blue, Indigo, Purple, Violet, Pink, Rose, Orange, Amber, Yellow, Red, Teal, Cyan**.
  * Dynamically updates `appConfig.ui.colors.primary`, propagating semantic CSS variables to buttons, badges, links, active navigation, and focus rings.
  * Preferences stored in cookie + reactive state to eliminate flash on reload.
* **Light / Dark / System Appearance Modes:**
  * Full dark mode support using `@nuxtjs/color-mode` integrated into Nuxt UI design tokens.
* **Interactive AI Mode (`/en/ai`, `/fr/ai`):**
  * 100% local, zero-API-key conversational assistant powered directly by structured portfolio data (`app/utils/portfolioAssistant.ts` & `app/components/ai/PortfolioAssistant.vue`).
  * Bilingual (EN/FR), accent-insensitive matching across companies, projects, technologies, certifications, articles, and contact details with starter prompts, rich inline cards, contextual follow-ups, and quick launchers in the header and hero.
* **Interactive Game Mode (`/en/game`, `/fr/game`):**
  * 2D side-scrolling platformer resume (`PortfolioPlatformer.vue`) featuring playable career zones, tech collectibles, and dynamic canvas rendering.
* **Multilingual Architecture (English & French):**
  * Localized URL routing (`/en`, `/fr`, `/en/projects`, `/fr/projects`, `/en/ai`, `/fr/ai`, `/en/game`, `/fr/game`, `/en/blog`, `/fr/blog`) powered by `@nuxtjs/i18n`.
  * Complete translation of all portfolio copy, section headers, project case studies, AI Mode, Game Mode, and SEO metadata.
* **Performance & Production Optimizations:**
  * Nitro public asset compression (`compressPublicAssets: true`) and immutable `Cache-Control` headers for `/images/**` in `nuxt.config.ts` and `vercel.json`.
  * Route-level code splitting: lazy-loaded `ProjectModal` (`defineAsyncComponent`) and extracted `readingTime.ts` so `/blog` does not bundle `marked` or `isomorphic-dompurify`.
  * Asset & rendering optimizations: `fetchpriority="high"` + `decoding="async"` on the hero avatar, `decoding="async"` on lazy images, and lazy fallback hero sprite loading in `gameRenderer.ts`.
  * Database & API efficiency: bounded `pg` pool, deduplicated cold-start schema initialization (`schemaPromise`), `idx_blog_posts_published_date` index, and `Cache-Control` headers on public blog endpoints (`private, no-store` for admin draft previews).
* **100% Authentic Profile & Projects:**
  * Fullstack & Senior Backend Engineer · Software Craftsman (KIABI, Decathlon, Leroy Merlin, Adeo, MYSTIOS).
  * Real enterprise case studies (POPI, Sequoya, spikeelabs) and open-source references (Spring Boot 3 Clean Architecture WebFlux, Hexagonal Architecture, ApiFirstApp).
  * Verified Credly certification badges (Terraform, GCP, Datadog, Scrum, Redis).
  * Medium technical publications.
* **Static Site Generation & GitHub Pages Ready:**
  * Automated GitHub Actions CI/CD workflow (`.github/workflows/build.yml`) pre-configured for `jugurta.github.io`.

---

## 📁 Project Architecture

```text
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css                  # Tailwind CSS v4 & @nuxt/ui imports
│   ├── components/
│   │   ├── ai/
│   │   │   └── PortfolioAssistant.vue    # Local bilingual AI chat interface
│   │   ├── common/
│   │   │   └── SectionHeading.vue        # Standardized section headings
│   │   ├── game/
│   │   │   └── PortfolioPlatformer.vue   # Interactive 2D platformer resume
│   │   ├── home/
│   │   │   ├── HeroSection.vue           # Bio, avatar, status indicator, stats, mode launchers
│   │   │   ├── AboutSection.vue          # Background, Muay Thai balance, academic degree
│   │   │   ├── ExperienceSection.vue     # Timeline (Kiabi, Decathlon, Leroy Merlin, Adeo, spikeelabs, Consulting)
│   │   │   ├── ProjectsSection.vue       # Featured project showcase
│   │   │   ├── SkillsSection.vue         # Grouped technical proficiencies
│   │   │   ├── CertificationsSection.vue # Credly badges
│   │   │   ├── ArticlesSection.vue       # Medium technical publications
│   │   │   └── ContactSection.vue        # Pre-filled email drafter & socials
│   │   ├── layout/
│   │   │   ├── AppHeader.vue             # Sticky navbar, AI/Game pills, brand logo, mobile drawer
│   │   │   ├── AppFooter.vue             # Status pill, links, back to top
│   │   │   ├── ColorSelector.vue         # 13-swatch dynamic palette picker
│   │   │   ├── ThemeSelector.vue         # Light/Dark/System toggle
│   │   │   └── LanguageSelector.vue      # EN/FR switcher
│   │   └── projects/
│   │       ├── ProjectCard.vue           # Card with mockups, tech badges, links
│   │       └── ProjectModal.vue          # Lazy-loaded architecture overview dialog
│   ├── composables/
│   │   ├── usePortfolio.ts               # Typed data access
│   │   └── useThemeCustomizer.ts         # Palette selection & cookie sync
│   ├── data/
│   │   ├── profile.ts                    # Identity, socials, bio
│   │   ├── experience.ts                 # Missions & achievements
│   │   ├── projects.ts                   # Projects, tags, mockups
│   │   ├── skills.ts                     # Grouped technical stack
│   │   ├── certifications.ts             # Badges & verification URLs
│   │   ├── articles.ts                   # Medium articles data
│   │   ├── gameWorld.ts                  # Platformer zones & level layout
│   │   └── techIcons.ts                  # Icon mappings for tech collectibles
│   ├── layouts/
│   │   └── default.vue                   # Header, slot, Footer
│   ├── pages/
│   │   ├── index.vue                     # Full interactive single-page experience
│   │   ├── ai.vue                        # Interactive AI Mode assistant page
│   │   ├── game.vue                      # Interactive Game Mode platformer page
│   │   ├── projects/
│   │   │   └── index.vue                 # Archive with category filtering
│   │   ├── blog/
│   │   │   ├── index.vue                 # Blog listing & search/tag filtering
│   │   │   └── [slug].vue                # Individual blog post view
│   │   └── admin/
│   │       ├── index.vue                 # Blog management dashboard
│   │       └── login.vue                 # Admin authentication page
│   ├── utils/
│   │   ├── portfolioAssistant.ts         # Local bilingual AI intent engine
│   │   ├── gameRenderer.ts               # Canvas rendering & sprite caching
│   │   ├── markdown.ts                   # Markdown rendering & sanitization
│   │   └── readingTime.ts                # Reading time estimator
│   └── app.vue                           # Root UApp wrapper
├── server/
│   ├── api/
│   │   ├── auth/                         # Admin login/logout/session endpoints
│   │   ├── blogs/                        # Public blog endpoints with caching
│   │   └── admin/blogs/                  # Protected CRUD blog endpoints
│   └── utils/
│       ├── auth.ts                       # HMAC session signing & verification
│       ├── db.ts                         # Bounded pg pool & schema init
│       └── slug.ts                       # Slug generator
├── tests/
│   ├── components/                       # Vue component tests
│   ├── composables/                      # Composable unit tests
│   ├── data/                             # Portfolio data & i18n integrity tests
│   ├── server/                           # Auth, slug & markdown tests
│   └── utils/
│       └── portfolioAssistant.test.ts    # AI Mode unit tests
├── i18n/
│   └── locales/
│       ├── en.json                       # Comprehensive English dictionary
│       └── fr.json                       # Comprehensive French dictionary
├── public/
│   ├── images/
│   │   ├── avatar.png                    # Jugurtha's avatar
│   │   ├── game/                         # Game Mode backgrounds & sprites
│   │   ├── projects/                     # Project previews (POPI, Sequoya, spikeelabs)
│   │   └── certifications/               # Official Credly badges
│   └── favicon.png
├── nuxt.config.ts                        # Nuxt 4, Nuxt UI, i18n, routeRules, Nitro prerender
├── vercel.json                           # Security & immutable image caching headers
├── app.config.ts                         # Semantic color defaults
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js `^20.18.0` or `^22.0.0` or `^24.0.0`
* npm `^10.0.0` or `^11.0.0`

### Installation

```bash
# Install dependencies
npm install
```

### Development Server

```bash
# Start dev server on http://localhost:3000
npm run dev
```

### Production Build & Preview

```bash
# Build the application
npm run build

# Preview production server locally
npm run preview
```

### Testing

```bash
# Run the test suite once
npm test

# Run tests in watch mode
npm run test:watch
```

### Static Site Generation (GitHub Pages)

```bash
# Generate static HTML files in .output/public
npm run generate
```

## 📜 License

Created by **Jugurtha AIT OUFELLA** (MYSTIOS). All rights reserved.
