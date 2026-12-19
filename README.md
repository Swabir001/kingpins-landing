# Kingpins Landing Page

Landing page for **Kingpins Bowling & Arcade** — Nyali, Mombasa.

Built with React, TypeScript, Vite, and Tailwind CSS v4.

## Tech Stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev) for bundling and dev server
- [Tailwind CSS v4](https://tailwindcss.com) for styling
- [Framer Motion](https://www.framer.com/motion) for animations

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Build

```bash
npm run build
```

Output is generated in the `dist/` folder.

## Project Structure

```
src/
  home/             # Landing page screen and all its components
    components/     # Section components (Hero, Nav, Prices, etc.)
    index.tsx       # Page root
  main.tsx          # App entry point
  index.css         # Global styles and Tailwind theme
public/             # Static assets served at the root
  photos/           # Optimised WebP images
  hero.mov          # Hero background video
```
