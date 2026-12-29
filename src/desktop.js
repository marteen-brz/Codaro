/* What differs between desktops: which window buttons to show, and starting at sign-in. */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');

const TILING = ['sway', 'i3', 'hyprland', 'niri', 'river', 'bspwm', 'dwm', 'dwl', 'awesome', 'qtile', 'xmonad', 'herbstluftwm', 'leftwm', 'spectrwm', 'ratpoison', 'stumpwm', 'wmii', 'mangowc'];
function isTiling(env = process.env) {
  if (env.SWAYSOCK || env.HYPRLAND_INSTANCE_SIGNATURE || env.I3SOCK || env.NIRI_SOCKET) return true;
  const names = [env.XDG_CURRENT_DESKTOP, env.XDG_SESSION_DESKTOP, env.DESKTOP_SESSION].filter(Boolean).join(':').toLowerCase().split(/[:;/\s-]+/);
  return names.some(n => TILING.includes(n));
}
/* 'mac' = macOS draws its own lights, 'lights' = Codaro draws them, 'none' = no buttons, 'system' = the desktop's own bar */
function controls(choice, platform = process.platform, env = process.env) {
  if (platform === 'darwin') return 'mac';
  if (['lights', 'none', 'system'].includes(choice)) return choice;
  return platform === 'linux' && isTiling(env) ? 'none' : 'lights';
}
const quote = s => '"' + s.replace(/(["`$\\])/g, '\\$1').replace(/%/g, '%%') + '"';
function autostart(app, on) {
  if (process.platform !== 'linux') { app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'] }); return; }
  const dir = path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config'), 'autostart'), f = path.join(dir, 'codaro.desktop');
  if (!on) { fs.rmSync(f, { force: true }); return; }
  const cmd = process.env.APPIMAGE ? quote(process.env.APPIMAGE) : app.isPackaged ? quote(process.execPath) : `${quote(process.execPath)} ${quote(app.getAppPath())}`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(f, `[Desktop Entry]\nType=Application\nName=Codaro\nComment=Reminders from your notes\nExec=${cmd} --hidden\nIcon=codaro\nTerminal=false\nX-GNOME-Autostart-enabled=true\n`);
}
module.exports = { controls, isTiling, autostart };
