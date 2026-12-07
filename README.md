# Cre8tiveX Solutions — Corporate Website

The official website for **Cre8tiveX Solutions**, a creative, digital and technology-based solutions company.

*Your Vision. Our Solutions.*

## Project Overview

A complete, premium, fully responsive corporate website featuring:

- **Home** — dark themed hero with bespoke abstract 3D-style artwork, approved company description, vision and mission, an interactive five-service showcase and a closing call to action.
- **About** — company introduction, positioning, vision, mission and six core values.
- **Five dedicated service pages** — Branding & Creative Design, Digital Marketing & Growth, Web & Digital Product Solutions, Multimedia & AI Creative Production, and AI Automation & Technology Solutions. Each with breadcrumbs, service-specific artwork, capabilities and an "Explore Other Solutions" navigator.
- **Contact** — WhatsApp, email and phone contact options.

Also included: a custom desktop cursor with contextual labels, scroll-triggered Framer Motion animations, reduced-motion support, SEO metadata per page and full mobile responsiveness.

## Technology Stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev) icons

## Getting Started

Requires Node.js 18 or newer.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Create a production build (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

The site is a single-page application (SPA). Deploy the `dist/` directory to any static host.

### Netlify

Build command: `npm run build` — Publish directory: `dist`.

Add `public/_redirects` with the following content so client-side routes resolve (included in this repo):

```
/*  /index.html  200
```

### Vercel

The included `vercel.json` rewrites all routes to `index.html` for SPA routing. Simply import the repository and deploy.

### Other static hosts

Serve `dist/` and configure the host to rewrite all requests to `/index.html` (standard SPA fallback).

## Project Structure

```
src/
├── components/   # Shared UI (navigation, footer, cursor, buttons, artwork)
├── data/         # Structured service and company content
├── hooks/        # Reusable hooks (SEO, parallax)
├── layouts/      # Page layout shell
├── pages/        # Route pages (Home, About, Contact, Services)
├── sections/     # Homepage sections
└── index.css     # Tailwind layers and global styles
```
