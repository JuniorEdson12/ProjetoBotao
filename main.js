const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      autoplayPolicy: 'no-user-gesture-required',
    },
  });

  // Verifica se o app está empacotado (versão .exe) ou em desenvolvimento
  const isDev = !app.isPackaged;

  // Carrega a URL correta
  const startUrl = isDev
    ? 'http://localhost:3000/' // URL de desenvolvimento
    : `file://${path.join(__dirname, 'build', 'index.html')}`; // Caminho para o arquivo na versão final

  win.loadURL(startUrl);

  // Se estiver em modo de desenvolvimento, pode abrir as ferramentas de desenvolvedor
  if (isDev) {
    // win.webContents.openDevTools();
  }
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