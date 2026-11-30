const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('companionAPI', {
  // Move companion window on drag
  moveWindow: (deltaX, deltaY) => ipcRenderer.send('companion:move', { deltaX, deltaY }),
  closeCompanion: () => ipcRenderer.send('companion:toggle', false),
  openDashboard: () => ipcRenderer.send('dashboard:show'),

  // Listen for companion updates from Dashboard / Main
  onStateUpdate: (callback) => {
    const handler = (event, data) => callback(data);
    ipcRenderer.on('state:update', handler);
    return () => ipcRenderer.removeListener('state:update', handler);
  },

  // Notify main/dashboard of interaction
  sendStateUpdate: (data) => ipcRenderer.send('state:update', data),

  // Notification trigger
  showNotification: (title, body) => ipcRenderer.send('notification:show', { title, body }),
});
