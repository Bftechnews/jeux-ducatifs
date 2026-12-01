const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");
function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1100, height: 800, minWidth: 420, minHeight: 600,
    title: "Jeux de français",
    backgroundColor: "#fffdf7",
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  win.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
