'use strict';
const { app, BrowserWindow, Menu, Notification, Tray, dialog, ipcMain, nativeImage, protocol, session, shell } = require('electron');
const fs = require('fs'), path = require('path');
const { Store } = require('./store'), desk = require('./desktop'), { Code } = require('./code');

app.setName('Codaro');
if (process.env.CODARO_DATA) app.setPath('userData', path.resolve(process.env.CODARO_DATA));
if (!app.requestSingleInstanceLock()) app.exit(0);
protocol.registerSchemesAsPrivileged([{ scheme: 'codaro', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

const UI = path.join(__dirname, '..', 'ui'), HOME = 'codaro://app/index.html', ICON = path.join(__dirname, '..', 'build', 'icons', '512x512.png');
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' data: blob:; frame-src 'self'; base-uri 'none'; form-action 'none'";
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', ttf: 'font/ttf', woff2: 'font/woff2', woff: 'font/woff', svg: 'image/svg+xml', png: 'image/png' };
let win = null, store = null, code = null, tray = null, quitting = false, prefs = {}, saveT = 0, openError = '', fresh = false;

/* ---- this computer's settings ---- */
const prefsFile = () => path.join(app.getPath('userData'), 'app.json');
function loadPrefs() {
  let p = {}; try { p = JSON.parse(fs.readFileSync(prefsFile(), 'utf8')); } catch {}
  fresh = !p.folder && !process.env.CODARO_FOLDER;
  prefs = { repos: {}, folder: '', controls: 'auto', background: true, login: false, spell: true, told: false, bounds: null, maximized: false, ...p };
  prefs.folder = process.env.CODARO_FOLDER || prefs.folder || path.join(app.getPath('documents'), 'Codaro');
  if (!prefs.repos || typeof prefs.repos !== 'object' || Array.isArray(prefs.repos)) prefs.repos = {}; code = new Code(prefs.repos, savePrefs);
}
function savePrefs() { clearTimeout(saveT); try { fs.mkdirSync(app.getPath('userData'), { recursive: true }); fs.writeFileSync(prefsFile() + '.tmp', JSON.stringify(prefs, null, 2)); fs.renameSync(prefsFile() + '.tmp', prefsFile()); } catch {} }

/* ---- notes folder ---- */
const tell = (name, v) => { if (win && !win.isDestroyed()) win.webContents.send(name, v); };
async function openStore(folder) {
  const s = new Store(folder, all => tell('notes', all)); await s.open();
  if (store) await store.close(); store = s; openError = '';
}

/* ---- window ---- */
function flushPage() { // asks the page to save what is still being typed, and waits for it
  if (!win || win.isDestroyed() || win.webContents.isCrashed() || !win.webContents.getURL()) return Promise.resolve();
  return new Promise(done => { const t = setTimeout(end, 4000); function end() { clearTimeout(t); ipcMain.removeListener('codaro-flushed', end); done(); } ipcMain.once('codaro-flushed', end); win.webContents.send('flush'); });
}
const winState = () => tell('window', { focused: win.isFocused(), maximized: win.isMaximized(), full: win.isFullScreen() });
function rememberBounds() { if (!win || win.isDestroyed()) return; prefs.maximized = win.isMaximized(); if (!prefs.maximized && !win.isFullScreen()) prefs.bounds = win.getBounds(); clearTimeout(saveT); saveT = setTimeout(savePrefs, 500); }
function createWindow(show = true) {
  const kind = desk.controls(prefs.controls), b = prefs.bounds || {};
  const w = win = new BrowserWindow({
    width: Math.max(480, b.width || 1280), height: Math.max(400, b.height || 820), ...(Number.isFinite(b.x) && Number.isFinite(b.y) ? { x: b.x, y: b.y } : {}),
    minWidth: 480, minHeight: 400, show: false, title: 'Codaro', icon: ICON, backgroundColor: '#0f1011',
    ...(kind === 'mac' ? { titleBarStyle: 'hiddenInset', trafficLightPosition: { x: 18, y: 16 } } : { frame: kind === 'system' }),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: true, backgroundThrottling: false },
  });
  if (prefs.maximized) w.once('show', () => w.maximize());
  if (show) w.once('ready-to-show', () => w.show());
  for (const e of ['focus', 'blur', 'maximize', 'unmaximize', 'enter-full-screen', 'leave-full-screen']) w.on(e, winState);
  w.on('focus', () => store?.check?.());
  for (const e of ['resize', 'move', 'maximize', 'unmaximize']) w.on(e, rememberBounds);
  let closing = false;
  w.on('close', async e => {
    if (w.sure) return; e.preventDefault(); if (closing) return; closing = true;
    await flushPage(); closing = false;
    if (!quitting && prefs.background) { w.hide(); if (!prefs.told) { prefs.told = true; savePrefs(); notify({ body: 'Codaro is still running, so your reminders keep working. You can turn this off in Settings.' }); } return; }
    w.sure = true; w.close();
  });
  w.on('closed', () => { if (win === w) win = null; });
  const wc = w.webContents, mod = i => process.platform === 'darwin' ? i.meta : i.control;
  wc.setWindowOpenHandler(({ url }) => { openLink(url); return { action: 'deny' }; });
  wc.on('will-navigate', (e, url) => { if (!url.startsWith(HOME)) { e.preventDefault(); openLink(url); } });
  wc.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return; const k = i.key.toLowerCase(), z = wc.getZoomLevel();
    if (process.platform !== 'darwin' && mod(i) && !i.alt) {
      if (k === 'q') { e.preventDefault(); app.quit(); } else if (k === 'w') { e.preventDefault(); w.close(); }
      else if (k === '=' || k === '+') { e.preventDefault(); wc.setZoomLevel(Math.min(4, z + .5)); } else if (k === '-') { e.preventDefault(); wc.setZoomLevel(Math.max(-3, z - .5)); } else if (k === '0') { e.preventDefault(); wc.setZoomLevel(0); }
      else if (k === 'i' && i.shift) { e.preventDefault(); wc.toggleDevTools(); }
    } else if (k === 'f11') { e.preventDefault(); w.setFullScreen(!w.isFullScreen()); }
  });
  wc.on('context-menu', (_, p) => tell('context', { x: p.x, y: p.y, edit: p.isEditable, text: p.selectionText, word: p.misspelledWord, fixes: p.dictionarySuggestions, can: p.editFlags }));
  wc.on('render-process-gone', (_, d) => { if (d.reason !== 'clean-exit' && !w.isDestroyed()) setTimeout(() => w.reload(), 500); });
  w.loadURL(HOME);
}
function showWindow() { if (!win) return createWindow(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function openLink(url) { if (/^(https?|mailto):/i.test(url)) shell.openExternal(url).catch(() => {}); }
const alive = new Set();
function notify({ body, id }) {
  if (!Notification.isSupported()) return false;
  const n = new Notification({ title: 'Codaro', body: String(body).slice(0, 300), icon: ICON }); alive.add(n);
  n.on('click', () => { showWindow(); if (id) tell('open-note', id); alive.delete(n); }); n.on('close', () => alive.delete(n)); n.show(); return true;
}
function setTray() {
  if (!prefs.background) { tray?.destroy(); tray = null; return; } if (tray || process.platform === 'darwin') return;
  try { // desktops without a tray simply don't show it
    tray = new Tray(nativeImage.createFromPath(ICON).resize({ width: 22, height: 22 })); tray.setToolTip('Codaro'); tray.on('click', showWindow);
    tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Open Codaro', click: showWindow }, { label: 'New note', click: () => { showWindow(); tell('new-note'); } }, { type: 'separator' }, { label: 'Quit', click: () => app.quit() }]));
  } catch { tray = null; }
}

/* ---- what the page may ask for ---- */
const api = {
  load: () => { if (openError) throw new Error(openError); return store.all(); },
  setNote: (id, d, how) => store.setNote(id, d, how), outside: (id, mine) => store.outside(id, mine), settle: (id, side) => store.settle(id, side), gitInfo: () => store.gitInfo(), gitInit: () => store.gitInit(), delNote: id => store.delNote(id), setNode: (id, d) => store.setNode(id, d), delNode: id => store.delNode(id),
  versions: n => store.versions(n), setVersion: (id, d) => store.setVersion(id, d), delVersion: id => store.delVersion(id),
  putImage: (b, t) => { if (b.byteLength > 32 * 1048576) throw Object.assign(new Error('too_large'), { code: 'too_large' }); return store.putImage(b, t); }, images: () => store.listImages(), delImage: id => store.delImage(id),
  async saveFile(name, bytes) { const r = await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('downloads'), path.basename(String(name))) }); if (r.canceled || !r.filePath) return false; await fs.promises.writeFile(r.filePath, Buffer.from(bytes)); return true; },
  /* code that notes point at: only repositories the person added, and only for reading */
  repos: () => code.list(), dropRepo: name => code.remove(String(name)), findCode: (name, q) => code.find(name, q), viewCode: (name, file) => code.view(name, file), linkCode: (name, file, a, b) => code.link(name, file, a, b),
  async addRepo(name) {
    const r = await dialog.showOpenDialog(win, { title: name ? `Where is “${String(name).slice(0, 80)}” on this computer?` : 'Choose a Git repository', properties: ['openDirectory'] }); if (r.canceled || !r.filePaths[0]) return ''; return code.add(r.filePaths[0], name ? String(name) : '');
  },
  checkCode: async list => { const out = []; for (const x of list.slice(0, 5000)) out.push(await code.check(x).catch(e => ({ state: 'error', why: e.message }))); return out.map(({ now, ...x }) => x); }, codeChanges: x => code.changes(x),
  async showCode(name, file) { const x = await code.at(name, file); shell.showItemInFolder(x.file); },
  notify, minimize: () => win.minimize(), maximize: () => win.isMaximized() ? win.unmaximize() : win.maximize(), close: () => win.close(),
  edit(what, v) { const wc = win.webContents; if (['cut', 'copy', 'paste', 'selectAll'].includes(what)) wc[what](); else if (what === 'fix') wc.replaceMisspelling(String(v)); else if (what === 'learn') wc.session.addWordToSpellCheckerDictionary(String(v)); },
  showNote: id => { const f = store.fileOf(id); if (f) shell.showItemInFolder(f); return !!f; }, openFolder: () => shell.openPath(store.root),
  async pickFolder() {
    const r = await dialog.showOpenDialog(win, { title: 'Choose a folder for your notes', defaultPath: prefs.folder, properties: ['openDirectory', 'createDirectory'] }); if (r.canceled || !r.filePaths[0]) return false;
    await flushPage(); await openStore(r.filePaths[0]); prefs.folder = r.filePaths[0]; savePrefs(); win.webContents.reload(); return true;
  },
  async setPref(k, v) {
    if (k === 'controls' && ['auto', 'lights', 'none', 'system'].includes(v)) {
      const was = desk.controls(prefs.controls); prefs.controls = v; savePrefs(); const now = desk.controls(v);
      if ((was === 'system') !== (now === 'system')) { await flushPage(); const old = win; createWindow(); old.sure = true; old.close(); } else tell('controls', now);
    } else if (k === 'background') { prefs.background = !!v; savePrefs(); setTray(); } else if (k === 'spell') { prefs.spell = !!v; savePrefs(); session.defaultSession.setSpellCheckerEnabled(prefs.spell); } else if (k === 'login') { desk.autostart(app, !!v); prefs.login = !!v; savePrefs(); }
  },
};
const fromPage = e => e.senderFrame && e.senderFrame.url.startsWith('codaro://app/') && win && e.sender === win.webContents;
ipcMain.handle('codaro', async (e, name, a) => { // errors keep their code, which Electron would drop
  if (!fromPage(e) || !Object.hasOwn(api, name)) throw new Error('Not allowed');
  try { return { ok: await api[name](...a) }; } catch (x) { return { error: x.message, code: x.code || '' }; }
});
ipcMain.on('codaro-info', e => { e.returnValue = { platform: process.platform, version: app.getVersion(), folder: prefs.folder, controls: desk.controls(prefs.controls), choice: prefs.controls, background: prefs.background, login: prefs.login }; });

