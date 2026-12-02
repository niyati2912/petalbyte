# 🌸 Purrfect • Cottagecore Desktop Productivity Companion

> A whimsical, cottagecore-inspired Windows desktop productivity application built with **Electron**, **React**, and **Express**. Purrfect pairs a full-featured study & task dashboard with an always-on-top, draggable, **resizable** floating desktop animal companion and an evolving cottage garden sanctuary.

---

## 🐾 The Four Animal Companions

Purrfect features four distinct desktop companions defined in [`src/utils/companionData.js`](src/utils/companionData.js):

| ID | Name | Title | Personality & Role |
| --- | --- | --- | --- |
| `cat1` | **Mochi** | The Ecstatic Cottage Cat | Expressive cream cat with a wide-open screaming mouth for loud cottagecore cheerleading. |
| `bananacat` | **Peel** | The Banana Cottage Cat | Sweet, determined cat snugly tucked inside a ripe yellow banana suit. |
| `capybara` | **Barnaby** | The Zen Pixel Capybara | Grounded brown pixel-art capybara focused on calm, steady progress (rendered with crisp `pixelated` scaling). |
| `duck` | **Sir Quacks-a-Lot** | The Enforcer Chick (With Knife) | Cute yellow chick holding a kitchen knife that takes over with urgent accountability quotes when 3+ tasks are pending (`threatLevel >= 3`). |

---

## ✨ Features

### 1. Dual-Window Electron Architecture & System Tray
- **Window A — Main Dashboard**: Full workspace (`1240×840`, min `960×660`) housing tasks, long-term goals, sticky notes, the cottage garden, and the Pomodoro study timer.
- **Window B — Floating Desktop Companion**: Frameless, transparent, always-on-top pet window (`electron/main.js`) that floats above VS Code, browsers, and terminals.
  - Drag anywhere on your screen with the mouse.
  - Hover over the pet to reveal the mini toolbar: **Pet** (heart animation + quote cycle), **Switch Companion**, **Zoom Out / Reset % / Zoom In**, **Open Dashboard**, and **Hide Companion**.
- **System Tray Integration**: Quick actions to show the dashboard, toggle the floating pet, switch active companions, or change companion size directly from the Windows tray.

### 2. Resizable Pixel Animal & Companion Window
Scale your floating companion smoothly from **50% to 200%** (`88×88 px` to `352×352 px` around the `176×176 px` base sprite):
- **Corner Drag Handle**: Hover over the floating pet and drag the bottom-right resize grip (`MoveDiagonal2`) to resize in real time.
- **Mouse Wheel**: Scroll up or down while hovering over the animal to adjust size in `8%` increments.
- **Hover Toolbar Controls**: Click `-` / `+` (`15%` steps) or click the percentage badge to reset to `100%`.
- **Dashboard Size Slider & Presets**: Open the companion modal from the header to adjust the slider (`50%`–`200%`) or choose a preset (**Small 75%**, **Normal 100%**, **Large 140%**, **Giant 175%**).
- **Tray Submenu**: Switch sizes directly from the **Companion Size** menu in the system tray.
- **Smart Window Anchoring & Persistence**: The transparent Electron window automatically resizes its bounds while keeping its bottom-center anchored and clamped inside the active display's work area, and persists `companion.scale` across restarts.

### 3. Today's Tasks & Gamification
- **Live Date & Clock**: Real-time date and clock in the dashboard header.
- **Categories**: `DSA`, `SQL`, `MongoDB`, `Operating Systems`, `Java`, `Game Development`, `AI/ML`, `Open Source`, and `Personal`.
- **Priorities & Filters**: `Low`, `Medium`, `High`, and `Urgent` priority badges with category and completion status filters (`all`, `pending`, `completed`).
- **Celebration & XP**: Completing a task awards **+50 XP**, updates your level (`Math.floor(xp / 100) + 1`), fires pastel `canvas-confetti`, plays a procedural Web Audio chime, and temporarily puts your companion into `celebration` mood.

### 4. Long-Term Aspirations
- Track multi-step career and study goals with target dates, categories, notes, interactive milestone checkpoints, and automatic percentage progress calculation.

### 5. Pastel Sticky Notes & Quick Desk Scratchpad
- **Sticky Notes Board**: Create, edit, pin (pinned notes sort first), and delete notes in six pastel themes (`Lavender`, `Blush`, `Cream`, `Sage`, `Butter`, `Peach`) with washi-tape accents.
- **Quick Desk Scratchpad**: Auto-saving scratchpad area for quick ideas, snippets, and reminders.

### 6. The Living Cottage Garden
- **Atmospheric Modes**: Toggle between **Sunny Meadow** and **Cozy Rain** modes in the header or garden view.
- **Unlockable Flora & Curios**:
  - **White Daisies** (`Level 1`)
  - **Sunbeam Butterflies** (`Level 2`)
  - **Fragrant Lavender** (`Level 2`)
  - **Night Fireflies** (`3-Day Streak`)
  - **Mossy Birdbath** (`Level 3`)
  - **Wild Rose Trellis** (`Level 5`)

### 7. Study Session Timer (Pomodoro)
- Preset blocks for **25m Focus**, **50m Deep**, and **5m Tea Break** tied to your study category.
- Completing a focus block logs today's and total study hours, awards proportional XP (`Math.round(hours * 30)`), and increments category study counts.

### 8. Dual Persistence Architecture
- **Zero-Config Local Storage**: Works offline out of the box using `server/data/store.json` via `server/config/storageAdapter.js`.
- **Optional MongoDB Atlas**: Configure `MONGODB_URI` in `.env` to connect to MongoDB Atlas via Mongoose (`server/models/*`), automatically falling back to local file storage if unreachable or omitted.

