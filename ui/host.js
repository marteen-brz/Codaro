/* Gives the page its storage: the same calls it used on the web, answered by files on this computer. */
(() => {
  const H = window.codaroHost, call = async (n, ...a) => { const r = await H.call(n, ...a); if ('error' in r) throw Object.assign(new Error(r.error), { code: r.code }); return r.ok; };
  let first = null; const load = () => first ??= call('load'), subs = { notes: [], tree: [] };
  const snap = l => ({ docs: l.map(({ id, ...d }) => ({ id, data: () => d })), metadata: { fromCache: false } });
  H.on('notes', all => { for (const k in subs) for (const f of subs[k]) f(snap(all[k])); });
  const live = (kind, set, del) => ({ doc: id => ({ set: (d, how) => call(set, id, d, how), delete: () => call(del, id) }), onSnapshot(f, bad) { load().then(a => { f(snap(a[kind])); subs[kind].push(f); }, e => { console.error(e); bad?.(e); }); } });
  const old = { doc: id => ({ set: d => call('setVersion', id, d), delete: () => call('delVersion', id) }), get: async () => snap(await call('versions', '')), where: (_, __, v) => ({ get: async () => snap(await call('versions', v)) }) };
  const parts = {
    db: { collection: p => p.endsWith('/tree') ? live('tree', 'setNode', 'delNode') : p.endsWith('/versions') ? old : live('notes', 'setNote', 'delNote') },
    user: { id: async () => 'me' },
    assets: { upload: async f => ({ id: await call('putImage', new Uint8Array(await f.arrayBuffer()), f.type) }), delete: id => call('delImage', id), list: async () => ({ assets: (await call('images')).map(id => ({ id })) }) },
    downloads: { save: async ({ filename, data }) => { const b = new Uint8Array(await new Blob([data]).arrayBuffer()); if (!await call('saveFile', filename, b)) throw Object.assign(new Error('declined'), { code: 'declined' }); } },
    desktop: { notification: { show: x => call('notify', x) }, permissions: { request: async () => ({ notifications: 'granted' }) } },
  };
  window.host = { ...H.info, use: async n => parts[n] || null, call, ask: H.call, on: H.on, flushed: H.flushed };
  const r = document.documentElement; r.dataset.ctl = H.info.controls; r.dataset.os = H.info.platform;
})();
