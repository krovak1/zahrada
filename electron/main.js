// Dům na louce – obal v Electronu. Hra se načítá z vlastního protokolu, internet není potřeba.
const { app, BrowserWindow, Menu, protocol, net, session } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const KOREN = path.join(__dirname, 'web'), TEST = process.argv.includes('--test-snimek');

// na noteboocích se dvěma grafikami vzít tu výkonnější
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
protocol.registerSchemesAsPrivileged([{ scheme: 'dum', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

let okno;
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (okno) { if (okno.isMinimized()) okno.restore(); okno.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('dum', req => {
      let p; try { p = decodeURIComponent(new URL(req.url).pathname); } catch { return new Response('', { status: 400 }); }
      const f = path.normalize(path.join(KOREN, p === '/' ? 'index.html' : p));
      if (!f.startsWith(KOREN + path.sep)) return new Response('', { status: 403 });
      return net.fetch(pathToFileURL(f).toString()).catch(() => new Response('', { status: 404 }));
    });
    session.defaultSession.setPermissionRequestHandler((w, prava, cb) => cb(['pointerLock', 'fullscreen'].includes(prava)));
    Menu.setApplicationMenu(null);
    okno = new BrowserWindow({
      width: 1440, height: 860, minWidth: 800, minHeight: 560, title: 'Dům na louce', backgroundColor: '#8fb0d4', show: false,
      icon: path.join(__dirname, 'icon.png'), webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
    });
    okno.once('ready-to-show', () => { if (!TEST) okno.maximize(); okno.show(); });
    okno.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    okno.webContents.on('will-navigate', (e, u) => { if (!u.startsWith('dum://')) e.preventDefault(); });
    okno.webContents.on('before-input-event', (e, i) => {
      if (i.type !== 'keyDown') return;
      if (i.key === 'F11' || (i.key === 'Enter' && i.alt)) { okno.setFullScreen(!okno.isFullScreen()); e.preventDefault(); }
      if (i.key === 'F12') okno.webContents.toggleDevTools();
      if (i.key.toLowerCase() === 'q' && i.control) app.quit();
    });
    okno.webContents.on('console-message', d => { if (TEST) console.log('[web]', d.message ?? d); });
    okno.loadURL('dum://hra/index.html' + (TEST ? '?q=nizka&test' : ''));
    if (TEST) okno.webContents.on('did-finish-load', async () => { // kontrola sestaveného balíčku
      for (let i = 0; i < 90; i++) { if (await okno.webContents.executeJavaScript('!!window.__hotovo')) break; await new Promise(r => setTimeout(r, 1000)); }
      await okno.webContents.executeJavaScript('__t.C0.pribeh(true).then(() => !!__t.C0.rpg)').then(r => console.log('PRIBEH', r));
      const o = await okno.webContents.executeJavaScript("__t.krok(.05);__t.kresli();JSON.stringify([document.querySelector('#stav').textContent,__t.ren.info.render.triangles,(()=>{try{localStorage.setItem('a','1');return localStorage.getItem('a')}catch(e){return e.message}})()])");
      console.log('VYSLEDEK', o); await new Promise(r => setTimeout(r, 1500)); fs.writeFileSync(process.env.TEST_SNIMEK || path.join(app.getPath('temp'), 'el.png'), (await okno.webContents.capturePage()).toPNG()); app.quit();
    });
  });
  app.on('window-all-closed', () => app.quit());
}