---

## 🛠️ Tech Stack

- **Desktop Shell**: Electron 34 (`electron/main.js`, context-isolated preload scripts)
- **Frontend**: React 18, Vite 6, Tailwind CSS 3, Framer Motion, Lucide Icons, Canvas Confetti
- **Audio**: Web Audio API procedural synthesis (`playCozyChime` for `pop`, `success`, and `knife` sound effects)
- **Backend**: Node.js, Express 4, CORS, Dotenv
- **Database**: Local JSON adapter (`server/data/store.json`) + optional Mongoose 8 (MongoDB Atlas)

---

## 📁 Project Structure

```text
Purrfect/
├── electron/
│   ├── main.js                 # Dual BrowserWindow lifecycle, tray menu, & IPC handlers
│   ├── preload-companion.js    # Context-isolated bridge for FloatingCompanionApp
│   └── preload-dashboard.js    # Context-isolated bridge for MainDashboard
├── public/
│   └── assets/
│       ├── animals/            # Companion artwork (cat1, bananacat, capybara, duck)
│       ├── icon.png
│       └── tray-icon.png
├── server/
│   ├── index.js                # Express server & optional MongoDB Atlas connection
│   ├── config/
│   │   └── storageAdapter.js   # Local JSON persistence adapter (server/data/store.json)
│   ├── data/
│   │   └── store.json          # Runtime local data store
│   ├── models/                 # Mongoose schemas (Companion, Garden, Goal, Progress, StickyNote, Task)
│   └── routes/
│       └── api.js              # REST endpoints mounted at /api
├── src/
│   ├── main.jsx                # Routes between MainDashboard and FloatingCompanionApp (?window=companion)
│   ├── components/
│   │   ├── CompanionModal.jsx  # Companion selector + size slider & presets
│   │   ├── CottageGarden.jsx   # Sunny/rainy living meadow & unlockables
│   │   ├── FloatingCompanionApp.jsx # Always-on-top draggable & resizable desktop pet
│   │   ├── Header.jsx          # Clock, navigation tabs, XP/streak, weather & pet toggles
│   │   ├── LongTermGoals.jsx   # Milestones, checkpoints, & progress bars
│   │   ├── StickyNotesBoard.jsx# Pastel sticky notes & auto-saving scratchpad
│   │   ├── StudyTimer.jsx      # Pomodoro focus/break timer
│   │   └── TodayTasks.jsx      # Task CRUD, categories, priorities, & filters
│   ├── contexts/
│   │   └── AppContext.jsx      # Shared state, API sync, IPC broadcasts, & cozy chimes
│   ├── pages/
│   │   └── MainDashboard.jsx   # Main dashboard layout
│   ├── styles/
│   │   └── index.css           # Tailwind setup, gingham/paper textures, & cottage animations
│   └── utils/
│       └── companionData.js    # Companion definitions, quotes, & scale helpers
├── tests/
│   └── run-tests.js            # Unit & persistence test suite
├── docs/
│   ├── ARCHITECTURE.md
│   ├── ATTRIBUTIONS.md
│   └── ROADMAP.md
├── .env.example
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **Windows** (or desktop environment supported by Electron for transparent always-on-top windows)

### 1. Install Dependencies
```bash
npm install
```

### 2. Optional Environment Configuration
Copy `.env.example` to `.env` if you want to customize the server port or connect MongoDB Atlas:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=
JWT_SECRET=cottagecore_lavender_dream_secret_2026
```
Leave `MONGODB_URI` empty to run in offline local JSON storage mode (`server/data/store.json`).

### 3. Launch in Development Mode
```bash
npm run dev
```
This starts concurrently:
1. Express API backend on `http://localhost:5000`
2. Vite dev server on `http://localhost:5173` (with `/api` proxied to `:5000`)
3. Electron app (`electron . --dev`) opening both the Dashboard and Floating Companion windows

### 4. Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Express server, Vite dev server, and Electron windows together |
| `npm run server` | Starts only the Express API server (`node server/index.js`) |
| `npm run vite` | Starts only the Vite frontend dev server on port `5173` |
| `npm run electron` | Launches Electron against built `dist/index.html` (falls back to dev if `dist/` is missing) |
| `npm run build` | Builds the React frontend into `dist/` via Vite |
| `npm run preview` | Previews the built Vite bundle |
| `npm test` | Runs the unit & persistence suite (`node tests/run-tests.js`) |

---

## 🔌 REST API Endpoints

All endpoints are served under `/api` (`http://localhost:5000/api` by default):

| Resource | Endpoints |
| --- | --- |
| **Health** | `GET /api/health` |
| **Tasks** | `GET /api/tasks`, `POST /api/tasks`, `PUT /api/tasks/:id`, `DELETE /api/tasks/:id` |
| **Goals** | `GET /api/goals`, `POST /api/goals`, `PUT /api/goals/:id`, `DELETE /api/goals/:id` |
| **Sticky Notes** | `GET /api/notes`, `POST /api/notes`, `PUT /api/notes/:id`, `DELETE /api/notes/:id` |
| **Scratchpad** | `GET /api/scratchpad`, `POST /api/scratchpad` |
| **Companion** | `GET /api/companion`, `POST /api/companion` (supports `activeCompanion`, `mood`, `threatLevel`, `scale`, etc.) |
| **Progress & Study** | `GET /api/progress`, `POST /api/progress`, `POST /api/progress/study` |
| **Garden** | `GET /api/garden`, `POST /api/garden` |

---

## 📚 Additional Documentation

- [Architecture Notes](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Attributions](docs/ATTRIBUTIONS.md)

---

## 📄 License

MIT
