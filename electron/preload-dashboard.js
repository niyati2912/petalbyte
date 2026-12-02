const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Window controls
  minimizeWindow: () => ipcRenderer.send('window:minimize'),
  maximizeWindow: () => ipcRenderer.send('window:maximize'),
  closeWindow: () => ipcRenderer.send('window:close'),

  // Companion controls
  toggleCompanion: (show) => ipcRenderer.send('companion:toggle', show),
  setCompanionMood: (mood) => ipcRenderer.send('companion:set-mood', mood),
  setCompanionCharacter: (charId) => ipcRenderer.send('companion:set-character', charId),
  setCompanionScale: (scale) => ipcRenderer.send('companion:set-scale', scale),
  isCompanionVisible: () => ipcRenderer.invoke('companion:is-visible'),

  // Desktop notifications
  showNotification: (title, body) => ipcRenderer.send('notification:show', { title, body }),

  // Inter-window communication
  onStateUpdate: (callback) => {
    const handler = (event, data) => callback(data);
    ipcRenderer.on('state:update', handler);
    return () => ipcRenderer.removeListener('state:update', handler);
  },
  sendStateUpdate: (data) => ipcRenderer.send('state:update', data),
});
