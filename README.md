# 🎬 TMDB Explorer — Minimal Movie Browser

A modern, minimalist movie browsing experience built with **Next.js (App Router)**, **Tailwind CSS**, and **The Movie Database (TMDB)** API.

Designed to be fast, clean, and distraction-free — a simple way to explore what’s popular right now.

---

## ✨ Features

- 🎥 Browse **popular movies** from TMDB
- 🎬 Cinematic **movie detail pages** (full-screen layout)
- ⚡ Server-side data fetching with **ISR (revalidation)**
- 🎨 Minimal UI with **Tailwind CSS v4**
- 🖼️ Optimized images using `next/image`
- 📱 Fully responsive design
- 🌙 Dark, modern aesthetic

---

## 🧱 Tech Stack

- Next.js (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- TMDB API

---

## 📁 Project Structure

```
src/
  app/
    layout.tsx
    page.tsx
    movies/[id]/page.tsx
  components/
    hero.tsx
    movie-card.tsx
    movie-grid.tsx
    section-header.tsx
    footer.tsx
  lib/
    tmdb.ts
    utils.ts
  types/
    movie.ts
```

---

## 🚀 Getting Started

### 1. Clone the repository

```
git clone https://github.com/jhonnierandrey/tmdb-nxt.git
cd tmdb-nxt
```

### 2. Install dependencies

```
npm install
```

### 3. Add environment variables

Create a `.env.local` file in the root:

```
TMDB_API_KEY=your_tmdb_api_key_here
```

You can get your API key from:
https://www.themoviedb.org/settings/api

---

### 4. Run the development server

```
npm run dev
```

Open:
http://localhost:3000

---

## 🔄 Data Fetching Strategy

This project uses **server-side fetching with ISR**:

```
next: { revalidate: 21600 } // 6 hours
```

This means:

- ⚡ Fast responses (cached)
- 🔄 Data updates automatically
- 💸 No unnecessary API calls

---

## 🎨 Design Philosophy

The goal of this project is to stay:

- **Minimal** → no clutter, only essential info
- **Fast** → server-rendered + optimized images
- **Readable** → strong typography & spacing
- **Cinematic** → immersive movie detail pages

Think:
“Netflix feel, but lighter and cleaner”

---

## 📸 Screens

- 🏠 Home → Featured movie + grid of popular titles
- 🎬 Detail → Full-screen cinematic layout with backdrop

---

## 🔧 Customization Ideas

Some easy upgrades you can add:

- 🔍 Search movies
- 🎭 Filter by genre
- 📅 Upcoming / Top Rated toggle
- ❤️ Favorites (localStorage)
- 🌍 Language / region selector
- 🎞️ Similar movies section

---

## 🧠 Notes

- All TMDB requests are handled server-side (`lib/tmdb.ts`)
- Types are centralized in `types/movie.ts`
- UI is fully Tailwind-based (no external UI libraries)
- Designed to be easily extendable

---

## 📦 Deployment

Recommended: Vercel

```
npm run build
npm start
```

Or deploy directly via:
https://vercel.com/new

---

## 🙌 Credits

- Data provided by The Movie Database (TMDB)
- Built with Next.js

## 📄 License

This project is for educational and personal use.  
TMDB data is subject to their terms of use.
