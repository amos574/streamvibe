# StreamVibe — Interactive Media & Video Streaming Hub

A dark-themed, Netflix-style media and video streaming web application built with **React**, **Vite**, **React Router**, and the live **TVMaze API** as part of my 4-week Frontend / React Virtual Internship at **SkillMe**.

## Completed Milestones

### Week 1: Show Catalogue with Components & Props
- **Component Architecture:** Modularized the UI into reusable `Navbar`, `Hero`, `ShowCard`, and `ShowRow` components driven by props.
- **Featured Video Hero:** Built a hero banner featuring show metadata and an HTML5 `<video controls>` trailer player.
- **Horizontal Catalogue Rows:** Rendered dynamic `Trending Now`, `Comedy Hits`, and `Sci-Fi & Tech` rows using `.map()` with unique `id` keys and smooth horizontal scrolling.

### Week 2: Genre Filters, Details Modal & Watchlist State
- **Interactive Genre Filters:** Added genre filter pills powered by React `useState` to dynamically update the catalogue row.
- **Show Details Modal:** Built a reusable `ShowModal` component displaying full show details, rating, year, and description with three dismiss options: Close button (`×`), backdrop click, and `Escape` key support.
- **Personal Watchlist & Live Counter:** Lifted watchlist state to `App.jsx` to support duplicate-free Add/Remove toggles on both `ShowCard` and `ShowModal`, a dedicated `My Watchlist` row with an empty-state message, and a live count badge in the navbar.
- **UI Polish:** Upgraded to a cinematic dark UI featuring glassmorphic navbar and filter pills, glowing red accent bars, elevated card hover transitions with genre badge reveals, a seamless hero fade, and smooth modal pop-in animations.

### Week 3: Live TVMaze API, Search, Routing & Creative Upgrades
- **Live TVMaze API Integration:** Created a dedicated `src/services/tvmaze.js` service layer to fetch and normalize real TV shows, high-resolution artwork, ratings, and metadata dynamically (with local fallback data if the API is unreachable).
- **Auto-Rotating Hero Spotlight:** Upgraded `Hero.jsx` into an interactive spotlight carousel that cycles through top shows every 7 seconds with manual Prev/Next arrows, dot indicators, crossfade transitions, a direct **View Full Details →** link, and a quick **+ Add to Watchlist** toggle.
- **Multi-Page Routing (`react-router-dom`):**
  - `/` — Home view with Spotlight Hero, Watchlist row, Genre Filters, Search results, and curated rows.
  - `/watchlist` — Dedicated Watchlist page persisted with `localStorage`.
  - `/show/:id` — Full Show Details page featuring network/language metadata, live **Top Cast** grid (`/shows/:id/cast`), and **Episode Guide** (`/shows/:id/episodes`).
- **Live Search & "Surprise Me":** Added a debounced live search bar and a **🎲 Surprise Me** random show picker directly in the navbar.

## Tech Stack
- React + Vite
- React Router (`react-router-dom`)
- TVMaze Public REST API
- Modern CSS3 (Custom Properties, CSS Grid, Flexbox, Keyframe Animations)
- `localStorage` for client-side watchlist persistence

## Getting Started
```bash
npm install
npm run dev