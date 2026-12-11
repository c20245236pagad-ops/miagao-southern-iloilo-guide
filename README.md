# Miagao & Southern Iloilo Heritage Guide

A multi-page cultural heritage, local tourism, and festival guide to Miagao and Iloilo Province. Built with Astro, Tailwind CSS v4, and GSAP.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Local development

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:4321`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro -- check` | Run Astro CLI checks |

## Site routes

- `/` — destination overview and featured highlights
- `/landmarks` — heritage sites and natural attractions
- `/festivals` — annual festivals, cultural events, and visitor etiquette
- `/visit` — getting there, seasonal advice, municipal tourism desk hours, and an inquiry form

## Project structure

```text
src/
  components/   Reusable header, footer, cards, sections, and form
  data/         Typed landmark and festival content
  layouts/      Shared document layout and theme behavior
  pages/        The four public routes
  scripts/      GSAP animation initialization
  styles/       Tailwind import and design tokens
public/
  images/       Locally served photography
```

## Design and motion

Tailwind CSS v4 is integrated through `@tailwindcss/vite`. Design tokens live in `src/styles/global.css`. The theme toggle follows the visitor's system preference on first visit, then saves their choice in `localStorage`.

GSAP and ScrollTrigger provide the home intro, page-header reveals, scroll-triggered content reveals, and reading-progress bar. Animations are disabled when `prefers-reduced-motion: reduce` is active.

## Visitor form

The visitor inquiry form is an accessible front-end layout only. It does not send or store submissions; connect a secure server endpoint before collecting real visitor information.

## Deployment

The project builds as a static Astro site. To deploy with Vercel, import the repository and use the standard Astro build settings:

- Build command: `npm run build`
- Output directory: `dist`

Check route behavior and image loading in the deployed preview before promoting a production deployment.
