const { app, BrowserWindow, ipcMain, Tray, Menu, Notification, screen } = require('electron');
const path = require('path');

const fs = require('fs');

let dashboardWindow = null;
let companionWindow = null;
let tray = null;

const distPath = path.join(__dirname, '../dist/index.html');
const hasDist = fs.existsSync(distPath);
const isDev = process.argv.includes('--dev') || (!hasDist && process.env.NODE_ENV !== 'production');
const VITE_DEV_SERVER_URL = 'http://localhost:5173';

function createDashboardWindow() {
  dashboardWindow = new BrowserWindow({
    width: 1240,
    height: 840,
    minWidth: 960,
    minHeight: 660,
    title: 'Purrfect • Cottagecore Productivity',
    icon: path.join(__dirname, '../public/assets/icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload-dashboard.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
    backgroundColor: '#FAF7F2',
    show: false,
  });

  if (isDev) {
    dashboardWindow.loadURL(VITE_DEV_SERVER_URL);
  } else {
    dashboardWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  dashboardWindow.webContents.on('did-finish-load', () => {
    console.log('🌸 [Main] Dashboard window finished loading.');
    setTimeout(() => {
      dashboardWindow.webContents.capturePage().then((image) => {
        const dest = path.join('C:/Users/Niyati/.gemini/antigravity/brain/728dc437-bc1e-4b7a-84ce-07b0ffff5150', 'dashboard_preview.png');
        fs.writeFileSync(dest, image.toPNG());
        console.log('📸 [Main] Dashboard captured to', dest);
      }).catch(err => console.error('Screenshot err:', err));
    }, 1500);
  });
  dashboardWindow.webContents.on('did-fail-load', (e, code, desc) => {
    console.error('❌ [Main] Dashboard window failed to load:', code, desc);
  });

  dashboardWindow.once('ready-to-show', () => {
    console.log('🌸 [Main] Dashboard ready-to-show.');
    dashboardWindow.show();
  });

  dashboardWindow.on('closed', () => {
    dashboardWindow = null;
  });
}

function createCompanionWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;

  const winWidth = 320;
  const winHeight = 380;

  companionWindow = new BrowserWindow({
    width: winWidth,
    height: winHeight,
    x: screenWidth - winWidth - 30,
    y: screenHeight - winHeight - 30,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: false,
    hasShadow: false,
    icon: path.join(__dirname, '../public/assets/icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload-companion.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
    backgroundColor: '#00000000',
    show: false,
  });

  if (isDev) {
    companionWindow.loadURL(`${VITE_DEV_SERVER_URL}/?window=companion`);
  } else {
    companionWindow.loadFile(distPath, { query: { window: 'companion' } });
  }

  companionWindow.webContents.on('did-finish-load', () => {
    console.log('🐾 [Main] Companion window finished loading.');
    setTimeout(() => {
      companionWindow.webContents.capturePage().then((image) => {
        const dest = path.join('C:/Users/Niyati/.gemini/antigravity/brain/728dc437-bc1e-4b7a-84ce-07b0ffff5150', 'companion_preview.png');
        fs.writeFileSync(dest, image.toPNG());
        console.log('📸 [Main] Companion captured to', dest);
      }).catch(err => console.error('Companion screenshot err:', err));
    }, 1500);
  });
  companionWindow.webContents.on('did-fail-load', (e, code, desc) => {
    console.error('❌ [Main] Companion window failed to load:', code, desc);
  });

  companionWindow.once('ready-to-show', () => {
    console.log('🐾 [Main] Companion ready-to-show.');
    companionWindow.show();
  });

  companionWindow.on('closed', () => {
    companionWindow = null;
  });
}

function createTray() {
  const iconPath = path.join(__dirname, '../public/assets/tray-icon.png');
  tray = new Tray(iconPath);
  tray.setToolTip('Purrfect • Cottagecore Productivity');

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '🌸 Show Purrfect Dashboard',
      click: () => {
        if (dashboardWindow) {
          if (dashboardWindow.isMinimized()) dashboardWindow.restore();
          dashboardWindow.focus();
        } else {
          createDashboardWindow();
        }
      },
    },
    {
      label: '🐾 Toggle Floating Companion',
      click: () => {
        if (companionWindow) {
          if (companionWindow.isVisible()) {
            companionWindow.hide();
          } else {
            companionWindow.show();
          }
        } else {
          createCompanionWindow();
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Active Companion',
      submenu: [
        {
          label: '🐱 Screaming/Happy Cat (Cat 1)',
          click: () => broadcastStateUpdate({ activeCompanion: 'cat1' }),
        },
        {
          label: '🍌 Banana Cat',
          click: () => broadcastStateUpdate({ activeCompanion: 'bananacat' }),
        },
        {
          label: '🌿 Pixel Capybara',
          click: () => broadcastStateUpdate({ activeCompanion: 'capybara' }),
        },
        {
          label: '🐥 Duck with Knife (Urgent Mode)',
          click: () => broadcastStateUpdate({ activeCompanion: 'duck', mood: 'urgent' }),
        },
      ],
    },
    { type: 'separator' },
    {
      label: 'Quit Purrfect',
      click: () => {
        app.isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);
  tray.on('double-click', () => {
    if (dashboardWindow) {
      if (dashboardWindow.isMinimized()) dashboardWindow.restore();
      dashboardWindow.focus();
    }
  });
}

function broadcastStateUpdate(data) {
  if (dashboardWindow && !dashboardWindow.isDestroyed()) {
    dashboardWindow.webContents.send('state:update', data);
  }
  if (companionWindow && !companionWindow.isDestroyed()) {
    companionWindow.webContents.send('state:update', data);
  }
}

// IPC Handlers
ipcMain.on('window:minimize', () => {
  if (dashboardWindow) dashboardWindow.minimize();
});

ipcMain.on('window:maximize', () => {
  if (dashboardWindow) {
    if (dashboardWindow.isMaximized()) {
      dashboardWindow.unmaximize();
    } else {
      dashboardWindow.maximize();
    }
  }
});

ipcMain.on('window:close', () => {
  if (dashboardWindow) dashboardWindow.close();
});

ipcMain.on('dashboard:show', () => {
  if (dashboardWindow) {
    if (dashboardWindow.isMinimized()) dashboardWindow.restore();
    dashboardWindow.show();
    dashboardWindow.focus();
  } else {
    createDashboardWindow();
  }
});

ipcMain.on('companion:toggle', (event, show) => {
  if (companionWindow) {
    if (typeof show === 'boolean') {
      show ? companionWindow.show() : companionWindow.hide();
    } else {
      companionWindow.isVisible() ? companionWindow.hide() : companionWindow.show();
    }
  } else if (show !== false) {
    createCompanionWindow();
  }
});

ipcMain.handle('companion:is-visible', () => {
  return companionWindow ? companionWindow.isVisible() : false;
});

ipcMain.on('companion:move', (event, { deltaX, deltaY }) => {
  if (companionWindow && !companionWindow.isDestroyed()) {
    const [x, y] = companionWindow.getPosition();
    companionWindow.setPosition(Math.round(x + deltaX), Math.round(y + deltaY));
  }
});

ipcMain.on('companion:set-mood', (event, mood) => {
  broadcastStateUpdate({ mood });
});

ipcMain.on('companion:set-character', (event, characterId) => {
  broadcastStateUpdate({ activeCompanion: characterId });
});

ipcMain.on('state:update', (event, data) => {
  broadcastStateUpdate(data);
});

ipcMain.on('notification:show', (event, { title, body }) => {
  if (Notification.isSupported()) {
    new Notification({
      title: title || 'Purrfect Cottage Reminder',
      body: body || 'Time to check your cottage tasks! 🌸',
      icon: path.join(__dirname, '../public/assets/tray-icon.png'),
    }).show();
  }
});

app.whenReady().then(() => {
  createDashboardWindow();
  createCompanionWindow();
  createTray();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createDashboardWindow();
      createCompanionWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
