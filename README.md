# 🌸 Purrfect • Cottagecore Desktop Productivity Companion

> A whimsical, authentic Pinterest-inspired Windows desktop productivity application featuring floating animal companions, daily tasks, long-term aspirations, pastel sticky notes, a study timer, and a living garden sanctuary that evolves with your focus.

---

## 🐾 The Four Locked Animal Companions

Purrfect features exactly four authentic user-selected animal companions:

1. **Mochi (Cat 1)** — The expressive cream cat with the wide open, joyful screaming mouth.
2. **Peel (Banana Cat)** — The sweet, determined cat snugly tucked inside a yellow banana suit.
3. **Barnaby (Pixel Capybara)** — The grounded, zen brown pixel-art capybara.
4. **Sir Quacks-a-Lot (Chick with Knife)** — The fierce yellow chick holding a knife who steps in with humorous urgent reminders when tasks are ignored for 3 to 4 days!

---

## ✨ Features

- **Dual-Window Electron Architecture**:
  - **Window A (Dashboard)**: Full cottagecore workspace with tasks, goals, sticky notes, study timer, and garden.
  - **Window B (Floating Companion)**: Frameless, transparent, always-on-top pet that sits on your Windows desktop above VS Code, Chrome, and terminals, delivering gentle reminders and cheering your progress.
- **Immediate Today's Tasks**:
  - Live formatted Date and Time display.
  - Category tags (DSA, SQL, MongoDB, Operating Systems, Java, Game Dev, AI/ML, Open Source, Personal).
  - Priority levels (Low, Medium, High, Urgent).
  - Checkpoint completions award +50 XP and shower celebratory confetti!
  - **Duck with Knife Alert**: Automatically sounds the alarm if tasks are overdue or ignored for 3+ days!
- **Long-Term Aspirations**:
  - Define career & study milestones with target dates, checklists, notes, and progress bars.
- **Pastel Sticky Notes & Scratchpad**:
  - Pastel paper notes (Lavender, Blush, Cream, Sage, Butter, Peach) with washi tape accents.
  - Quick auto-saving desk scratchpad for rapid thoughts and code snippets.
- **The Living Cottage Garden**:
  - **Sunny Meadow Mode**: Warm golden light, blooming wildflowers, and fluttering butterflies as tasks are completed.
  - **Cozy Rain Mode**: Gentle raindrops on glass, candle glow, warm tea, and compassionate task rescheduling.
  - Unlockable garden flora & curios (daisies, lavender, birdbaths, fireflies) as streaks increase!
- **Study Session Timer (Pomodoro)**:
  - 25m Focus, 50m Deep, or 5m Tea Break sessions that log hours and XP directly into your daily stats.
- **Dual Persistence Architecture**:
  - Works 100% out of the box with zero configuration using the fast local JSON storage adapter (`server/data/store.json`).
  - Seamlessly connects to MongoDB Atlas whenever a `MONGODB_URI` is specified in `.env`.

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Test Suite
```bash
npm run test
```

### 3. Launch Development Application
```bash
npm run dev
```
This runs the Express backend (`http://localhost:5000`), the Vite frontend (`http://localhost:5173`), and launches both Electron windows (Dashboard + Floating Desktop Pet).

### 4. Optional: Connect MongoDB Atlas
Create a `.env` file (copied from `.env.example`) and add your Atlas connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/purrfect?retryWrites=true&w=majority
```
If omitted, Purrfect will automatically run in fast, offline local storage mode.

---

## 🛠️ Tech Stack
- **Desktop Runtime**: Electron
- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons, Canvas-Confetti
- **Backend**: Node.js, Express, Cors, Dotenv
- **Database**: Mongoose (MongoDB Atlas) + Built-in Local Storage Adapter
- **Audio**: Web Audio API Procedural Synthesis (gentle wind chimes)
