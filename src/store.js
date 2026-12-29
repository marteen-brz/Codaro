/* Notes on disk. A note is a Markdown file with a small header; everything else Codaro needs is in ".codaro".

   Codaro/
     My note.md
     Templates/…md
     images/<id>.png
     .codaro/tags.json                      tags' icons and colors, and saved searches
     .codaro/.gitignore                     keeps the rest of .codaro out of Git
     .codaro/trash/…md, .codaro/versions/<note>/<version>.json, .codaro/local.json

   Made to sit in a Git repository: saving a note changes only the lines that were edited, there is no "last edited"
   line to conflict on (the file's own date says that), and a file Git left half merged is never written over.       */
'use strict';
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const { git, topOf, diffLines } = require('./code');

const HIDDEN = '.codaro';
const ID = /^[\w-]{1,80}$/;
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml' };
const KNOWN = new Set(['id', 'title', 'tags', 'due', 'time', 'kind', 'done', 'repeat', 'rday', 'remind', 'pinned', 'template', 'lib', 'daily', 'trashedAt', 'folder', 'created', 'updated']);
const IGNORE = '# Written by Codaro. Only what is worth sharing goes into Git: tags.json has your tag icons, colors and saved searches.\n*\n!.gitignore\n!tags.json\n';
const revOf = text => crypto.createHash('sha1').update(text).digest('hex').slice(0, 16);
const CLASH = /^<{7}(?: .*)?\n[\s\S]*?^={7}\n[\s\S]*?^>{7}(?: .*)?$/m;
/* what Git left between its markers: one side, or both */
const settle = (text, side) => text.replace(/^<{7}(?: .*)?\n([\s\S]*?)(?:^\|{7}(?: .*)?\n[\s\S]*?)?^={7}\n([\s\S]*?)^>{7}(?: .*)?(?:\n|$)/gm, (_, a, b) => side === 'ours' ? a : side === 'theirs' ? b : a + b);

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
  h.push(`created: ${time(d.created)}`, `id: ${id}`);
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
  if (f.updated && !(f.id && /^\s*\d{4}-\d\d-\d\dT[\d:.]+Z\s*$/.test(f.updated.v))) extra.push(f.updated); // someone else's line, so it stays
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

