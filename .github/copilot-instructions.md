# Copilot instructions for Psicologo Luiz Felipe

## Project overview

This repository is a Next.js marketing site for a psychology clinic, built as a polished single-page experience with strong SEO and accessibility goals. The app is intentionally content-heavy and data-driven rather than API-driven: most marketing copy, service descriptions, symptom scenarios, and navigation items live in typed data objects instead of being duplicated across components.

The site prioritizes:
- SSR and metadata quality (`app/` + `next.config.mjs`)
- Responsive, calming visual design with Tailwind utilities and custom CSS variables
- WhatsApp-based conversion flows for booking/availability
- A premium editorial look with serif headings and a warm, clinical palette

## Build, test, and lint commands

Use the repo scripts from `package.json`:

```bash
npm install
npm run dev
npm run build
npm start
```

Validation commands used by CI:

```bash
npm ci
npx tsc --noEmit
npm run build
```

The repository currently does not include a dedicated test runner (no Jest/Vitest/Cypress setup), so the practical validation path for a change is the TypeScript check plus a production build:

```bash
npx tsc --noEmit
npm run build
```

If you need the smallest possible validation for a local change, prefer `npx tsc --noEmit` before running the full build.

## High-level architecture

- `app/` is the Next.js App Router entrypoint. `app/page.tsx` assembles the landing page sections; `app/layout.tsx` defines global metadata, fonts, Open Graph defaults, and schema.org content.
- `components/` holds the page sections and client-side UI like the navigation, FAQ, chat widget, smooth scrolling behavior, and animation-driven modules. These components are mostly presentational and composed together in `app/page.tsx`.
- `src/constants/data.ts` is the canonical content source for the site: WhatsApp links, navigation, service cards, disorder scenarios, FAQ text, and other marketing copy. Prefer editing here when changing copy or CTA content.
- `types/models.ts` defines shared TypeScript interfaces for the data layer (`ServiceItem`, `SymptomScenario`, `NavigationLink`, etc.). Keep new content typed to these models when adding entries.
- `src/context/ModalContext.tsx` provides modal state for interactive UX flows, especially WhatsApp/contact interactions.
- `app/globals.css` and `tailwind.config.js` define the design system: custom brand colors, typography variables, spacing, and animation utilities. Use the existing theme instead of introducing ad hoc styling.
- `public/` stores static assets.
- `next.config.mjs` includes security headers and strict-mode settings, so changes here should preserve the current hardening.

## Key conventions specific to this codebase

- Keep content data-driven. The site’s structure is oriented around arrays/objects in `src/constants/data.ts`; do not duplicate long marketing text directly inside React components when it belongs in the shared content model.
- Preserve the Portuguese clinical tone. This is not a generic SaaS landing page; the copy is written for a therapeutic context and should remain empathetic, clear, and professional.
- Use Tailwind classes and the existing warm palette first. The project intentionally uses stone/primary/sage tones and editorial serif headings rather than arbitrary colors or generic neutral styling.
- Add `"use client"` only when the component truly depends on browser APIs, animation hooks, or local state. Many sections are server-rendered and should stay static when possible.
- The WhatsApp booking flow is centralized via `WHATSAPP_*` constants and event-driven modal triggers. If adding a new CTA or service action, follow the existing pattern instead of introducing a separate ad hoc flow.
- Keep SEO metadata intentional. The app sets metadata, robots, sitemap, and schema.org details in the root layout and routing files. New pages or marketing copy should preserve the clinic identity and search visibility.
- The repo follows a curated, polished landing-page architecture rather than a full app framework with multiple routes or API layers. Avoid introducing heavy state management patterns or backend complexity unless the task specifically requires it.

## Repository-level notes

- CI is configured in `.github/workflows/ci.yml` and validates the project on Node 20 with `npm ci`, `npx tsc --noEmit`, and `npm run build`.
- The site is not configured for a full unit-test workflow at the moment; treat type-checking plus build validation as the baseline quality gate.
- This project values calm, premium UX and strong conversion messaging; avoid making changes that break the branding, visual rhythm, or accessibility of the landing page.
