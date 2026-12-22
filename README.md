# Arya Khanal — Personal Portfolio

Single-page personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** using a Warm Cream, Soft Charcoal, and Champagne-Amber design system.

## Sections

- `#home` — Loader curtain and split architectural hero with interactive 3D silver/black studio card (`BusinessCard3D`) and craft ribbon.
- `#about` — Practice and education summary with key statistics.
- `#work` — Interactive 3D cylindrical project ring (`ProjectOrbit3D`) showcasing **Shangri-La Globe Travels**, **Aabha Group Pvt. Ltd.**, **EduNexus**, and **Creative Nexus Club**. Clicking any card plays a fluent 3D grow-and-rotate transition and opens an opaque detail modal containing the overview, stack, interactive prototype (`ProjectDemo`), and deliverables.
- `#skills` — Filterable technical toolbox alongside the live UI token studio (`champagne`, `terracotta`, `sage`, light/dark theme mode, and corner radius controls).
- `#journey` — Scroll-drawn vertical timeline covering client work and education.
- `#contact` — Direct contact channels (Email, Phone, GitHub, LinkedIn with copy actions) and an email draft composer.
- `Ctrl+K` Command Palette (`CommandPalette`) — Quick keyboard jump to any section, project anchor, email copy, or theme switch.
- `/sitemap.xml` & `/robots.txt` — Generated via `src/app/sitemap.ts` and `src/app/robots.ts`.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── AppShell.tsx
│   ├── BusinessCard3D.tsx
│   ├── CommandPalette.tsx
│   ├── Footer.tsx
│   ├── HomeClient.tsx
│   ├── LoaderCurtain.tsx
│   ├── Navbar.tsx
│   ├── ProjectArtwork.tsx
│   ├── ProjectDemo.tsx
│   └── ProjectOrbit3D.tsx
├── data/
│   ├── profile.ts
│   └── projects.ts
├── hooks/
│   └── useTheme.tsx
└── styles/
    ├── base.css
    ├── home.css
    └── pages.css
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
npm run typecheck
npm run build
npm run start
```
