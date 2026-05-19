# 🎨 Lyric Studio (Andia) — Creative Agency

Awwwards-tier creative agency platform — **React + Node + MongoDB**.

## ✨ Identity

- **Theme:** Vibrant · Black + Neon Yellow + Magenta + Mint
- **Fonts:** Familjen Grotesk + Instrument Serif (italic) + JetBrains Mono
- **Killer feature:** **Custom magnetic cursor + page transitions**
- **Database:** `andia` (Atlas)

## 🎯 Pages

- **Home** — Massive hero, marquee scroller, featured work, manifesto, stats, CTA
- **Work** — Filterable case studies with hover-color overlays
- **Work Detail** — Editorial layout with outcome card in neon
- **About** — Manifesto, team grid, client list grid
- **Careers** — Job listings with hover-slide animation
- **Contact** — Multi-step inquiry form with service tags
- **Login / Register** — JWT auth
- **Admin** — Contacts, work, jobs management

## 🔥 Killer Features

### 1. Custom Magnetic Cursor
- Solid dot + lerping ring (mix-blend-mode: difference)
- `hover` state: ring grows + neon background on interactive elements
- `click` state: ring expands + solid neon
- Disabled on touch devices

### 2. Page Transitions
- AnimatePresence-based slide transitions between routes
- Yellow curtain wipe + fade-in content
- Smooth scroll-to-top on route change

## 🚀 Setup

```bash
cd backend
npm run seed        # 8 case studies + 6 jobs + admin
npm run dev         # http://localhost:5004

cd frontend
npm run dev         # http://localhost:5177
```

## 🔐 Demo

- **Admin:** admin@lyricstudio.co / admin123

© 2026 Nahid Husain.
