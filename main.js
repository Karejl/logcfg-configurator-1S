const { app, BrowserWindow, dialog, ipcMain, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 880,
    minWidth: 1024,
    minHeight: 720,
    title: 'Генератор logcfg.xml',
    icon: path.join(__dirname, 'assets', 'xml.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    show: false,
    backgroundColor: '#0d1117',
    titleBarStyle: 'default',
    autoHideMenuBar: true
  });

  Menu.setApplicationMenu(null);

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers
ipcMain.handle('save-file', async (event, { defaultPath, filters, content }) => {
  try {
    const { filePath } = await dialog.showSaveDialog(mainWindow, {
      defaultPath,
      filters,
      properties: ['createDirectory', 'showOverwriteConfirmation']
    });
    if (!filePath) return { canceled: true };
    fs.writeFileSync(filePath, content, 'utf-8');
    return { canceled: false, filePath };
  } catch (err) {
    return { canceled: false, error: err.message };
  }
});

ipcMain.handle('load-file', async (event, { filters }) => {
  try {
    const { filePaths, canceled } = await dialog.showOpenDialog(mainWindow, {
      filters,
      properties: ['openFile']
    });
    if (canceled || !filePaths.length) return { canceled: true };
    const content = fs.readFileSync(filePaths[0], 'utf-8');
    return { canceled: false, content, filePath: filePaths[0] };
  } catch (err) {
    return { canceled: false, error: err.message };
  }
});
