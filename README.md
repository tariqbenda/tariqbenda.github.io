# Tariq — Portfolio

A personal portfolio site, implemented from the `Tariq Portfolio.dc.html` Claude Design mockup.
Product-designer-meets-developer aesthetic: Space Grotesk type, an orange accent, a rotating
marquee, and a full dark/light theme system.

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** for styling, with semantic color tokens mapped to CSS custom properties so
  the dark/light theme swaps every color at once (see [`src/index.css`](src/index.css) and
  [`tailwind.config.js`](tailwind.config.js)).

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  App.tsx              # page shell + theme wiring
  index.css            # Tailwind layers + theme CSS variables
  data.ts              # all content (projects, experience, expertise, stack, socials)
  hooks/useTheme.ts    # dark/light toggle, persisted to localStorage
  assets/tariq.jpeg    # profile photo
  components/
    Nav.tsx  Hero.tsx  Marquee.tsx  Projects.tsx
    Experience.tsx  Expertise.tsx  Stack.tsx  Contact.tsx  icons.tsx
```

## Customizing

- **Content** lives in [`src/data.ts`](src/data.ts) — edit projects, roles, skills, and social links there.
- **Project images**: each project uses a CSS gradient placeholder tile. Drop a real screenshot in
  `src/assets`, import it, and set `image:` on the project in `data.ts` to replace the placeholder.
- **Theme colors**: adjust the CSS variables in [`src/index.css`](src/index.css) (`:root` = dark,
  `[data-theme="light"]` = light).
- **Hero layout**: the source design offered three hero variants; this build ships the *Spotlight*
  hero (see [`src/components/Hero.tsx`](src/components/Hero.tsx)).

Respects `prefers-reduced-motion` — all animations collapse for users who opt out.
