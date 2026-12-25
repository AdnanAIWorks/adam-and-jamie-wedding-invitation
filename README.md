# Adam & Jamie — Modern Luxury Wedding Invitation

A modern, cinematic digital wedding invitation for Adam & Jamie. Scroll-driven storytelling across 11 scene videos (envelope reveal, card opening, venue reveal, grand finale), animated with GSAP and Framer Motion, with a Remotion-rendered feature film available in-page.

## ✨ Highlights

- Cinematic envelope-opening sequence that unfolds into the full invitation
- 11 scene videos + soundtrack, choreographed on scroll
- Remotion video composition (`src/remotion`) rendered to a single MP4 for playback in the page
- Centralized wedding data (`src/weddingData.ts`) — edit couple names, dates, and event details in one place
- RSVP capture, fully responsive and mobile-first

## 🛠 Tech Stack

- **React 18 + TypeScript** — UI
- **Vite 5** — dev server and build
- **Tailwind CSS 3** — styling
- **GSAP 3 + Framer Motion 11** — scroll-driven and UI animation
- **Remotion 4** — video composition and MP4 rendering

## 📁 Project Structure

```
├── public/
│   ├── video/          # Rendered feature film (in-page player download)
│   ├── videos/         # 11 cinematic scene videos
│   └── audio/          # Soundtrack (mp3/wav)
├── src/
│   ├── components/     # Scenes, RSVP modal, Remotion player modal
│   ├── remotion/       # Remotion composition entry
│   └── weddingData.ts  # Couple, dates, venue and event details
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── remotion.config.ts
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Production build
npm run build

# Preview the production build
npm run preview
```

### Video rendering (Remotion)

```bash
# Preview the video composition in the Remotion studio
npm run remotion:preview

# Render the feature film to out/
npm run remotion:render
```

## 📦 Deployment

Configured for Vercel — `vercel.json` is included. Push to GitHub and import the repo in Vercel, or run `vercel` from the project root.