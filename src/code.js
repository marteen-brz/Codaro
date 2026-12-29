/* Code that notes point at. A linked code block remembers its repository, file, lines, commit and function:
     ```c start=57 repo=linux file=mm/slub.c lines=57-63 commit=a1b2c3d4e5f6 fn=kmem_cache_alloc
   and this module compares that text with the file as it is now. It only ever reads repositories.                */
'use strict';
const fs = require('fs'), fsp = fs.promises, path = require('path'), crypto = require('crypto'), { execFile } = require('child_process');

const MAXFILE = 6e6, MAXLINES = 1500;
const COMMIT = /^[0-9a-f]{7,64}$/;
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const linesOf = s => { const l = s.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n'); if (l.length > 1 && l[l.length - 1] === '') l.pop(); return l; };
const fail = (m, code = '') => { throw Object.assign(new Error(m), { code }); };

/* ---- git, only for reading ---- */
let gitOk = null;
function canGit() { // on a Mac without the developer tools, running git opens an install window, so ask another way first
  return gitOk ??= new Promise(done => {
    const go = () => execFile('git', ['--version'], { timeout: 8000 }, e => done(!e));
    if (process.platform === 'darwin') execFile('/usr/bin/xcode-select', ['-p'], { timeout: 8000 }, e => e ? done(false) : go()); else go();
  });
}
async function git(dir, args, { timeout = 20000, max = 64e6 } = {}) { // text, or null when git can't answer
  if (!await canGit()) return null;
  const env = { ...process.env, GIT_OPTIONAL_LOCKS: '0', GIT_TERMINAL_PROMPT: '0', LC_ALL: 'C', GIT_NO_LAZY_FETCH: '1' }; for (const k of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_EXTERNAL_DIFF']) delete env[k];
  return new Promise(done => execFile('git', ['-c', 'core.fsmonitor=false', '-c', 'core.quotePath=false', '-c', 'diff.external=', '-c', 'log.showSignature=false', ...args], { cwd: dir, env, timeout, maxBuffer: max, windowsHide: true }, (e, out) => done(e ? null : out)));
}
async function topOf(dir) { // the repository a folder is in
  for (let d = path.resolve(dir); ; d = path.dirname(d)) { if (await fsp.access(path.join(d, '.git')).then(() => true, () => false)) return d; if (d === path.dirname(d)) return ''; }
}

/* ---- differences between two lists of lines ---- */
function diffLines(a, b) {
  let s = 0, e = 0; while (s < a.length && s < b.length && a[s] === b[s]) s++; while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  const A = a.slice(s, a.length - e), B = b.slice(s, b.length - e), n = A.length, m = B.length, out = a.slice(0, s).map(t => ({ k: ' ', t }));
  if (n * m > 6e6) { for (const t of A) out.push({ k: '-', t }); for (const t of B) out.push({ k: '+', t }); } else {
    const w = m + 1, L = new Uint32Array((n + 1) * w);
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i * w + j] = A[i] === B[j] ? L[(i + 1) * w + j + 1] + 1 : Math.max(L[(i + 1) * w + j], L[i * w + j + 1]);
    let i = 0, j = 0; while (i < n || j < m) {
      if (i < n && j < m && A[i] === B[j]) { out.push({ k: ' ', t: A[i] }); i++; j++; } else if (i < n && (j >= m || L[(i + 1) * w + j] >= L[i * w + j + 1])) out.push({ k: '-', t: A[i++] }); else out.push({ k: '+', t: B[j++] });
    }
  }
  for (const t of a.slice(a.length - e)) out.push({ k: ' ', t }); return out;
}

/* ---- functions, found by how the first line looks and the closing brace at the same indent ---- */
const NOTFN = new Set(['if', 'for', 'while', 'switch', 'catch', 'return', 'sizeof', 'else', 'do', 'typeof', 'defined', 'new', 'await', 'throw', 'with', 'synchronized', 'using', 'lock', 'foreach', 'elif', 'match', 'loop', 'unsafe']);
const CLIKE = new Set(['c', 'h', 'cc', 'cpp', 'cxx', 'hpp', 'hh', 'm', 'mm', 'cs', 'java', 'ino', 'cu', 'glsl']);
function functionsOf(L, ext) {
  const out = [];
  if (ext === 'py') {
    L.forEach((l, i) => { const m = l.match(/^(\s*)(?:async\s+)?(?:def|class)\s+(\w+)/); if (!m) return; let e = i, open = (l.match(/\(/g) || []).length > (l.match(/\)/g) || []).length; for (let k = i + 1; k < L.length; k++) { if (!L[k].trim()) continue; const ind = L[k].match(/^\s*/)[0].length; if (open) { e = k; if (/:\s*(#.*)?$/.test(L[k])) open = false; continue; } if (ind <= m[1].length) break; e = k; } out.push({ name: m[2], from: i + 1, to: e + 1 }); });
    return out;
  }
  const js = /^(m?[jt]sx?|cjs)$/.test(ext), start = l => {
    let m;
    if (/^\s*(\/\/|\*|\/\*|#)/.test(l)) return '';
    if (m = l.match(/^\s*(?:pub(?:\([^)]*\))?\s+)?(?:(?:const|async|unsafe|extern(?:\s+"[^"]*")?|inline|export|default|static|override|private|public|internal|open|final|mutating|noinline)\s+)*(?:fn|func|fun|function\*?)\s+(?:\([^)]*\)\s*)?([\w$]+)/)) return m[1];
    if (js) { if (m = l.match(/^\s*(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*(?::[^=]+)?=>|[\w$]+\s*=>)/)) return m[1]; if ((m = l.match(/^\s+(?:static\s+|async\s+|get\s+|set\s+)*([\w$#]+)\s*\([^)]*\)\s*(?::[^{]+)?\{\s*$/)) && !NOTFN.has(m[1])) return m[1]; return ''; }
    if (!CLIKE.has(ext)) return '';
    if (m = l.match(/^(?:COMPAT_)?SYSCALL_DEFINE\d\s*\(\s*(\w+)/)) return m[1];
    if (ext === 'c' || ext === 'h') { if (/^\s/.test(l)) return ''; }
    if (/^\s*(return|else|case|typedef|using|goto|delete|throw|new)\b/.test(l) || /=(?!=)[^(]*\(/.test(l) && !/operator/.test(l)) return '';
    m = l.match(/^\s*(?:[\w:<>,~*&[\]@\s]*?[\s*&])?((?:\w+::)*~?\w+)\s*\(/); if (!m) return ''; const nm = m[1].split('::').pop(); return NOTFN.has(nm) || !/\s|::/.test(l.slice(0, l.indexOf('(')).trim()) && /^\s/.test(l) ? '' : m[1];
  };
  for (let i = 0; i < L.length; i++) {
    if (L[i].length > 400) continue; const nm = start(L[i]); if (!nm) continue;
    let o = -1; for (let k = i; k < Math.min(L.length, i + 16); k++) { const br = L[k].indexOf('{'), sc = L[k].indexOf(';'); if (br >= 0 && (sc < 0 || br < sc || k === i && /\{.*\}/.test(L[k]))) { o = k; break; } if (sc >= 0) break; }
    if (o < 0) { if (js && /=>/.test(L[i])) out.push({ name: nm, from: i + 1, to: i + 1 }); continue; }
    const opened = (L[o].match(/\{/g) || []).length <= (L[o].match(/\}/g) || []).length; if (opened) { out.push({ name: nm, from: i + 1, to: o + 1 }); continue; }
    const ind = L[i].match(/^\s*/)[0]; let e = -1; for (let k = o + 1; k < L.length; k++) if (L[k].startsWith(ind + '}')) { e = k; break; }
    if (e < 0) continue; out.push({ name: nm, from: i + 1, to: e + 1 });
  }
  return out;
}
const enclosing = (F, a, b) => F.filter(f => f.from <= b && f.to >= a).filter(f => f.from <= a && f.to >= b || a <= f.from && b >= f.to).sort((x, y) => (x.to - x.from) - (y.to - y.from))[0];

/* ---- finding the text again ---- */
const words = s => s.match(/\w+|[^\s\w]/g) || [];
function alike(a, b) { // 0 to 1
  a = a.trim(); b = b.trim(); if (a === b) return 1; const x = words(a), y = words(b); if (!x.length || !y.length) return 0;
  const c = new Map(); for (const w of x) c.set(w, (c.get(w) || 0) + 1); let n = 0; for (const w of y) { const k = c.get(w); if (k) { n++; c.set(w, k - 1); } } return 2 * n / (x.length + y.length);
}
const weight = s => { const n = s.replace(/[^\w]/g, '').length; return n > 5 ? 1 : n ? .4 : .1; };
function similarity(a, b) { // how much of `a` is still in `b`, by weight
  let sum = 0, got = 0; for (const l of a) sum += weight(l); if (!sum) return 0;
  const gone = [], add = []; for (const d of diffLines(a, b)) d.k === ' ' ? got += weight(d.t) : d.k === '-' ? gone.push(d.t) : add.push(d.t);
  if (gone.length * add.length < 40000) for (const g of gone) { let best = 0, at = -1; add.forEach((x, i) => { const s = x == null ? 0 : alike(g, x); if (s > best) { best = s; at = i; } }); if (best >= .5) { got += weight(g) * best; add[at] = null; } }
  return got / sum;
}
function exactAt(S, L) {
  const out = [], n = S.length; for (let i = 0; i + n <= L.length; i++) { if (L[i] !== S[0]) continue; let k = 1; while (k < n && L[i + k] === S[k]) k++; if (k === n) out.push(i + 1); } return out;
}
function closest(S, L, hint, lo = 1, hi = L.length) { // the most similar run of lines: a local alignment, S against L[lo..hi]
  const n = S.length, m = hi - lo + 1; if (m < 1 || n * m > 4e7) return null;
  const near = n * m <= 4e5, W = S.map(weight), T = S.map(s => s.trim()), U = []; for (let j = 0; j < m; j++) U.push(L[lo - 1 + j].trim());
  let prev = new Float32Array(m + 1), from = new Int32Array(m + 1).fill(-1), best = { s: 0 };
  for (let i = 1; i <= n; i++) {
    const cur = new Float32Array(m + 1), cf = new Int32Array(m + 1).fill(-1);
    for (let j = 1; j <= m; j++) {
      const q = T[i - 1] === U[j - 1] ? 1 : near ? alike(T[i - 1], U[j - 1]) : 0, d = q >= .5 ? prev[j - 1] + W[i - 1] * q * 2 : 0, u = prev[j] - W[i - 1] * .5, l = cur[j - 1] - .3;
      if (d > 0 && d >= u && d >= l) { cur[j] = d; cf[j] = prev[j - 1] > 0 ? from[j - 1] : j; } else if (u > 0 && u >= l) { cur[j] = u; cf[j] = from[j]; } else if (l > 0) { cur[j] = l; cf[j] = cf[j - 1]; }
      if (cur[j] > best.s + 1e-4 || cur[j] > 0 && Math.abs(cur[j] - best.s) <= 1e-4 && Math.abs(lo + cf[j] - 1 - hint) < Math.abs(best.from - hint)) best = { s: cur[j], from: lo + cf[j] - 1, to: lo + j - 1 };
    }
    prev = cur; from = cf;
  }
  return best.s ? { from: best.from, to: best.to } : null;
}
function mapRange(patch, a, b) { // where lines a..b of the old file are in the new one, read from a diff without context
  let shift = 0, from = 0, to = 0, na = null, nb = null;
  for (const m of patch.matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
    const o = +m[1], on = m[2] == null ? 1 : +m[2], w = +m[3], wn = m[4] == null ? 1 : +m[4], s = on ? o : o + 1, e = on ? o + on - 1 : o, ns = wn ? w : w + 1, ne = wn ? w + wn - 1 : w;
    if (na == null) { if (a < s) na = a + shift; else if (on && a <= e) na = ns; }
    if (nb == null) { if (b < s) nb = b + shift; else if (on && b <= e) nb = ne; }
    shift = ne - e; if (na != null && nb != null) break;
  }
  from = na ?? a + shift; to = nb ?? b + shift; return { from, to };
}

class Code {
  constructor(repos = {}, save = () => {}) { this.repos = repos; this.save = save; this.files = new Map(); this.text = new Map(); this.memo = new Map(); }
  list() { return Object.entries(this.repos).map(([name, dir]) => ({ name, path: dir, ok: fs.existsSync(dir) })).sort((a, b) => a.name.localeCompare(b.name)); }
  async add(dir, name = '') {
    const top = await topOf(await fsp.realpath(dir)); if (!top) fail('That folder isn’t in a Git repository', 'norepo');
    if (!name) { const had = Object.entries(this.repos).find(([, p]) => p === top); if (had) return had[0]; const stem = path.basename(top).replace(/["`\s{}]+/g, '-').replace(/^-+|-+$/g, '') || 'repository'; name = stem; for (let i = 2; Object.hasOwn(this.repos, name); i++) name = `${stem}-${i}`; }
    if (typeof name !== 'string' || !name || name.length > 200 || /["`\n]/.test(name) || name === '__proto__') fail('Bad name');
    this.repos[name] = top; this.memo.clear(); this.files.delete(name); this.save(); return name;
  }
  remove(name) { delete this.repos[name]; this.memo.clear(); this.save(); }
  dir(name) { return typeof name === 'string' && Object.hasOwn(this.repos, name) ? this.repos[name] : ''; }
  async at(name, file) { // a file inside the repository, never outside it, not even through a link
    const dir = this.dir(name); if (!dir) fail('That repository isn’t set up on this computer', 'norepo');
    if (typeof file !== 'string' || !file || /[\0\n]/.test(file)) fail('Bad file', 'nofile');
    const root = await fsp.realpath(dir).catch(() => fail('The repository’s folder isn’t there', 'norepo')), f = await fsp.realpath(path.resolve(root, file)).catch(() => fail('File not found', 'nofile'));
    if (!f.startsWith(root + path.sep) || path.relative(root, f).split(path.sep)[0] === '.git') fail('File not found', 'nofile'); return { root, file: f, rel: path.relative(root, path.resolve(root, file)).split(path.sep).join('/') };
  }
  async read(name, file) {
    const x = await this.at(name, file), st = await fsp.stat(x.file); if (!st.isFile()) fail('File not found', 'nofile'); if (st.size > MAXFILE) fail('That file is too large', 'large');
    const sig = st.mtimeMs + ':' + st.size, old = this.text.get(x.file); if (old?.sig === sig) return { ...x, ...old };
    const buf = await fsp.readFile(x.file); if (buf.subarray(0, 8000).includes(0)) fail('That isn’t a text file', 'binary');
    const r = { sig, L: linesOf(buf.toString('utf8')) }; if (this.text.size > 60) this.text.delete(this.text.keys().next().value); this.text.set(x.file, r); return { ...x, ...r };
  }
  /* ---- choosing code ---- */
  async find(name, q) { // files by name, best matches first
    const dir = this.dir(name); if (!dir) fail('That repository isn’t set up on this computer', 'norepo');
    let c = this.files.get(name); if (!c || Date.now() - c.at > 15000) {
      const out = await git(dir, ['ls-files', '-z', '--cached', '--others', '--exclude-standard']); let l;
      if (out != null) l = [...new Set(out.split('\0').filter(Boolean))]; else { l = []; const walk = async (d, k) => { for (const e of await fsp.readdir(d, { withFileTypes: true }).catch(() => [])) { if (l.length > 200000 || e.name === '.git' || e.name === 'node_modules') continue; const f = path.join(d, e.name); if (e.isDirectory()) { if (k < 24) await walk(f, k + 1); } else if (e.isFile()) l.push(path.relative(dir, f).split(path.sep).join('/')); } }; await walk(dir, 0); }
      c = { at: Date.now(), l: l.filter(f => !/\.(png|jpe?g|gif|webp|ico|pdf|zip|gz|xz|woff2?|ttf|otf|mp[34]|so|o|a|bin|exe|dll|class|jar)$/i.test(f)) }; this.files.set(name, c);
    }
    const w = String(q || '').toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) return { files: c.l.slice(0, 60), total: c.l.length };
    const out = []; for (const f of c.l) { const s = f.toLowerCase(); if (!w.every(x => s.includes(x))) continue; const b = s.slice(s.lastIndexOf('/') + 1), x = w[w.length - 1], x1 = x.slice(x.lastIndexOf('/') + 1); out.push([(b === x1 ? 0 : b.startsWith(x1) ? 1 : b.includes(x1) ? 2 : 3) * 1000 + f.length, f]); }
    return { files: out.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).slice(0, 60).map(x => x[1]), total: out.length };
  }
  async view(name, file) {
    const { L, rel } = await this.read(name, file); if (L.length > 60000) fail('That file is too large', 'large');
    return { file: rel, text: L.join('\n'), fns: functionsOf(L, path.extname(rel).slice(1).toLowerCase()) };
  }
  async link(name, file, a, b) { // everything a note keeps about lines a..b
    const { L, rel, root } = await this.read(name, file); a = Math.max(1, a | 0); b = Math.min(L.length, b | 0); if (b < a) fail('Choose some lines first'); if (b - a >= MAXLINES) fail(`Choose up to ${MAXLINES} lines`, 'long');
    const S = L.slice(a - 1, b), fn = enclosing(functionsOf(L, path.extname(rel).slice(1).toLowerCase()), a, b)?.name || '', head = (await git(root, ['rev-parse', 'HEAD']))?.trim() || ''; let commit = COMMIT.test(head) ? head.slice(0, 12) : '', loose = false, from = a;
    if (commit) { // lines are counted in the commit when it has this text, so the two always belong together
      const was = await git(root, ['show', `${head}:${rel}`]), W = was == null ? null : linesOf(was), hit = W ? exactAt(S, W) : [];
      if (hit.length) { const patch = L.length === W.length && hit.includes(a) ? null : await git(root, ['diff', '--no-ext-diff', '--no-textconv', '--no-color', '-U0', '-R', head, '--', rel]), g = patch ? mapRange(patch, a, b).from : a; from = hit.sort((x, y) => Math.abs(x - g) - Math.abs(y - g))[0]; } else loose = true;
    }
    return { text: S.join('\n'), repo: name, file: rel, from, to: from + S.length - 1, commit, loose, fn };
  }
  /* ---- is it still the same? ---- */
  async check(x) {
    const quiet = { state: 'none' }; if (!x || typeof x.text !== 'string') return quiet;
    if (x.keep) return { state: 'kept' };
    let r, file = x.file, renamed = ''; try { r = await this.read(x.repo, file); } catch (e) {
      if (e.code === 'nofile') { renamed = await this.renamed(x.repo, file); if (renamed) try { r = await this.read(x.repo, renamed); } catch { return { state: 'nofile' }; } else return { state: 'nofile' }; } else return { state: e.code === 'norepo' ? 'norepo' : 'error', why: e.message };
    }
    const key = [r.file, r.sig, x.from, x.to, x.commit, x.loose, x.fn, x.seen, hash(x.text)].join('|'), had = this.memo.get(key); if (had) return had;
    const out = await this.compare(x, r); if (renamed) out.file = r.rel; if (this.memo.size > 4000) this.memo.clear(); this.memo.set(key, out); return out;
  }
  async compare(x, r) {
    const { L, rel, root } = r, S = linesOf(x.text), a = Math.max(1, +x.from || 1), b = a + S.length - 1, F = () => functionsOf(L, path.extname(rel).slice(1).toLowerCase()), ok = p => ({ state: 'ok', from: p, to: p + S.length - 1 });
    const hits = exactAt(S, L); if (hits.includes(a)) return ok(a);
    const changed = (from, to) => { const now = L.slice(from - 1, to).join('\n'); return { state: x.seen && x.seen === hash(now) ? 'seen' : 'changed', from, to, now, id: hash(now) }; };
    if (x.commit && !x.loose && COMMIT.test(x.commit)) { // git knows exactly where those lines went
      const patch = rel === x.file ? await git(root, ['diff', '--no-ext-diff', '--no-textconv', '--no-color', '-U0', x.commit, '--', rel]) : await git(root, ['diff', '--no-ext-diff', '--no-textconv', '--no-color', '-U0', '-M', x.commit, '--', x.file, rel]);
      if (patch) { const g = mapRange(patch, a, b); if (hits.includes(g.from)) return ok(g.from); if (g.to >= g.from && g.to <= L.length && similarity(S, L.slice(g.from - 1, g.to)) >= .4) return changed(g.from, g.to); }
    }
    const fns = x.fn ? F().filter(f => f.name === x.fn) : [], near = l => l.sort((p, q) => Math.abs(p - a) - Math.abs(q - a))[0];
    if (hits.length) { const own = fns.length ? hits.filter(h => fns.some(f => h >= f.from && h <= f.to || h <= f.from && h + S.length - 1 >= f.to)) : hits; if (own.length) return ok(near(own)); } // a copy in some other function is not this one
    for (const f of fns.sort((p, q) => Math.abs(p.from - a) - Math.abs(q.from - a))) { const c = closest(S, L, a, f.from, f.to); if (c && similarity(S, L.slice(c.from - 1, c.to)) >= .3) return changed(c.from, c.to); }
    const c = closest(S, L, a); if (c && similarity(S, L.slice(c.from - 1, c.to)) >= .5) return changed(c.from, c.to);
    return { state: 'gone' };
  }
  async renamed(name, file) {
    const dir = this.dir(name); if (!dir || typeof file !== 'string') return ''; const k = 'mv|' + dir + '|' + file, head = (await git(dir, ['rev-parse', 'HEAD']))?.trim(); if (!head) return ''; const had = this.memo.get(k); if (had?.head === head) return had.to;
    let to = '', f = file; for (let i = 0; i < 4 && !to; i++) { // follow it through a few renames
      const c = (await git(dir, ['log', '-1', '--format=%H', '--diff-filter=D', '--no-renames', '--', f]))?.trim(); if (!c) break;
      const out = await git(dir, ['show', '-M', '--diff-filter=R', '--name-status', '-z', '--format=', c]), p = (out || '').split('\0').filter(Boolean); let nx = ''; for (let j = 0; j + 2 < p.length; j += 3) if (p[j + 1] === f) nx = p[j + 2]; if (!nx) break;
      if (fs.existsSync(path.join(dir, nx))) to = nx; f = nx;
    }
    this.memo.set(k, { head, to }); return to;
  }
  async changes(x) { // for the comparison window
    const c = await this.check({ ...x, keep: false }), out = { ...c, commits: [], dirty: false }; if (c.state === 'changed' || c.state === 'seen') out.diff = diffLines(linesOf(x.text), c.now.split('\n'));
    const dir = this.dir(x.repo); if (!dir || !COMMIT.test(x.commit || '') || c.state === 'norepo') return out; const rel = c.file || x.file, F = ['--format=%x1e%h%x1f%an%x1f%as%x1f%s', '--no-color'];
    out.dirty = !!(await git(dir, ['status', '--porcelain', '--', rel]))?.trim();
    let log = c.from && !out.dirty ? await git(dir, ['log', '--max-count=6', '-s', ...F, `-L${c.from},${c.to}:${rel}`, `${x.commit}..HEAD`], { timeout: 12000 }) : null; out.exact = log != null;
    log ??= await git(dir, ['log', '--max-count=6', ...F, `${x.commit}..HEAD`, '--', x.file, ...(rel === x.file ? [] : [rel])], { timeout: 12000 });
    out.commits = (log || '').split('\x1e').slice(1).map(s => { const [h, who, when, subj] = s.split('\n')[0].split('\x1f'); return { h, who, when, subj }; }); return out;
  }
}
module.exports = { Code, git, topOf, diffLines, functionsOf, mapRange, hash, linesOf };
