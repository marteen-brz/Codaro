/* Notes on disk. A note is a Markdown file with a small header; everything else Codaro needs is in ".codaro".

   Codaro/
     My note.md
     Templates/…md
     images/<id>.png
     .codaro/tags.json, .codaro/trash/…md, .codaro/versions/<note>/<version>.json                     */
'use strict';
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');

const HIDDEN = '.codaro';
const ID = /^[\w-]{1,80}$/;
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml' };
const KNOWN = new Set(['id', 'title', 'tags', 'due', 'time', 'kind', 'done', 'repeat', 'rday', 'remind', 'pinned', 'template', 'lib', 'daily', 'trashedAt', 'folder', 'created', 'updated']);

const checkId = id => { if (!ID.test(id)) throw new Error('Bad id'); return id; };
const newId = () => Date.now().toString(36) + crypto.randomBytes(5).toString('hex');

/* ---- names that work on Linux, macOS and Windows ---- */
function safeName(title) {
  let s = String(title).normalize('NFC').replace(/[\\/:*?"<>|#^[\]\x00-\x1f\x7f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^\.+/, '');
  while (Buffer.byteLength(s) > 120) s = [...s].slice(0, -1).join('');
  s = s.replace(/[. ]+$/, '');
  if (/^(con|prn|aux|nul|com\d|lpt\d)(\..*)?$/i.test(s)) s = '_' + s;
  return s || 'Untitled';
}
function titleFor(d) {
  if (d.title && d.title.trim()) return d.title.trim();
  const line = String(d.body || '').split('\n').find(l => l.trim() && !/^(```|!\[|\||<!--|\$\$)/.test(l.trim())) || '';
  return line.replace(/^[#>\-*\s]+(\[[ x]\]\s*)?/i, '').replace(/[*`~[\]]/g, '').trim().slice(0, 80);
}

/* ---- the header ---- */
const str = v => JSON.stringify(String(v));
const time = v => new Date(+v || 0).toISOString();
function toFile(id, d, body, extra) {
  const h = [`title: ${str(d.title || '')}`];
  if (d.tags?.length) h.push(`tags: [${d.tags.map(str).join(', ')}]`);
  if (d.due) {
    h.push(`due: ${d.due}`);
    if (d.time) h.push(`time: ${str(d.time)}`);
    h.push(`kind: ${d.kind}`, `remind: ${d.remind}`);
    if (d.done) h.push('done: true');
    if (d.repeat) h.push(`repeat: ${str(d.repeat)}`);
    if (d.rday) h.push(`rday: ${d.rday}`);
  }
  if (d.pinned) h.push('pinned: true');
  if (d.tpl) h.push('template: true');
  if (d.lib) h.push(`lib: ${str(d.lib)}`);
  if (d.daily) h.push(`daily: ${str(d.daily)}`);
  if (d.folder) h.push(`folder: ${str(d.folder)}`);
  if (d.trashed) h.push(`trashedAt: ${time(d.trashedAt)}`);
  h.push(`created: ${time(d.created)}`, `updated: ${time(d.updated)}`, `id: ${id}`);
  if (extra) h.push(extra);
  return `---\n${h.join('\n')}\n---\n\n${body}\n`;
}
function scalar(v) {
  v = v.trim();
  if (/^".*"$/.test(v)) { try { return JSON.parse(v); } catch { return v.slice(1, -1); } }
  if (/^'.*'$/.test(v)) return v.slice(1, -1).replace(/''/g, "'");
  return v.replace(/\s+#.*$/, '');
}
function list(v, more) {
  v = v.trim();
  if (v.startsWith('[')) { const out = []; for (const m of v.replace(/^\[|\]$/g, '').matchAll(/"(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[^,]+/g)) { const x = scalar(m[0]); if (x.trim()) out.push(x.trim()); } return out; }
  if (v) return v.split(',').map(scalar).filter(Boolean);
  return more.map(l => l.match(/^\s*-\s+(.*)$/)?.[1]).filter(Boolean).map(scalar);
}
function fromFile(text, stem, st) {
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n?---[ \t]*(?:\n|$)/);
  const f = {}, extra = [];
  let body = text, header = false;
  if (m && (m[1] === '' || /^[\w-]+\s*:/m.test(m[1]))) {
    header = true;
    body = text.slice(m[0].length).replace(/^\n/, '');
    let cur = null;
    for (const l of m[1].split('\n')) {
      const k = l.match(/^([\w-]+)\s*:(.*)$/);
      if (k) { cur = { k: k[1], v: k[2], more: [], raw: [l] }; if (KNOWN.has(cur.k) && !(cur.k in f)) f[cur.k] = cur; else extra.push(cur); }
      else if (cur) { cur.more.push(l); cur.raw.push(l); }
      else extra.push({ raw: [l] });
    }
  }
  body = body.replace(/\n$/, '');
  const get = k => f[k] ? scalar(f[k].v) : '';
  const when = k => { const v = get(k), t = v ? Date.parse(v) : NaN; return Number.isFinite(t) ? t : 0; };
  const id = get('id');
  const d = {
    title: f.title ? get('title') : stem, body, tags: f.tags ? list(f.tags.v, f.tags.more) : [],
    due: get('due'), time: get('time'), kind: get('kind') || 'deadline', done: get('done') === 'true', repeat: get('repeat'), rday: +get('rday') || 0,
    remind: f.remind ? +get('remind') : 0, pinned: get('pinned') === 'true', tpl: get('template') === 'true', lib: get('lib'), daily: get('daily'), folder: get('folder'),
    trashed: false, trashedAt: when('trashedAt'), created: when('created') || Math.round(st.birthtimeMs || st.mtimeMs), updated: when('updated') || Math.round(st.mtimeMs),
  };
  return { id: ID.test(id) ? id : '', d, extra: extra.map(x => x.raw.join('\n')).join('\n'), header };
}

async function writeSafe(file, data) {
  // the new text is complete on disk before it takes the old file's place, so a crash can't leave half a note
  await fsp.mkdir(path.dirname(file), { recursive: true });
  const tmp = path.join(path.dirname(file), `.${crypto.randomBytes(6).toString('hex')}.codaro-tmp`);
  try {
    const h = await fsp.open(tmp, 'w');
    try { await h.writeFile(data); await h.sync(); } finally { await h.close(); }
    await fsp.rename(tmp, file);
  } catch (e) { await fsp.rm(tmp, { force: true }).catch(() => {}); throw e; }
  return fsp.stat(file);
}
const exists = f => fsp.access(f).then(() => true, () => false);

class Store {
  constructor(root, onChange = () => {}) {
    this.root = path.resolve(root); this.onChange = onChange;
    this.files = new Map();   // note id -> {file, mt, size, extra, d}
    this.images = new Map();  // image id -> extension
    this.tree = {}; this.treeStat = ''; this.queue = Promise.resolve(); this.renames = new Map(); this.watchers = []; this.timer = 0;
  }
  p(...a) { return path.join(this.root, ...a); }
  run(f) { const r = this.queue.then(f); this.queue = r.catch(() => {}); return r; } // one change at a time
  rel(file) { return path.relative(this.root, file).split(path.sep).join('/'); }

  async open() {
    await fsp.mkdir(this.p(HIDDEN), { recursive: true });
    await fsp.access(this.root, fs.constants.W_OK);
    await this.run(() => this.scan());
    this.watch();
    return this.all();
  }
  all() { return { notes: [...this.files].map(([id, x]) => ({ ...x.d, id })), tree: Object.entries(this.tree).map(([id, d]) => ({ ...d, id })) }; }

  /* ---- reading ---- */
  async walk(dir, out, depth = 0) {
    let l; try { l = await fsp.readdir(dir, { withFileTypes: true }); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
    for (const e of l) {
      if (e.name.startsWith('.')) continue;
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { if (depth < 12 && e.name !== 'node_modules') await this.walk(f, out, depth + 1); }
      else if (e.isFile() && /\.(md|markdown)$/i.test(e.name)) out.push(f);
    }
  }
  async scan() {
    // the folder itself gone (an unplugged drive, say): keep what is in memory instead of dropping every note
    await fsp.access(this.root);
    const files = [], trash = this.p(HIDDEN, 'trash');
    await this.walk(this.root, files); const live = files.length; await this.walk(trash, files);
    const byFile = new Map([...this.files].map(([id, x]) => [x.file, id]));
    const next = new Map(), later = [];
    let changed = false;
    this.images.clear();
    for (const n of await fsp.readdir(this.p('images')).catch(() => [])) { const m = n.match(/^([\w-]{4,80})\.(png|jpe?g|gif|webp|svg)$/i); if (m) this.images.set(m[1], m[2]); }
    for (let i = 0; i < files.length; i++) {
      const file = files[i], was = byFile.get(file), old = was && this.files.get(was);
      let st; try { st = await fsp.stat(file); } catch { continue; }
      if (old && old.mt === st.mtimeMs && old.size === st.size) { next.set(was, old); continue; }
      if (st.size > 20e6) continue;
      let r; try { r = fromFile(await fsp.readFile(file, 'utf8'), path.basename(file).replace(/\.\w+$/, ''), st); } catch { continue; }
      r.d.body = r.d.body.replace(/\]\((?:\.\.?\/)*images\/([\w-]+)\.\w+\)/g, (m, id) => this.images.has(id) ? `](asset:${id})` : m);
      if (i >= live) { r.d.trashed = true; r.d.trashedAt ||= Math.round(st.mtimeMs); } else r.d.trashedAt = 0;
      if (old) r.d.updated = Math.max(r.d.updated, Math.round(st.mtimeMs)); // edited in another program while Codaro is open
      changed = true;
      later.push({ file, was, r, rec: { file, mt: st.mtimeMs, size: st.size, extra: r.extra, d: r.d } });
    }
    for (const x of later) { // a copied file has the same id as the first one, so it gets its own
      let id = x.r.id || x.was || '';
      if (!id || next.has(id)) id = 'f' + crypto.createHash('sha1').update(this.rel(x.file)).digest('hex').slice(0, 16);
      next.set(id, x.rec);
    }
    if (!changed) for (const id of this.files.keys()) if (!next.has(id)) changed = true;
    this.files = next;
    const t = await fsp.stat(this.p(HIDDEN, 'tags.json')).catch(() => null), sig = t ? t.mtimeMs + ':' + t.size : '';
    let treeChanged = false;
    if (sig !== this.treeStat) {
      try { const j = JSON.parse(await fsp.readFile(this.p(HIDDEN, 'tags.json'), 'utf8')); this.tree = j && typeof j === 'object' && !Array.isArray(j) ? j : {}; treeChanged = true; } catch (e) {
        if (t) { await fsp.copyFile(this.p(HIDDEN, 'tags.json'), this.p(HIDDEN, 'tags.damaged.json')).catch(() => {}); }
      }
      this.treeStat = sig;
    }
    return { changed, treeChanged };
  }
  watch() {
    const go = () => { clearTimeout(this.timer); this.timer = setTimeout(() => this.run(async () => { const c = await this.scan(); if (c.changed || c.treeChanged) this.onChange(this.all()); }).catch(() => {}), 300); };
    try { const w = fs.watch(this.root, { recursive: true }, (_, name) => { if (!name || !/codaro-tmp$|versions[\\/]/.test(name)) go(); }); w.on('error', () => {}); this.watchers.push(w); } catch {}
    this.check = go;
  }
  async close() { clearTimeout(this.timer); for (const w of this.watchers) w.close(); this.watchers = []; for (const id of [...this.renames.keys()]) this.rename(id); await this.queue; }

  /* ---- writing notes ---- */
  dirFor(d, old) {
    if (d.trashed) return this.p(HIDDEN, 'trash');
    if (old && !old.d.trashed && !!old.d.tpl === !!d.tpl) return path.dirname(old.file); // stay in the folder the person chose
    return d.tpl ? this.p('Templates') : this.root;
  }
  async freeName(dir, stem, own) {
    const taken = new Set((await fsp.readdir(dir).catch(() => [])).map(n => n.toLowerCase())); // same letters in another case are one file on macOS and Windows
    if (own && path.dirname(own) === dir) taken.delete(path.basename(own).toLowerCase());
    for (let i = 1; ; i++) { const n = (i === 1 ? stem : `${stem} ${i}`) + '.md'; if (!taken.has(n.toLowerCase())) return path.join(dir, n); }
  }
  setNote(id, d) {
    checkId(id);
    d = { ...d, title: String(d.title ?? ''), body: String(d.body ?? ''), tags: Array.isArray(d.tags) ? d.tags.map(String) : [] }; delete d.id;
    return this.run(async () => {
      const old = this.files.get(id), dir = this.dirFor(d, old);
      let file = old && path.dirname(old.file) === dir ? old.file : null;
      if (!file) file = await this.freeName(dir, safeName(titleFor(d)));
      if (old) { // changed by another program since it was read: that text is kept beside the note
        const st = await fsp.stat(old.file).catch(() => null);
        if (st && (st.mtimeMs !== old.mt || st.size !== old.size)) {
          const text = await fsp.readFile(old.file, 'utf8');
          await writeSafe(await this.freeName(path.dirname(old.file), path.basename(old.file, '.md') + ' (changed outside Codaro)'), text.replace(/^id: .*\n/m, ''));
        }
      }
      const up = '../'.repeat(this.rel(dir).split('/').filter(Boolean).length);
      const body = d.body.replace(/\]\(asset:([\w-]+)\)/g, (m, a) => this.images.has(a) ? `](${up}images/${a}.${this.images.get(a)})` : m);
      const st = await writeSafe(file, toFile(id, d, body, old?.extra));
      if (old && old.file !== file) await fsp.rm(old.file, { force: true });
      this.files.set(id, { file, mt: st.mtimeMs, size: st.size, extra: old?.extra || '', d });
      clearTimeout(this.renames.get(id)); this.renames.delete(id);
      if (path.basename(file).replace(/( \d+)?\.md$/i, '') !== safeName(titleFor(d))) this.renames.set(id, setTimeout(() => this.rename(id), 1500)); // after a pause in typing
    });
  }
  rename(id) {
    clearTimeout(this.renames.get(id)); this.renames.delete(id);
    return this.run(async () => {
      const x = this.files.get(id); if (!x) return;
      const to = await this.freeName(path.dirname(x.file), safeName(titleFor(x.d)), x.file); if (to === x.file) return;
      await fsp.rename(x.file, to); x.file = to; const st = await fsp.stat(to); x.mt = st.mtimeMs; x.size = st.size;
    }).catch(() => {});
  }
  delNote(id) {
    checkId(id); clearTimeout(this.renames.get(id)); this.renames.delete(id);
    return this.run(async () => { const x = this.files.get(id); if (!x) return; await fsp.rm(x.file, { force: true }); this.files.delete(id); });
  }
  fileOf(id) { return this.files.get(id)?.file || ''; }

  /* ---- tags and saved searches ---- */
  saveTree() { return this.run(async () => { const st = await writeSafe(this.p(HIDDEN, 'tags.json'), JSON.stringify(this.tree, null, 2) + '\n'); this.treeStat = st.mtimeMs + ':' + st.size; }); }
  setNode(id, d) { this.tree = { ...this.tree, [checkId(id)]: d }; return this.saveTree(); }
  delNode(id) { const { [checkId(id)]: _, ...t } = this.tree; this.tree = t; return this.saveTree(); }

  /* ---- earlier versions ---- */
  async versions(note) {
    const base = this.p(HIDDEN, 'versions'), out = [];
    for (const n of note ? [checkId(note)] : await fsp.readdir(base).catch(() => [])) for (const f of await fsp.readdir(path.join(base, n)).catch(() => [])) if (f.endsWith('.json'))
      try { out.push({ id: f.slice(0, -5), ...JSON.parse(await fsp.readFile(path.join(base, n, f), 'utf8')) }); } catch {}
    return out;
  }
  setVersion(id, d) { return this.run(() => writeSafe(this.p(HIDDEN, 'versions', checkId(d.note), checkId(id) + '.json'), JSON.stringify(d))); }
  delVersion(id) {
    checkId(id);
    return this.run(async () => { const base = this.p(HIDDEN, 'versions'); for (const n of await fsp.readdir(base).catch(() => [])) { const f = path.join(base, n, id + '.json'); if (await exists(f)) { await fsp.rm(f); await fsp.rmdir(path.join(base, n)).catch(() => {}); } } });
  }

  /* ---- images ---- */
  putImage(bytes, type) {
    const ext = EXT[type]; if (!ext) throw Object.assign(new Error('Use a PNG, JPEG, GIF, WebP or SVG image'), { code: 'unsupported_type' });
    return this.run(async () => { const id = newId(); await writeSafe(this.p('images', `${id}.${ext}`), Buffer.from(bytes)); this.images.set(id, ext); return id; });
  }
  listImages() { return [...this.images.keys()]; }
  delImage(id) { return this.run(async () => { const e = this.images.get(checkId(id)); if (!e) return; await fsp.rm(this.p('images', `${id}.${e}`), { force: true }); this.images.delete(id); }); }
  image(id) { const e = this.images.get(id); return e ? { file: this.p('images', `${id}.${e}`), type: MIME[e.toLowerCase()] } : null; }
}
module.exports = { Store, safeName, fromFile, toFile };
