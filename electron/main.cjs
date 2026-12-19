// Janela do app de desktop (Linux e Windows). Abre o app da pasta www (gerada por "npm run build").
const { app, BrowserWindow, shell } = require("electron");
const path = require("node:path");

// Datas, horas e textos do sistema em português do Brasil.
app.commandLine.appendSwitch("lang", "pt-BR");

function criarJanela() {
  const janela = new BrowserWindow({
    width: 440,
    height: 760,
    minWidth: 360,
    minHeight: 520,
    title: "Carrinho",
    backgroundColor: "#101114",
    icon: path.join(__dirname, "..", "build", "icon.png"),
    autoHideMenuBar: true,
  });
  janela.removeMenu();
  // Links externos abrem no navegador, nunca dentro do app.
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  janela.loadFile(path.join(__dirname, "..", "www", "index.html"));
}

app.whenReady().then(() => {
  criarJanela();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
