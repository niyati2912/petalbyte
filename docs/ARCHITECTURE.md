# Purrfect Architecture Documentation

## 1. Overview
**Purrfect** is a high-performance Windows desktop productivity companion application combining an authentic cottagecore Pinterest aesthetic, dual-window Electron architecture, live floating desktop pets, task tracking, study gamification, and an evolving garden sanctuary.

```
                         +--------------------------+
                         |      Electron Main       |
                         |     (electron/main.js)   |
                         +------------+-------------+
                                      |
                 +--------------------+--------------------+
                 |                                         |
                 v                                         v
     +-----------------------+                 +-----------------------+
     | Window A: Dashboard   |                 | Window B: Floating    |
     | (Framed 1240x840)     |                 | (Frameless, Alpha BG, |
     | - Tasks & Goals       |                 |  Always on Top, Drag) |
     | - Sticky Notes        |                 | - Speech Bubbles      |
     | - Study Timer         |                 | - Overdue Warning     |
     | - Garden Sanctuary    |                 | - Poking / Petting    |
     +-----------+-----------+                 +-----------+-----------+
                 |                                         |
                 | IPC: state:update                       | IPC: companion:move
                 +--------------------+--------------------+
                                      |
                                      v
                         +--------------------------+
                         |      Express Backend     |
                         |     (server/index.js)    |
                         +------------+-------------+
                                      |
                     +----------------+----------------+
                     |                                 |
                     v                                 v
        +-------------------------+       +-------------------------+
        |   Local File Adapter    |       |      MongoDB Atlas      |
        |  (server/data/store)    |       |   (Mongoose Models)     |
        |  Default / Fast Offline |       |   (When MONGODB_URI set)|
        +-------------------------+       +-------------------------+
```

---

## 2. Electron Dual-Window Architecture

### Window A: Main Dashboard
- Normal desktop window (`width: 1240`, `height: 840`, `minWidth: 960`, `minHeight: 660`).
- Loads React application root (`/`).
- Secure IPC via `electron/preload-dashboard.js`.
- `contextIsolation: true`, `nodeIntegration: false`, `sandbox: false`.

### Window B: Floating Companion
- Frameless, transparent background (`transparent: true`, `frame: false`).
- Always on top of all windows (VS Code, Chrome, Terminal, etc.).
- Custom mouse-event delta tracking for buttery-smooth window dragging:
  ```javascript
  window.companionAPI.moveWindow(deltaX, deltaY);
  ```
- Speech bubbles rendering live contextual dialogue, tips, and the knife enforcer alerts.

### System Tray
- Windows system tray icon (`public/assets/tray-icon.png`).
- Double-click restores Dashboard.
- Right-click menu allows showing/hiding dashboard, toggling floating companion, switching active companion between the 4 animals, and quitting.

---

## 3. Persistence Abstraction: Local Adapter & MongoDB Atlas

The backend seamlessly supports two operating tiers:
1. **Local File Adapter (`server/config/storageAdapter.js`)**:
   - Zero-configuration local development.
   - Writes atomic snapshots to `server/data/store.json`.
   - Never fails when internet or cloud credentials are unavailable.
2. **MongoDB Atlas (`server/models/`)**:
   - Automatically activates if `MONGODB_URI` is provided in `.env`.
   - Mongoose schemas with strict validations for tasks, sticky notes, long-term goals, companion state, and garden evolution.
   - `/api/health` indicates active storage mode in real-time.

---

## 4. Security
- Sensitive credentials (`.env`) are excluded via `.gitignore`.
- React never accesses Node.js filesystem directly; all operations pass through validated REST APIs or secure `contextBridge` IPC endpoints.