async function writeSafe(file, data, at) {
  // the new text is complete on disk before it takes the old file's place, so a crash can't leave half a note
  await fsp.mkdir(path.dirname(file), { recursive: true });
  const tmp = path.join(path.dirname(file), `.${crypto.randomBytes(6).toString('hex')}.codaro-tmp`);
  try {
    const h = await fsp.open(tmp, 'w');
    try { await h.writeFile(data); await h.sync(); } finally { await h.close(); }
    if (at > 0) await fsp.utimes(tmp, new Date(), new Date(at));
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
    this.tree = {}; this.local = {}; this.treeStat = ''; this.top = ''; this.queue = Promise.resolve(); this.renames = new Map(); this.watchers = new Map(); this.dirs = new Set(); this.timer = 0;
  }
  p(...a) { return path.join(this.root, ...a); }
  run(f) { const r = this.queue.then(f); this.queue = r.catch(() => {}); return r; } // one change at a time
  rel(file) { return path.relative(this.root, file).split(path.sep).join('/'); }

  async open() {
    await fsp.mkdir(this.p(HIDDEN), { recursive: true });
    await fsp.access(this.root, fs.constants.W_OK);
    if (!await exists(this.p(HIDDEN, '.gitignore'))) await writeSafe(this.p(HIDDEN, '.gitignore'), IGNORE);
    try { const j = JSON.parse(await fsp.readFile(this.p(HIDDEN, 'local.json'), 'utf8')); if (j && typeof j === 'object') this.local = j; } catch {}
    await this.run(() => this.scan());
    this.watch();
    return this.all();
  }
  all() { return { notes: [...this.files].map(([id, x]) => ({ ...x.d, id, rev: x.rev, clash: x.clash })), tree: Object.entries({ ...this.tree, ...(this.local.meta || this.tree.meta ? { meta: this.local.meta || this.tree.meta } : {}) }).map(([id, d]) => ({ ...d, id })) }; }

  /* ---- reading ---- */
  async walk(dir, out, depth = 0) {
    let l; try { l = await fsp.readdir(dir, { withFileTypes: true }); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
    this.dirs.add(dir); for (const e of l) {
      if (e.name.startsWith('.')) continue;
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { if (depth < 12 && e.name !== 'node_modules') await this.walk(f, out, depth + 1); }
      else if (e.isFile() && /\.(md|markdown)$/i.test(e.name)) out.push(f);
    }
  }
  async scan() {
    // the folder itself gone (an unplugged drive, say): keep what is in memory instead of dropping every note
    await fsp.access(this.root);
    const files = [], trash = this.p(HIDDEN, 'trash'); this.dirs = new Set([this.p(HIDDEN)]);
    await this.walk(this.root, files); const live = files.length; await this.walk(trash, files);
    this.follow?.(this.dirs);
    const byFile = new Map([...this.files].map(([id, x]) => [x.file, id]));
    const next = new Map(), later = [];
    let changed = false; this.top = await topOf(this.root); let unmerged = null;
    this.images.clear();
    for (const n of await fsp.readdir(this.p('images')).catch(() => [])) { const m = n.match(/^([\w-]{4,80})\.(png|jpe?g|gif|webp|svg)$/i); if (m) this.images.set(m[1], m[2]); }
    for (let i = 0; i < files.length; i++) {
      const file = files[i], was = byFile.get(file), old = was && this.files.get(was);
      let st; try { st = await fsp.stat(file); } catch { continue; }
      if (old && !old.clash && old.mt === st.mtimeMs && old.size === st.size) { next.set(was, old); continue; }
      if (st.size > 20e6) continue;
      let text; try { text = await fsp.readFile(file, 'utf8'); } catch { continue; }
      const rev = revOf(text); let clash = null, src = text;
      if (CLASH.test(text.replace(/\r\n/g, '\n'))) { // Git's markers, unless Git says this file is settled: then they are just text in a note
        unmerged ??= await this.unmerged(); const t = text.replace(/\r\n?/g, '\n'), h = t.match(/^---\n([\s\S]*?)\n---[ \t]*\n/), top = !!h && /^(<{7}|={7}|>{7})/m.test(h[1]);
        if (top || unmerged.has(file)) { clash = { ours: t.match(/^<{7} ?(.*)$/m)?.[1] || '', theirs: t.match(/^>{7} ?(.*)$/m)?.[1] || '' }; if (top) src = settle(h[0], 'ours') + t.slice(h[0].length); }
      }
      if (old?.clash && clash && old.rev === rev) { next.set(was, old); continue; }
      let r; try { r = fromFile(src, path.basename(file).replace(/\.\w+$/, ''), st); } catch { continue; }
      r.d.body = r.d.body.replace(/\]\((?:\.\.?\/)*images\/([\w-]+)\.\w+\)/g, (m, id) => this.images.has(id) ? `](asset:${id})` : m);
      if (i >= live) { r.d.trashed = true; r.d.trashedAt ||= Math.round(st.mtimeMs); } else r.d.trashedAt = 0;
      if (old) r.d.updated = old.rev === rev ? old.d.updated : Math.max(r.d.updated, Math.round(st.mtimeMs)); // edited in another program while Codaro is open
      changed = true;
      later.push({ file, was, r, rec: { file, mt: st.mtimeMs, size: st.size, rev, clash, extra: r.extra, d: r.d } });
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
  async unmerged() { // files Git stopped at in a merge, rebase or stash
    const out = this.top && await git(this.top, ['ls-files', '-u', '-z', '--', this.root]); return new Set((out || '').split('\0').filter(Boolean).map(l => path.join(this.top, l.slice(l.indexOf('\t') + 1))));
  }
  watch() {
    const go = () => { clearTimeout(this.timer); this.timer = setTimeout(() => this.run(async () => { const c = await this.scan(); if (c.changed || c.treeChanged) this.onChange(this.all()); }).catch(() => {}), 300); };
    this.check = go; const seen = name => { if (!name || !/codaro-tmp$|versions[\\/]|local\.json$|(^|[\\/])\.git([\\/]|$)/.test(name)) go(); };
    if (process.platform !== 'linux') { try { const w = fs.watch(this.root, { recursive: true }, (_, name) => seen(name)); w.on('error', () => {}); this.watchers.set('', w); } catch {} return; }
    this.follow = dirs => { // on Linux each folder is watched on its own: a recursive watch there follows files, and loses one as soon as it is saved
      for (const [d, w] of this.watchers) if (!dirs.has(d)) { w.close(); this.watchers.delete(d); }
      for (const d of dirs) if (!this.watchers.has(d)) try { const w = fs.watch(d, (_, name) => seen(name)); w.on('error', () => { w.close(); this.watchers.delete(d); }); this.watchers.set(d, w); } catch {}
    }; this.follow(this.dirs);
  }
  async close() { clearTimeout(this.timer); this.follow = null; for (const w of this.watchers.values()) w.close(); this.watchers.clear(); for (const id of [...this.renames.keys()]) this.rename(id); await this.queue; }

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
  /* `rev` is the file the page last saw. If the file is something else by now, nothing is written: the page asks which text to keep,
     and says so with `how`: 'mine' puts this text in, 'both' keeps the other one beside it. */
  setNote(id, d, how = '') {
    checkId(id); const rev = typeof d.rev === 'string' ? d.rev : null;
    d = { ...d, title: String(d.title ?? ''), body: String(d.body ?? ''), tags: Array.isArray(d.tags) ? d.tags.map(String) : [] }; delete d.id; delete d.rev; delete d.clash;
    return this.run(async () => {
      const old = this.files.get(id), dir = this.dirFor(d, old);
      let file = old && path.dirname(old.file) === dir ? old.file : null;
      if (!file) file = await this.freeName(dir, safeName(titleFor(d)));
      let extra = old?.extra || '';
      if (old?.clash) throw Object.assign(new Error('Git left a merge conflict in this note'), { code: 'clash' });
      if (old) {
        const text = await fsp.readFile(old.file, 'utf8').catch(() => null);
        if (text != null && how !== 'mine' && revOf(text) !== (rev ?? old.rev)) {
          const y = this.readBack(old, text);
          if (y.d.title !== d.title || y.d.body !== d.body || y.d.tags.join('\0') !== d.tags.join('\0')) {
            if (how !== 'both') throw Object.assign(new Error('Changed outside Codaro'), { code: 'conflict' });
            await writeSafe(await this.freeName(path.dirname(old.file), path.basename(old.file, '.md') + ' (changed outside Codaro)'), text.replace(/^id: .*\n/m, ''));
          }
        }
        if (text != null && !CLASH.test(text)) extra = this.readBack(old, text).extra;
      }
      const up = '../'.repeat(this.rel(dir).split('/').filter(Boolean).length);
      const body = d.body.replace(/\]\(asset:([\w-]+)\)/g, (m, a) => this.images.has(a) ? `](${up}images/${a}.${this.images.get(a)})` : m);
      const text = toFile(id, d, body, extra), st = await writeSafe(file, text, d.updated);
      if (old && old.file !== file) await fsp.rm(old.file, { force: true });
      const now = revOf(text); this.files.set(id, { file, mt: st.mtimeMs, size: st.size, rev: now, clash: null, extra, d });
      clearTimeout(this.renames.get(id)); this.renames.delete(id);
      if (path.basename(file).replace(/( \d+)?\.md$/i, '') !== safeName(titleFor(d))) this.renames.set(id, setTimeout(() => this.rename(id), 1500)); // after a pause in typing
      return now;
    });
  }
  readBack(x, text) { const r = fromFile(text, path.basename(x.file).replace(/\.\w+$/, ''), { mtimeMs: 0, birthtimeMs: 0 }); r.d.body = r.d.body.replace(/\]\((?:\.\.?\/)*images\/([\w-]+)\.\w+\)/g, (m, id) => this.images.has(id) ? `](asset:${id})` : m); return r; }
  /* the other text, for the window that asks */
  outside(id, mine) {
    checkId(id); return this.run(async () => { const x = this.files.get(id); if (!x) return null; const text = await fsp.readFile(x.file, 'utf8').catch(() => null); if (text == null) return null;
      const { d } = this.readBack(x, text); d.updated = Math.round((await fsp.stat(x.file)).mtimeMs); d.trashed = x.d.trashed; d.trashedAt = x.d.trashedAt; return { note: { ...d, id, rev: revOf(text) }, diff: diffLines(d.body.split('\n'), String(mine ?? '').split('\n')) }; });
  }
  /* a file with Git's conflict markers: keep one side, or the lines of both */
  settle(id, side) {
    checkId(id); if (!['ours', 'theirs', 'both'].includes(side)) throw new Error('Bad choice');
    return this.run(async () => { const x = this.files.get(id); if (!x?.clash) return; const t = (await fsp.readFile(x.file, 'utf8')).replace(/\r\n?/g, '\n'), h = t.match(/^---\n[\s\S]*?\n---[ \t]*\n/)?.[0] || ''; await writeSafe(x.file, settle(h, side === 'both' ? 'ours' : side) + settle(t.slice(h.length), side)); await this.scan(); }).then(() => this.onChange(this.all()));
  }
  /* ---- Git ---- */
  async gitInfo() {
    this.top = await topOf(this.root); if (!this.top) return { on: false, can: await git(this.root, ['--version']) != null };
    const out = await git(this.root, ['status', '--porcelain=v1', '-z', '-b', '--untracked-files=all', '--', '.']); if (out == null) return { on: true, branch: '', changed: -1 };
    const l = out.split('\0').filter(Boolean), m = l[0]?.match(/^## (?:No commits yet on )?(.+?)(?:\.\.\.|$)/); let n = 0; for (let i = 1; i < l.length; i++) { n++; if (/^[RC]/.test(l[i])) i++; }
    return { on: true, branch: m ? m[1] : '', changed: n, clash: [...this.files.values()].filter(x => x.clash).length };
  }
  async gitInit() { if (await topOf(this.root)) return; if (await git(this.root, ['init', '-q']) == null) throw new Error('Git could not be started'); this.top = this.root; }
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
  treeText() { return JSON.stringify(Object.fromEntries(Object.entries(this.tree).sort(([a], [b]) => a < b ? -1 : 1)), null, 2) + '\n'; }
  saveTree() { return this.run(async () => { const st = await writeSafe(this.p(HIDDEN, 'tags.json'), this.treeText()); this.treeStat = st.mtimeMs + ':' + st.size; }); }
  setNode(id, d) {
    if (id === 'meta') return this.run(async () => { this.local = { ...this.local, meta: d }; await writeSafe(this.p(HIDDEN, 'local.json'), JSON.stringify(this.local) + '\n'); if (this.tree.meta) { const { meta: _, ...t } = this.tree; this.tree = t; const st = await writeSafe(this.p(HIDDEN, 'tags.json'), this.treeText()); this.treeStat = st.mtimeMs + ':' + st.size; } }); // about this computer, not the notes
    this.tree = { ...this.tree, [checkId(id)]: d }; return this.saveTree();
  }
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
module.exports = { Store, safeName, fromFile, toFile, settle };
