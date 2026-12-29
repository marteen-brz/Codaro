/* The only door between the page and the computer. The page can't reach files or programs in any other way. */
'use strict';
const { contextBridge, ipcRenderer: r } = require('electron');
const call = (name, ...a) => r.invoke('codaro', name, a);
const on = (name, f) => { r.on(name, (_, v) => f(v)); };
contextBridge.exposeInMainWorld('codaroHost', {
  info: r.sendSync('codaro-info'),
  call, on,
  flushed: () => r.send('codaro-flushed'),
});
