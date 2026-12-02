

# Petalbyte

### A cozy desktop companion for focused, gentle productivity

Petalbyte is a cottagecore-inspired Windows desktop productivity application built with Electron, React, and Express. It brings together a study dashboard, an always-on-top desktop companion, and a small garden that grows alongside your progress.

Use Petalbyte to organize daily tasks, work toward long-term goals, manage notes, and track study sessions—all with a companion nearby to keep you company.

## Screenshots

### Dashboard

![alt text](image.png)

### Companion selection

![alt text](image-1.png)

## The Four Cottage Companions

Petalbyte includes four distinct companions, each with its own artwork, personality, and quotes.

| Companion | Title | Personality |
|---|---|---|
| **Mochi** | The Ecstatic Cottage Cat | An expressive cream-coloured cat with a wide-open mouth, bringing joyful and loud encouragement. |
| **Peel** | The Banana Cottage Cat | A sweet, determined cat tucked inside a ripe yellow banana suit. |
| **Barnaby** | The Zen Pixel Capybara | A grounded pixel-art capybara focused on calm, steady progress. |
| **Sir Quacks-a-Lot** | The Enforcer Chick (With Knife) | A yellow chick holding a kitchen knife who delivers urgent accountability quotes when several tasks are pending. |

## Features

### Desktop companion

- A separate, transparent, always-on-top companion window
- Drag the companion around the desktop
- Resize the companion from 50% to 200%
- Switch companions from the dashboard or system tray
- Pet interactions, mood changes, and companion quotes
- Open the dashboard, hide the companion, or adjust its size from the companion controls

### Daily tasks and progress

- Create, complete, and delete tasks
- Organize tasks by category and priority
- Filter tasks by category and completion status
- Earn experience points for completing tasks
- Track your level and daily completion rate

### Long-term goals

- Create goals with target dates, categories, and notes
- Break goals into milestones and checkpoints
- Track progress as milestones are completed

### Sticky notes and scratchpad

- Create, edit, pin, and delete sticky notes
- Choose from six pastel note themes
- Use the scratchpad for quick thoughts, snippets, and reminders

### Cottage garden

- Switch between Sunny Meadow and Cozy Rain modes
- Unlock plants and decorations as you progress
- Build a small garden sanctuary through task and study progress

### Study timer

- Focus, deep-work, and tea-break timer presets
- Associate study sessions with a category
- Log study time and earn experience points for completed focus sessions

### Data persistence

- Local JSON storage for offline use
- Optional MongoDB Atlas connection
- Express API for tasks, goals, notes, companion settings, progress, study sessions, and garden data

## How Petalbyte works

Petalbyte is organized into three main parts:

1. **Electron** manages the desktop windows, system tray, and communication between the desktop app and its interface.
2. **React** renders the dashboard and floating companion. Shared application state connects tasks, goals, notes, study sessions, and companion settings.
3. **Express** provides the API used by the frontend. Data is stored locally by default, with optional MongoDB Atlas support.

```mermaid
flowchart TD
    A[User interacts with Petalbyte] --> B[Electron desktop application]
    B --> C[React dashboard]
    B --> D[Floating companion window]
    C --> E[Shared application state]
    D --> E
    E --> F[Express API]
    F --> G[Local JSON storage]
    F --> H[MongoDB Atlas - optional]
    E --> I[Tasks, goals, notes, study progress, garden]
    I --> J[XP and companion updates]
```

## Tech stack

| Area | Technologies |
|---|---|
| Desktop application | Electron 34 |
| Frontend | React 18, Vite 6, Tailwind CSS 3 |
| UI and animation | Framer Motion, Lucide React |
| Backend | Node.js, Express 4 |
| Persistence | Local JSON storage, optional MongoDB Atlas with Mongoose |
| Audio and effects | Web Audio API, Canvas Confetti |

## Getting started

### Prerequisites

- Node.js 18 or later
- npm
- Windows, or a desktop environment supported by Electron

### 1. Clone the repository

```bash
git clone https://github.com/niyati2912/petalbyte.git
cd petalbyte
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the application

```bash
npm run dev
```

This starts the Express API, Vite development server, and Electron application.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the backend, frontend development server, and Electron windows |
| `npm run server` | Starts only the Express API |
| `npm run vite` | Starts only the Vite development server |
| `npm run electron` | Launches Electron |
| `npm run build` | Builds the frontend |
| `npm run preview` | Previews the production frontend build |
| `npm test` | Runs the project test suite |

## API overview

The Express API is served under `/api`, by default at `http://localhost:5000/api`.

| Resource | Endpoints |
|---|---|
| Health | `GET /api/health` |
| Tasks | `GET`, `POST` `/api/tasks`; `PUT`, `DELETE` `/api/tasks/:id` |
| Goals | `GET`, `POST` `/api/goals`; `PUT`, `DELETE` `/api/goals/:id` |
| Notes | `GET`, `POST` `/api/notes`; `PUT`, `DELETE` `/api/notes/:id` |
| Scratchpad | `GET`, `POST` `/api/scratchpad` |
| Companion | `GET`, `POST` `/api/companion` |
| Progress and study | `GET`, `POST` `/api/progress`; `POST` `/api/progress/study` |
| Garden | `GET`, `POST` `/api/garden` |

## Project structure

```text
petalbyte/
├── electron/          # Electron main process and preload scripts
├── public/
│   └── assets/        # Companion artwork and application icons
├── server/
│   ├── config/        # Storage adapter
│   ├── data/          # Local runtime data
│   ├── models/        # Mongoose models
│   ├── routes/        # Express API routes
│   └── index.js       # Backend entry point
├── src/
│   ├── components/    # Dashboard, companion, garden, notes, timer, and tasks
│   ├── contexts/      # Shared application state
│   ├── pages/         # Dashboard pages
│   ├── styles/        # Application styles
│   └── utils/         # Companion data and helpers
├── tests/             # Tests
├── docs/
│   ├── images/        # README screenshots
│   ├── ARCHITECTURE.md
│   ├── ATTRIBUTIONS.md
│   └── ROADMAP.md
├── .env.example
├── package.json
└── vite.config.js
```

## Roadmap

Potential future improvements:

- Export study statistics to Markdown or CSV
- Add global keyboard shortcuts for quickly creating tasks
- Add optional companion accessories
- Explore optional cloud synchronization

## Asset credits

The companion artwork and other visual assets should be credited in [`docs/ATTRIBUTIONS.md`](docs/ATTRIBUTIONS.md). Check the asset licences and permissions before redistributing them.

## License

This project is licensed under the MIT License.

