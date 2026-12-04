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
* **Multilingual Architecture (English & French):**
  * Localized URL routing (`/en`, `/fr`, `/en/projects`, `/fr/projects`) powered by `@nuxtjs/i18n`.
  * Complete translation of all portfolio copy, section headers, project case studies, and SEO metadata.
* **100% Authentic Profile & Projects:**
  * Fullstack & Senior Backend Engineer · Software Craftsman (KIABI, Decathlon, Leroy Merlin, Adeo, MYSTIOS).
  * Real enterprise case studies (POPI, Sequoya, spikeelabs) and open-source references (Spring Boot 3 Clean Architecture WebFlux, Hexagonal Architecture, ApiFirstApp).
  * Verified Credly certification badges (Terraform, GCP, Datadog, Scrum, Redis).
  * Medium technical publications.
* **Static Site Generation & GitHub Pages Ready:**
  * Automated GitHub Actions CI/CD workflow (`.github/workflows/deploy.yml`) pre-configured for `jugurta.github.io`.

---

## 📁 Project Architecture

```text
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css                  # Tailwind CSS v4 & @nuxt/ui imports
│   ├── components/
│   │   ├── common/
│   │   │   └── SectionHeading.vue        # Standardized section headings
│   │   ├── home/
│   │   │   ├── HeroSection.vue           # Bio, avatar, status indicator, stats
│   │   │   ├── AboutSection.vue          # Background, Muay Thai balance, academic degree
│   │   │   ├── ExperienceSection.vue     # Timeline (Kiabi, Decathlon, Leroy Merlin, Adeo, spikeelabs, Consulting)
│   │   │   ├── ProjectsSection.vue       # Featured project showcase
│   │   │   ├── SkillsSection.vue         # Grouped technical proficiencies
│   │   │   ├── CertificationsSection.vue # Credly badges
│   │   │   ├── ArticlesSection.vue       # Medium technical publications
│   │   │   └── ContactSection.vue        # Pre-filled email drafter & socials
│   │   ├── layout/
│   │   │   ├── AppHeader.vue             # Sticky navbar, brand logo, mobile drawer
│   │   │   ├── AppFooter.vue             # Status pill, links, back to top
│   │   │   ├── ColorSelector.vue         # 13-swatch dynamic palette picker
│   │   │   ├── ThemeSelector.vue         # Light/Dark/System toggle
│   │   │   └── LanguageSelector.vue      # EN/FR switcher
│   │   └── projects/
│   │       ├── ProjectCard.vue           # Card with mockups, tech badges, links
│   │       └── ProjectModal.vue          # Detailed architecture overview dialog
│   ├── composables/
│   │   ├── usePortfolio.ts               # Typed data access
│   │   └── useThemeCustomizer.ts         # Palette selection & cookie sync
│   ├── data/
│   │   ├── profile.ts                    # Identity, socials, bio
│   │   ├── experience.ts                 # Missions & achievements
│   │   ├── projects.ts                   # Projects, tags, mockups
│   │   ├── skills.ts                     # Grouped technical stack
│   │   ├── certifications.ts             # Badges & verification URLs
│   │   └── articles.ts                   # Medium articles data
│   ├── layouts/
│   │   └── default.vue                   # Header, slot, Footer
│   ├── pages/
│   │   ├── index.vue                     # Full interactive single-page experience
│   │   └── projects/
│   │       └── index.vue                 # Archive with category filtering
│   └── app.vue                           # Root UApp wrapper
├── i18n/
│   └── locales/
│       ├── en.json                       # Comprehensive English dictionary
│       └── fr.json                       # Comprehensive French dictionary
├── public/
│   ├── images/
│   │   ├── avatar.png                    # Jugurtha's avatar
│   │   ├── projects/                     # Project previews (POPI, Sequoya, spikeelabs)
│   │   └── certifications/               # Official Credly badges
│   └── favicon.png
├── .github/
│   └── workflows/
│       └── deploy.yml                    # Automated GitHub Pages CI/CD workflow
├── nuxt.config.ts                        # Nuxt 4, Nuxt UI, i18n, Nitro prerender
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

### Static Site Generation (GitHub Pages)

```bash
# Generate static HTML files in .output/public
npm run generate
```

---

## 🚢 GitHub Pages Deployment

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete Nuxt 4 portfolio redesign"
   git branch -M main
   git remote add origin https://github.com/jugurta/jugurta.github.io.git
   git push -u origin main
   ```
2. In your GitHub repository settings:
   * Go to **Settings** > **Pages**.
   * Under **Build and deployment**, select **Source: GitHub Actions**.
3. Every push to `main` will automatically build, generate static assets, and deploy to [https://jugurta.github.io/](https://jugurta.github.io/).

---

## 📜 License

Created by **Jugurtha AIT OUFELLA** (MYSTIOS). All rights reserved.