/* ---- start ---- */
app.on('second-instance', () => { if (app.isReady()) showWindow(); });
app.on('activate', showWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin' && !BrowserWindow.getAllWindows().length) app.quit(); });
let done = false;
app.on('before-quit', () => { quitting = true; });
app.on('will-quit', e => { savePrefs(); if (done || !store) return; e.preventDefault(); store.close().finally(() => { done = true; app.quit(); }); });
app.whenReady().then(async () => {
  loadPrefs();
  if (process.platform === 'darwin') Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'fileMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' }])); else Menu.setApplicationMenu(null);
  const ses = session.defaultSession; ses.setSpellCheckerEnabled(prefs.spell); // on Linux, Chromium fetches a spelling dictionary the first time this is on
  ses.setPermissionRequestHandler((_, what, ok) => ok(what === 'clipboard-sanitized-write')); ses.setPermissionCheckHandler((_, what) => what === 'clipboard-sanitized-write');
  protocol.handle('codaro', async req => {
    const u = new URL(req.url), no = new Response('Not found', { status: 404 }); if (u.host !== 'app') return no; let file, type;
    const p = decodeURIComponent(u.pathname);
    if (p.startsWith('/_blob/')) { const i = store?.image(p.slice(7)); if (!i) return no; ({ file, type } = i); }
    else { file = path.join(UI, path.normalize(p)); if (!file.startsWith(UI + path.sep)) return no; type = TYPES[path.extname(file).slice(1)] || 'application/octet-stream'; }
    try { return new Response(await fs.promises.readFile(file), { headers: { 'Content-Type': type, 'Content-Security-Policy': CSP, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' } }); } catch { return no; }
  });
  if (fresh && !process.argv.includes('--hidden')) { // the first start
    const r = await dialog.showMessageBox({ type: 'question', title: 'Codaro', message: 'Where should your notes live?', detail: `Each note is a plain Markdown file in this folder. You can open it in any editor and keep it in Git.\n\n${prefs.folder}`, buttons: ['Use this folder', 'Choose another…'], defaultId: 0, cancelId: 0, noLink: true });
    if (r.response === 1) { const f = await dialog.showOpenDialog({ title: 'Choose a folder for your notes', properties: ['openDirectory', 'createDirectory'] }); if (!f.canceled && f.filePaths[0]) prefs.folder = f.filePaths[0]; }
  }
  try { await openStore(prefs.folder); if (fresh) savePrefs(); } catch (e) { openError = e.message; }
  if (openError) {
    const r = await dialog.showMessageBox({ type: 'warning', message: 'Codaro can’t open your notes folder', detail: `${prefs.folder}\n\n${openError}`, buttons: ['Choose another folder', 'Quit'], cancelId: 1 });
    const f = r.response === 0 && await dialog.showOpenDialog({ properties: ['openDirectory', 'createDirectory'] });
    if (!f || f.canceled) { app.exit(1); return; } try { await openStore(f.filePaths[0]); prefs.folder = f.filePaths[0]; savePrefs(); } catch { app.exit(1); return; }
  }
  setTray(); createWindow(!process.argv.includes('--hidden'));
});
