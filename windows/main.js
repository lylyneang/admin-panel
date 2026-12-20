const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 900, height: 800, title: 'Admin គ្រប់គ្រងកម្មវិធី' });
  win.loadURL('https://lylyneang.github.io/admin-panel/');
});
app.on('window-all-closed', () => app.quit());
