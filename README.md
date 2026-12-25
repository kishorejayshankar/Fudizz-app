# Fudizz — Where Food Lovers Connect

> Find food that fits **your taste** — through people who genuinely love food.

Fudizz is a food-loving community app for Chennai. Instead of asking *"which restaurant has the highest rating?"*, Fudizz helps you ask:

> *"Who enjoys food like I do — and what dishes would they recommend?"*

Members share real **dish experiences** (photo, place, spice, texture, flavour, price, honest verdict), ask food questions, follow people with similar taste, join cuisine communities, and save dishes to a **Want to Try** list.

🔗 **Live demo (shareable):** https://kishorejayshankar.github.io/Fudizz-app/

---

## ✨ What you can do in the app

| Screen | What it does |
|---|---|
| 👋 **Welcome** | Enter your name + Chennai area to start |
| 🎯 **Food DNA onboarding** | Your taste card: spice level (1–5), textures you love, favourite cuisines, veg/non-veg, adventurousness, budget |
| 🏠 **Home feed** | Dish experience posts + community questions, ranked by taste match (with a *"Taste match: …"* reason on matching posts) |
| 🔍 **Explore** | Search dishes, places, cuisines and filter by neighbourhood |
| ➕ **Post** | Share a dish in 2 minutes: photo upload, place, Dish DNA tags, price, portion, *"would order again?"*, what you liked / would change |
| 👥 **Circles** | 5 launch communities: Biryani Lovers, Dosa & Tiffin Trails, Chicken Dish Society, Chennai Street Food, Tamil Regional Kitchens |
| 👤 **Profile** | Your Food DNA (editable), your posts, Want to Try list with **Saved → Tried → Not for me** tracking |

Every dish post shows **Dish DNA** — spice, texture, flavour, portion and price context — plus the author's honest verdict. Different people can love the same dish differently; Fudizz shows the range of opinions instead of one forced score.

**Core loop:** Discover a dish → understand its taste → save/choose → try it → share your experience → help the next food lover.

---

## 🚀 Try the live app

Open: **https://kishorejayshankar.github.io/Fudizz-app/**

No download or signup needed for this first demo version — just enter any name (e.g. *Kishore*) and your area, answer the taste questions, and explore. Your posts and saves are stored **only in your browser on your device** in this demo version (see Roadmap for the cloud version).

> 📱 On Android Chrome you can use *"Add to Home screen"* to use it like an app.

---

## 💻 Run it on your own computer

**Easiest (Windows):** double-click **`Run Fudizz.bat`** → open http://localhost:3000

**Or manually:**

```bash
# 1. Install free tools: Node.js LTS from https://nodejs.org
# 2. Get the code
git clone https://github.com/kishorejayshankar/Fudizz-app.git
cd Fudizz-app

# 3. Install app tools (one time)
npm install

# 4. Start the app
npm run dev
```

Then open **http://localhost:3000** in your browser. Keep the terminal window open while using it (Ctrl+C stops it).

Production build check: `npm run build`

---

## 🗂️ Project structure (simple)

```
Fudizz-app/
├── app/                  → Screens: Home feed, Explore, Create Post, Circles, Profile (+ styles)
├── components/           → Reusable parts: post cards, icons
├── lib/                  → App data: types, seed Chennai posts & communities
├── public/               → App icon
├── supabase/
│   └── schema.sql        → Free cloud database design (next step, see Roadmap)
├── docs/                 → Built static website that GitHub Pages serves live
├── Run Fudizz.bat        → One-click start for Windows
├── Update Live Site.bat  → Rebuild + publish the live site after changes
└── package.json          → List of tools the app needs
```

---

## 🛠️ Built with free tools (₹0 to launch)

| Layer | Tool | Cost |
|---|---|---|
| App (web + installable on phone) | **Next.js** (React + TypeScript) | Free |
| Live hosting for demo | **GitHub Pages** | Free |
| Code backup & sharing | **GitHub** | Free |
| Cloud database (next step) | **Supabase** (PostgreSQL + login + photo storage in one) | Free tier |
| Running on your PC | **Node.js** | Free |

No delivery, payments or booking in v1 — by design. Fudizz is the taste-and-community layer people use *before* deciding where to eat.

**To update the live site after making changes (Windows):** double-click **`Update Live Site.bat`**. It rebuilds the website into `docs/`, commits, and pushes — GitHub Pages updates the live link within a minute or two.

---

## 🗺️ Roadmap

- [x] **v0.1 Demo (this version)** — feed, Food DNA, dish posts with photos, comments, follows, Want to Try, communities, search — saved on-device
- [ ] **v0.2 Cloud version** — free Supabase account: real Google login, posts/photos saved in the cloud for everyone, admin moderation screen (`supabase/schema.sql` is ready — see `.env.local.example`)
- [ ] **v1.1** — richer dish pages, location links, Food Circles (friends vote together on where to eat)
- [ ] **Later** — taste-based recommendations, Food Trails, Food Missions, AI Food Buddy, restaurant/creator tools

## 🌱 Launch plan (from the business plan)

Start small and loved: one city (Chennai), a few neighbourhoods, 20–40 founding food contributors, 5 communities, 200+ real dish experiences — *before* opening to everyone. A small, active community in one city beats a large, empty app in ten cities.

---

*Fudizz — Where Food Lovers Connect. Eat · Explore · Connect.*
