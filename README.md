# For You — Interactive Digital Love Story

A cinematic, mobile-first, personalized romantic surprise website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Designed to feel like a single continuous digital love story—no generic navbars, no backend, no database, and no paid APIs required.

---

## Story Chapters

1. **The Beginning** — Dreamy cream-and-pink opening scene with a beating 3D-style glowing heart, floating particles, and music start trigger.
2. **The Love Tree** — Custom HTML5 Canvas animation of a dark-brown tree trunk growing upward, branching outward, and blooming pink heart-shaped leaves with drifting petals at sunset.
3. **The Dedication** — Minimal warm cream screen with an animated rose-gold SVG botanical heart illustration and cursive dedication.
4. **The Magical Door** — Cinematic burgundy & plum scene with an ornate arched double door that opens in 3D perspective into golden light rays.
5. **Our Memories** — Interactive Polaroid photo gallery carousel with mobile swipe support, tilted shadows, washi-tape accents, captions, dates, and a full-screen lightbox.
6. **Love Letter** — Tactile linen envelope sealed with a rose-gold heart wax seal that opens in 3D, revealing a textured letter typed out with a live typewriter effect.
7. **Reasons I Love You** — Stacked 3D-flipping love note cards with floating heart confetti and a toggle to reveal every reason at once in a keepsake grid.
8. **The Final Surprise** — Radiant glowing finale revealing *"I'd still choose you, every single time."* with heart confetti and a replay button.

---

## Quick Personalization (One File)

All names, headings, romantic messages, memory captions, dates, love letter paragraphs, reasons, colors, and music path live in a single file:

```
src/config/loveStoryConfig.ts
```

### Replacing Photos
1. Drop your own square/portrait photos into `public/images/` (e.g., `memory-1.jpg`, `memory-2.jpg`, etc.).
2. Update the `image`, `title`, `caption`, `date`, `location`, and `alt` fields inside `loveStoryConfig.memories.items`.

### Replacing Background Music
1. Drop an `.mp3` or `.wav` file into `public/music/` (the project includes a gentle 32-second ambient love theme loop at `public/music/love-theme.wav`).
2. Update `loveStoryConfig.music.src` (e.g., `"/music/our-song.mp3"`).
3. Background music only begins playing after the visitor clicks to open the surprise (respecting browser autoplay rules) and includes a floating mute/unmute pill at all times.

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Theme palette, paper textures, glow & motion utilities
│   ├── icon.svg             # Custom glowing heart favicon
│   ├── layout.tsx           # Google Fonts (Great Vibes, Cormorant Garamond, Plus Jakarta Sans)
│   └── page.tsx             # Entry point
├── config/
│   └── loveStoryConfig.ts   # Single personalization config file
└── components/
    ├── AmbientParticles.tsx # Scene-reactive floating hearts, sparkles & bokeh canvas
    ├── AudioProvider.tsx    # Smooth fade-in audio controller with mute/unmute
    ├── HeartConfetti.tsx    # Interactive heart & petal confetti burst engine
    ├── LoadingScreen.tsx    # Animated beating heart intro loader
    ├── RomanticExperience.tsx # Continuous 8-chapter story orchestrator
    ├── StoryChrome.tsx      # Minimal chapter progress dots, Back & Music toggle
    └── scenes/
        ├── Scene1Beginning.tsx
        ├── Scene2LoveTree.tsx
        ├── Scene3Dedication.tsx
        ├── Scene4MagicalDoor.tsx
        ├── Scene5Memories.tsx
        ├── Scene6LoveLetter.tsx
        ├── Scene7Reasons.tsx
        └── Scene8FinalSurprise.tsx
public/
├── images/                  # Place your memory photos here (memory-1.jpg ... memory-6.jpg)
└── music/                   # Place your background music here (love-theme.wav)
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To verify a production build locally:

```bash
npm run build
npm start
```

---

## Deploying to Vercel via GitHub

1. Create a new repository on [GitHub](https://github.com/new) (keep it private if you want the source to stay personal—you can still share the live Vercel URL).
2. Push this project to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial romantic surprise website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
4. Keep the default **Next.js** framework preset (no environment variables needed).
5. Click **Deploy**—within a minute you'll have a shareable HTTPS link to send to your special person!

---

## Accessibility & Performance

- Respects `prefers-reduced-motion` via Framer Motion `<MotionConfig reducedMotion="user">` and canvas motion guards.
- Mobile-first layout with zero horizontal scrolling (`overflow-x-hidden`).
- Reduced canvas particle counts on narrow screens for silky-smooth animations on phones.
- Keyboard accessible controls (arrow keys and `Escape` inside the gallery lightbox).
