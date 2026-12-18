# StreamVibe — Interactive Media & Video Streaming Hub

A dark-themed, Netflix-style media and video streaming web application built with **React** and **Vite** as part of my 4-week Frontend / React Virtual Internship at **SkillMe**.

## Completed Milestones

### Week 1: Show Catalogue with Components & Props
- **Component Architecture:** Modularized the UI into reusable `Navbar`, `Hero`, `ShowCard`, and `ShowRow` components driven strictly by props.
- **Featured Video Hero:** Built a hero banner featuring show metadata and a native HTML5 `<video controls>` trailer player (`public/hero-trailer.mp4`).
- **Horizontal Catalogue Rows:** Rendered dynamic `Trending Now`, `Comedy Hits`, and `Sci-Fi & Tech` rows using `.map()` with unique `id` keys and smooth horizontal scrolling.

### Week 2: Genre Filters, Details Modal & Watchlist State
- **Interactive Genre Filters:** Added `All`, `Sci-Fi`, `Drama`, `Comedy`, and `Thriller` filter pills powered by React `useState` to dynamically update the catalogue row.
- **Show Details Modal:** Built a reusable `ShowModal` component displaying full show details, rating, year, and description with three dismiss options: Close button (`×`), backdrop click, and `Escape` key support.
- **Personal Watchlist & Live Counter:** Lifted watchlist state to `App.jsx` to support duplicate-free Add/Remove toggles on both `ShowCard` and `ShowModal`, a dedicated `My Watchlist` row with an empty-state message, and a live count badge in the navbar.
- **UI Polish:** Upgraded to a cinematic dark UI featuring glassmorphic navbar and filter pills, glowing red accent bars, elevated card hover transitions with genre badge reveals, a seamless hero fade, and smooth modal pop-in animations.

## Tech Stack
- React + Vite
- Modern CSS3 (Custom Properties, CSS Grid, Flexbox, Keyframe Animations)

## Getting Started
```bash
npm install
npm run dev