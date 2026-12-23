<div align="center">

# 🎬 StreamVibe

### Interactive Media & Video Streaming Hub

A dark, glassmorphic, Netflix-style streaming web application built with **React**, **Vite**, **React Router**, and the live **TVMaze API** as my 4-week Frontend / React Virtual Internship Capstone at **SkillMe**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-E50914?style=for-the-badge&logo=github)](https://amos574.github.io/streamvibe/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TVMaze API](https://img.shields.io/badge/API-TVMaze%20REST-3C948B?style=for-the-badge)](https://www.tvmaze.com/api)
[![CI/CD](https://img.shields.io/badge/Deploy-GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/amos574/streamvibe/actions)

**[🚀 Launch Live App](https://amos574.github.io/streamvibe/)** • **[📂 Source Code](https://github.com/amos574/streamvibe)** • **[👤 Author](https://github.com/amos574)**

</div>

---

## ✨ Standout Features

| Feature | What It Does |
| :--- | :--- |
| **⌘ `Ctrl + K` Command Palette** | Floating Spotlight-style quick search overlay powered by live TVMaze results—press `Ctrl + K` (or `⌘ + K`) anywhere to jump directly to any show. |
| **▶ Embedded Trailer Modal** | Full-width 16:9 trailer player inside a modal featuring real embedded YouTube trailers for spotlight & popular shows, local preview fallback, and direct YouTube links. |
| **🔄 Auto-Rotating Hero Spotlight** | Cycles through top featured shows every 7 seconds with manual Prev/Next arrows, dot indicators, crossfade animations, quick Watchlist toggle, and details link. |
| **🎲 "Surprise Me" Picker** | One-click navbar button that picks a random show from the live catalogue and opens its full details page. |
| **📺 Live Cast & Episode Guide** | Dedicated `/show/:id` pages pulling real cast grids (`/shows/:id/cast`) and structured episode lists (`/shows/:id/episodes`) from TVMaze. |
| **💾 Persistent Watchlist** | Duplicate-free Add/Remove toggles across cards, modals, and detail pages, synced to `localStorage` with a live navbar badge and dedicated `/watchlist` route. |
| **🔥 Scroll-Progress Glow Bar** | Glowing red reading-progress bar pinned to the top viewport edge tracking scroll depth in real time. |
| **📱 Fully Responsive Dark UI** | Glassmorphic navbar, custom CSS variables, hover card reveals, smooth modal animations, and stacked mobile layouts. |

---

## 🗓️ 4-Week Internship Milestones

- **Week 1 — Component Architecture & Catalogue**
  - Modularized the app into reusable `Navbar`, `Hero`, `ShowCard`, and `ShowRow` components driven by props.
  - Built the featured hero banner and dynamic horizontal scrolling rows (`Trending Now`, `Comedy Hits`, `Sci-Fi & Tech`).
- **Week 2 — Filters, Modal & Watchlist State**
  - Added interactive genre filter pills powered by React state.
  - Built `ShowModal` with three dismiss methods: close button (`×`), backdrop click, and `Escape` key support.
  - Implemented lifted, duplicate-free watchlist state with a live navbar counter and dedicated empty-state UX.
- **Week 3 — Live TVMaze API, Search & Routing**
  - Built `src/services/tvmaze.js` to fetch and normalize live shows, cast members, and episode guides with local fallback handling.
  - Added debounced live search, auto-rotating Hero Spotlight, **Surprise Me** random picker, and multi-page routing (`/`, `/watchlist`, `/show/:id`) with `localStorage` persistence.
- **Week 4 — Capstone Polish & Live Deployment**
  - Added the **Ctrl + K Command Palette**, **TrailerModal** with embedded YouTube trailers, **scroll-progress glow bar**, and mobile responsiveness refinements.
  - Configured `HashRouter`, Vite `base: "/streamvibe/"`, and automated **GitHub Actions → GitHub Pages** CI/CD deployment.

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, React Router (`HashRouter`)
- **Styling:** Modern CSS3 (Custom Properties, Glassmorphism, Grid, Flexbox, Keyframe Animations)
- **Data & API:** TVMaze Public REST API + local fallback dataset
- **Persistence:** Browser `localStorage`
- **Deployment:** GitHub Actions → GitHub Pages

---

## 📁 Project Structure

```text
streamvibe/
├── .github/workflows/
│   └── deploy.yml              # Automated GitHub Pages CI/CD
├── public/
│   └── hero-trailer.mp4        # Fallback preview video
├── src/
│   ├── components/
│   │   ├── CommandPalette.jsx  # Ctrl + K quick search overlay
│   │   ├── Hero.jsx            # Auto-rotating Hero Spotlight
│   │   ├── Navbar.jsx          # Search, Watchlist badge & Surprise Me
│   │   ├── ShowCard.jsx        # Interactive hover show card
│   │   ├── ShowModal.jsx       # Quick-view details modal
│   │   ├── ShowRow.jsx         # Horizontal scrollable catalogue row
│   │   └── TrailerModal.jsx    # Embedded YouTube trailer player
│   ├── data/
│   │   └── shows.js            # Local fallback dataset
│   ├── pages/
│   │   ├── ShowDetailsPage.jsx # Full metadata, cast & episode guide
│   │   └── WatchlistPage.jsx   # Saved watchlist view
│   ├── services/
│   │   └── tvmaze.js           # TVMaze API integration & normalizers
│   ├── App.jsx                 # Routes, state, Ctrl+K & scroll bar
│   ├── index.css               # Dark glassmorphic theme & responsive CSS
│   └── main.jsx                # Entry point with HashRouter
├── index.html
├── package.json
└── vite.config.js              # Base path set for GitHub Pages