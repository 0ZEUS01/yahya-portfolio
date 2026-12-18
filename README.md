# Yahya Zini — Personal Portfolio

> **Salesforce Developer & Full Stack Software Engineer** · *30-second scannable, zero-backend portfolio*

![Theme: Warm Cream #F7F5F0](https://img.shields.io/badge/Light_BG-%23F7F5F0-F7F5F0?style=flat-square&labelColor=1E1916&color=F7F5F0)
![Accent: Burgundy #6E1D2B](https://img.shields.io/badge/Accent-%236E1D2B-6E1D2B?style=flat-square&labelColor=1E1916)
![Dark: Espresso #14110F](https://img.shields.io/badge/Dark_BG-%2314110F-14110F?style=flat-square&labelColor=1E1916&color=14110F)
![Next.js 16](https://img.shields.io/badge/Next.js-16-1E1916?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-6E1D2B?style=flat-square)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-1E1916?style=flat-square)
![Release](https://img.shields.io/badge/Release-v1.0.0-6E1D2B?style=flat-square)

---

## Overview

A fast, zero-database personal portfolio engineered for quick scanning by hiring managers, technical leads, and collaborators. Content is stored as structured Markdown files with YAML frontmatter under `/content` and rendered via modular Next.js App Router views.

### Visual Identity & Theme Tokens

Styled to match the portrait palette across both **Light** and **Dark** modes (persisted via `localStorage` and toggled in the navigation bar):

| Token Role | Light Mode | Dark Mode | Purpose |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `#F7F5F0` | `#14110F` | Warm paper / deep espresso backdrop |
| **Card Surface** | `#FFFDF9` | `#1D1816` | Elevated content cards |
| **Subtle Surface** | `#EFEAE1` | `#28211E` | Badges, code chips, and media frames |
| **Primary Ink** | `#1E1916` | `#F5F1EA` | High-contrast headings and key copy |
| **Secondary Ink** | `#574E47` | `#B8AFA4` | Supporting labels and metadata |
| **Burgundy Accent** | `#6E1D2B` | `#B83B50` | Primary actions, highlights, and accents |
| **Stone Border** | `#E2DBD0` | `#342B27` | Clean structural dividers |

---

## Pages & Features

The language switch keeps the current page. Legacy links to `/` and `/experience` redirect to English. Edit French copy in `content/fr.json` using the same project and experience IDs as in the Markdown files. Untranslated entries fall back to English. Both languages use the same media and contact links.

- **Home (`/en`, `/fr`)**
  - **Scannable Intro & Portrait:** Location/availability badge, headline, concise impact bullets, and portrait card (`next/image`).
  - **Direct Contact:** Clickable `mailto:` and `tel:` links paired with profile/social action buttons.
  - **Featured Projects (Top 3):** Opens a viewer at 80% of viewport width and height. Click outside, select × or press Escape to close. Supports video (`demoVideoUrl`) or a preview image (`imageUrl` with `/images/project-placeholder.svg` fallback), plus **Need**, **Build**, **Outcome**, and stack chips.
  - **Other Projects:** Compact list of additional engineering, mobile, backend, and ML builds.
  - **Education:** Degrees, institutions, periods, and program notes.
- **Experience (`/en/experience`, `/fr/experience`)**
  - **Role Timeline:** Chronological roles, summaries, key achievements, and stack tags.
  - **Endorsements (Conditional):** Automatically renders a general **Endorsements** section (with photo, name, role, and quote) once entries are added to `content/endorsements.md`; stays hidden when empty.
- **Health Check (`/api/health`)**
  - Returns HTTP `200` with content item counts for container and uptime checks.

---

## Project Structure

```text
yahya-portfolio/
├── .github/workflows/ci-dev.yml   # Lint, typecheck, build & Docker CI on dev
├── content/
│   ├── profile.md                 # Profile, highlights, education & contact links
│   ├── projects.md                # Featured (top 3) & other projects
│   ├── experience.md              # Work experience entries
│   └── endorsements.md            # General endorsements (hidden when empty)
├── deploy/
│   └── production.compose.yml     # Production Compose template
├── public/images/                 # Portrait & project preview assets
├── src/
│   ├── app/                       # App Router pages, layout, globals.css & /api/health
│   ├── components/                # Navbar, HomeSection & ExperienceSection
│   ├── models/                    # TypeScript domain interfaces
│   └── services/                  # Markdown loader, domain services & URL sanitization
├── Dockerfile                     # Multi-stage standalone build (node:24-alpine)
└── docker-compose.yml             # Local container orchestration
```

---

## Quick Start

### Local Development & Production Build

```bash
npm install
npm run dev        # Development server at http://localhost:3000

npm run lint
npx tsc --noEmit
npm run build
npm run start      # Standalone production server at http://localhost:3000
```

### Docker Compose

```bash
docker compose up -d --build
curl -fsS http://localhost:3000/api/health
```

---

## Updating Content

Edit the Markdown files in `content/`—no database or CMS admin required:

1. **`content/projects.md`:** Set `demoVideoUrl` (HTTPS embed URL or a local or HTTPS MP4, WebM or OGV file) or `imageUrl` (e.g., `/images/...`) on top featured projects, and manage `featured: true` / `featured: false` items.
2. **`content/endorsements.md`:** Add entries under `items:` (`id`, `author`, `role`, `company`, `relationship`, `photoUrl`, `quote`, `date`) to display the Endorsements section on `/experience`.
3. **`content/profile.md` & `content/experience.md`:** Update bio highlights, education, contact links, and role history.
## Portfolio updates on dev

- Add public PDFs as `public/cv/Yahya-Zini-en.pdf` and `public/cv/Yahya-Zini-fr.pdf`. The matching navigation download, homepage download and PDF preview appear on the next build. Use only versions intended for public access.
- The first three featured projects generate localized case studies at `/{lang}/projects/{id}`. Edit titles and descriptions in `content/projects.md` and `content/fr.json`. Project-specific contributions and workflow steps are in `src/app/[lang]/projects/[slug]/page.tsx`.
- Set `imageUrl` to the cover, `demoVideoUrl` to a video or embed and `gallery` to an optional YAML list of additional local or Cloudinary images. The viewer enables arrow controls for multiple items. Set `repoUrl` only for public repositories.
- The contact section uses the profile phone number for WhatsApp. Recommendations appear under experience when entries exist.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin for a custom domain. The social previews, canonical links, robots and sitemap use this origin.
- Analytics are off by default. To use Vercel Web Analytics, enable it for the Vercel project and set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` before rebuilding.
