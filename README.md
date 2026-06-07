# ⚡ Public API Playground

> A beautiful, interactive dashboard that explores 4 live public APIs — no keys, no config, just click and discover.

![Public API Playground](https://img.shields.io/badge/APIs-4%20Integrated-blueviolet?style=for-the-badge)
![Deploy](https://img.shields.io/badge/Deploy-Netlify%20%7C%20Vercel-00C7B7?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

---

## 🚀 Features

| Card | API | What it does |
|------|-----|-------------|
| 🐕 Dog Finder | [dog.ceo](https://dog.ceo/api) | Fetches a random dog image + parses breed from URL |
| 😂 Joke Generator | [official-joke-api](https://official-joke-api.appspot.com) | Shows setup + punchline of a random joke |
| 👤 Random User | [randomuser.me](https://randomuser.me/api/) | Displays name, photo, email, country, age & phone |
| 📝 JSON Placeholder | [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) | Browse posts, comments, albums & photos |

---

## 🛠 Tech Stack

- **HTML5** — semantic structure
- **Vanilla CSS** — glassmorphism dark-mode design system
- **Vanilla JS** — `fetch()` + `async/await`, no frameworks, no dependencies
- **Google Fonts** — Inter + Outfit

---

## 📁 Project Structure

```
activity1-foai25march/
├── index.html       # Main page with all 4 API cards
├── style.css        # Design system (tokens, cards, animations)
├── app.js           # All API logic (modular, commented)
├── netlify.toml     # Netlify deployment config
├── vercel.json      # Vercel deployment config
├── package.json     # npm scripts for local dev server
└── README.md        # This file
```

---

## 💻 Run Locally

```bash
# Option 1 — npx serve (no install needed)
npx serve . -l 3000

# Option 2 — open directly in browser
open index.html
```

Then visit **http://localhost:3000**

---

## 🌐 Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) → **Add new site** → **Deploy manually**
2. Drag and drop your project folder onto the upload area
3. Your site is live instantly!

**Or via Git:**
1. Push this folder to a GitHub repo
2. In Netlify → **Add new site** → **Import from Git**
3. Select your repo — build settings are auto-detected via `netlify.toml`

---

## 🔺 Deploy to Vercel

```bash
# Install Vercel CLI (one time)
npm i -g vercel

# Deploy from project folder
cd activity1-foai25march
vercel

# Follow the prompts — your URL will appear instantly
```

**Or via Dashboard:**
1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo
3. Click **Deploy** — `vercel.json` handles the rest

---

## ✅ Requirements Checklist

- [x] Calls all 4 APIs correctly using `fetch()` + `async/await`
- [x] Handles **loading state** (spinner) for every API
- [x] Handles **error state** with descriptive messages
- [x] Displays response data clearly in styled cards
- [x] Uses buttons instead of raw URL testing
- [x] Dog Finder: shows image + breed + "Copy URL" button
- [x] Joke Generator: shows setup + punchline + "Next Joke" button
- [x] Random User: shows name, photo, email, country, age, phone
- [x] JSON Placeholder: tabs for posts/comments/albums/photos
- [x] Responsive layout (mobile + desktop)
- [x] No API keys or secrets in codebase
- [x] Code is modular and well-commented

---

## 📄 License

MIT — free to use and modify.
# Api-Playground
