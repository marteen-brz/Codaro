const { test } = require('node:test'), a = require('node:assert'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { Store, safeName } = require('../src/store');
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'codaro-')), wait = ms => new Promise(r => setTimeout(r, ms));
const note = (x = {}) => ({ title: 'A', body: 'b', tags: [], due: '', time: '', kind: 'deadline', done: false, repeat: '', rday: 0, remind: 0, pinned: false, tpl: false, lib: '', daily: '', folder: '', trashed: false, trashedAt: 0, created: 1000, updated: 2000, ...x });
const get = (s, id) => { const { id: _, rev: _r, clash: _c, ...d } = s.all().notes.find(n => n.id === id); return d; };
test('a note comes back exactly as it was', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); const cases = {
    n1: note({ title: 'Spec: "v1" / draft?', body: '\n# Hi\n\n---\nid: x\n---\n\nend\n\n', tags: ['a, b', 'c"d', 'ção'], due: '2027-01-02', time: '10:30', kind: 'event', remind: 10, repeat: 'weekly', rday: 3, pinned: true }),
    n2: note({ title: '', body: '- [ ] first thing' }), n3: note({ title: 'T', tpl: true, lib: 'bug', daily: '*' }), n4: note({ title: 'Gone', trashed: true, trashedAt: 5000 }), n5: note({ title: '', body: '' }), n6: note({ title: 'CON' }), n7: note({ title: 'multi\\line "q" #tag', remind: -1, due: '2027-01-02' }) };
  for (const [id, d] of Object.entries(cases)) await s.setNote(id, d); await s.close();
  const t = new Store(dir); await t.open(); for (const [id, d] of Object.entries(cases)) a.deepStrictEqual(get(t, id), d, id); await t.close();
  a.ok(fs.existsSync(path.join(dir, 'first thing.md'))); a.ok(fs.existsSync(path.join(dir, 'Templates/T.md'))); a.ok(fs.existsSync(path.join(dir, '.codaro/trash/Gone.md'))); a.ok(fs.existsSync(path.join(dir, '_CON.md')));
});
test('same names, renames, trash and restore', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); await s.setNote('x1', note({ title: 'Log' })); await s.setNote('x2', note({ title: 'log' })); a.deepStrictEqual(fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort(), ['Log.md', 'log 2.md']);
  await s.setNote('x1', note({ title: 'New' })); await wait(1700); a.ok(fs.existsSync(path.join(dir, 'New.md'))); a.ok(!fs.existsSync(path.join(dir, 'Log.md')));
  await s.setNote('x1', note({ title: 'New', trashed: true, trashedAt: 9 })); a.ok(!fs.existsSync(path.join(dir, 'New.md'))); await s.setNote('x1', note({ title: 'New' })); a.ok(fs.existsSync(path.join(dir, 'New.md')));
  await s.delNote('x1'); a.ok(!fs.existsSync(path.join(dir, 'New.md'))); await s.close();
});
test('files from other programs', async () => {
  const dir = tmp(); fs.mkdirSync(path.join(dir, 'sub')); fs.writeFileSync(path.join(dir, 'sub/Mine.md'), '---\naliases:\n  - x\ntags:\n  - one\n  - two words\ncssclass: wide\n---\n# Hello\r\ntext\n'); fs.writeFileSync(path.join(dir, 'Plain.md'), 'just text');
  let last; const s = new Store(dir, x => last = x); await s.open(); const m = s.all().notes.find(n => n.title === 'Mine'); a.deepStrictEqual(m.tags, ['one', 'two words']); a.strictEqual(m.body, '# Hello\ntext'); a.strictEqual(fs.readFileSync(path.join(dir, 'Plain.md'), 'utf8'), 'just text');
  const { id, ...d } = m; await s.setNote(id, { ...d, body: 'new' }); const txt = fs.readFileSync(path.join(dir, 'sub/Mine.md'), 'utf8'); a.match(txt, /aliases:\n {2}- x/); a.match(txt, /cssclass: wide/);
  await wait(700); last = null; fs.writeFileSync(path.join(dir, 'Added.md'), 'x'); fs.writeFileSync(path.join(dir, 'Plain.md'), 'changed'); await wait(900); a.ok(last.notes.some(n => n.title === 'Added')); a.ok(last.notes.some(n => n.body === 'changed'));
  fs.rmSync(path.join(dir, 'Added.md')); fs.writeFileSync(path.join(dir, 'sub/New.md'), 'y'); await wait(900); a.ok(!last.notes.some(n => n.title === 'Added')); a.ok(last.notes.some(n => n.title === 'New'));
  await s.close();
});
test('a change made elsewhere is never lost', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); await s.setNote('c1', note({ title: 'C', body: 'one' })); const f = path.join(dir, 'C.md');
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('one', 'from another program')); await a.rejects(s.setNote('c1', note({ title: 'C', body: 'mine' })), { code: 'conflict' }); a.match(fs.readFileSync(f, 'utf8'), /from another program/); await s.setNote('c1', note({ title: 'C', body: 'mine' }), 'both'); await wait(900);
  const all = s.all().notes.map(n => n.body).sort(); a.deepStrictEqual(all, ['from another program', 'mine']); a.strictEqual(get(s, 'c1').body, 'mine'); await s.close();
});
test('images, tags, versions, copies, bad ids', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); const id = await s.putImage(new Uint8Array([1, 2]), 'image/png'); const body = `![p|50](asset:${id})`;
  await s.setNote('i1', note({ title: 'I', body })); await s.setNote('i2', note({ title: 'J', body, tpl: true })); a.match(fs.readFileSync(path.join(dir, 'I.md'), 'utf8'), /\]\(images\//); a.match(fs.readFileSync(path.join(dir, 'Templates/J.md'), 'utf8'), /\]\(\.\.\/images\//);
  await s.setNode('g1', { kind: 'tag', name: 'x' }); await s.setNode('meta', { kind: 'meta', seenAt: 1 }); await s.setVersion('v1', { note: 'i1', at: 1, body: 'o' }); fs.copyFileSync(path.join(dir, 'I.md'), path.join(dir, 'I copy.md')); await s.close();
  const t = new Store(dir); await t.open(); a.strictEqual(get(t, 'i2').body, body); a.strictEqual(t.all().notes.length, 3); a.strictEqual(new Set(t.all().notes.map(n => n.id)).size, 3); a.strictEqual(t.all().tree.length, 2); a.strictEqual((await t.versions('i1')).length, 1); await t.delVersion('v1'); a.strictEqual((await t.versions()).length, 0);
  a.throws(() => t.setNote('../x', note())); a.throws(() => t.delNote('a/b')); await t.close(); a.ok(safeName('á'.repeat(200)).length > 10);
});
test('a folder that disappears does not empty the notes', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); await s.setNote('z1', note()); fs.renameSync(dir, dir + 'x'); let changed = false; s.onChange = () => changed = true; await wait(700); a.strictEqual(s.all().notes.length, 1); a.ok(!changed); await s.close();
});
const G = (dir, ...x) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...x], { cwd: dir, encoding: 'utf8' });
test('typing over a change that was already read asks first', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); const rev = await s.setNote('c1', note({ title: 'C', body: 'one' })), f = path.join(dir, 'C.md'); await wait(500);
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('one', 'theirs').replace('id:', 'aliases: x\nid:')); await wait(800); a.strictEqual(get(s, 'c1').body, 'theirs'); // the folder was read again, the page still has the old text
  await a.rejects(s.setNote('c1', note({ title: 'C', body: 'mine', rev })), { code: 'conflict' }); const o = await s.outside('c1', 'mine'); a.strictEqual(o.note.body, 'theirs'); a.deepStrictEqual(o.diff.map(x => x.k + x.t), ['-theirs', '+mine']);
  await s.setNote('c1', note({ title: 'C', body: 'mine', rev }), 'mine'); const t = fs.readFileSync(f, 'utf8'); a.match(t, /mine/); a.match(t, /aliases: x/); a.strictEqual(s.all().notes.length, 1);
  fs.writeFileSync(f, t.replace('id:', 'other: y\nid:')); await s.setNote('c1', note({ title: 'C', body: 'mine too', rev: 'x'.repeat(16) }), 'mine'); a.match(fs.readFileSync(f, 'utf8'), /other: y/); await s.close();
});
test('Git sees only the lines that changed', async () => {
  const dir = tmp(), s = new Store(dir); await s.open(); G(dir, 'init', '-q', '-b', 'main'); await s.setNote('g1', note({ title: 'G', body: 'a\nb\nc' })); await s.setNote('g2', note({ title: 'Other', body: 'x' })); await s.setNode('t1', { kind: 'tag', name: 'x' }); await s.setNode('meta', { kind: 'meta', seenAt: 1 }); await s.setVersion('v1', { note: 'g1', at: 1, body: 'o' }); await s.setNote('g3', note({ title: 'Gone', trashed: true, trashedAt: 9 }));
  G(dir, 'add', '-A'); G(dir, 'commit', '-qm', '1'); a.deepStrictEqual(G(dir, 'ls-files').trim().split('\n'), ['.codaro/.gitignore', '.codaro/tags.json', 'G.md', 'Other.md']);
  await s.setNote('g1', note({ title: 'G', body: 'a\nB\nc', updated: 9e11 })); await s.setNode('meta', { kind: 'meta', seenAt: 2 }); a.strictEqual(G(dir, 'diff', '--numstat').trim(), '1\t1\tG.md'); a.deepStrictEqual(await s.gitInfo(), { on: true, branch: 'main', changed: 1, clash: 0 }); await s.close();
  const t = new Store(dir); await t.open(); a.strictEqual(get(t, 'g1').updated, 9e11); a.strictEqual(t.all().tree.find(x => x.id === 'meta').seenAt, 2); G(dir, 'checkout', '-q', '--', 'G.md'); await wait(900); a.strictEqual(get(t, 'g1').body, 'a\nb\nc'); await t.close();
});
test('a merge conflict is shown, never written over, and can be settled', async () => {
  const dir = tmp(); let s = new Store(dir); await s.open(); const w = (id, x) => s.setNote(id, note(x)); await w('m1', { title: 'M', body: 'top\nold\nend', tags: ['a'] }); await w('m2', { title: 'Cheat sheet', body: '```\n<<<<<<< HEAD\nx\n=======\ny\n>>>>>>> b\n```' }); G(dir, 'init', '-q', '-b', 'main'); G(dir, 'add', '-A'); G(dir, 'commit', '-qm', '1');
  G(dir, 'checkout', '-qb', 'laptop'); await w('m1', { title: 'M', body: 'top\ntheirs\nend', tags: ['b'] }); G(dir, 'commit', '-qam', '2'); G(dir, 'checkout', '-q', 'main'); await wait(700); await w('m1', { title: 'M', body: 'top\nours\nend', tags: ['c'] }); G(dir, 'commit', '-qam', '3'); a.throws(() => G(dir, 'merge', 'laptop')); await wait(900);
  const n = s.all().notes.find(x => x.id === 'm1'); a.deepStrictEqual(n.clash, { ours: 'HEAD', theirs: 'laptop' }); a.deepStrictEqual(n.tags, ['c']); a.match(n.body, /<<<<<<< HEAD\nours\n=======\ntheirs\n>>>>>>> laptop/); a.strictEqual(s.all().notes.find(x => x.id === 'm2').clash, null); a.strictEqual((await s.gitInfo()).clash, 1);
  await a.rejects(w('m1', { title: 'M', body: 'x' }), { code: 'clash' }); const f = path.join(dir, 'M.md'), was = fs.readFileSync(f, 'utf8');
  await s.settle('m1', 'theirs'); a.deepStrictEqual([get(s, 'm1').body, get(s, 'm1').tags[0]], ['top\ntheirs\nend', 'b']); fs.writeFileSync(f, was); await wait(900); await s.settle('m1', 'both'); a.strictEqual(get(s, 'm1').body, 'top\nours\ntheirs\nend'); a.strictEqual(s.all().notes.find(x => x.id === 'm1').clash, null); await w('m1', { title: 'M', body: 'done' }); await s.close();
});
test('a header line named "updated" from another program stays', async () => {
  const dir = tmp(); fs.writeFileSync(path.join(dir, 'O.md'), '---\nupdated: 2025-01-02\n---\nhi\n'); const s = new Store(dir); await s.open(); const { id, ...d } = s.all().notes[0]; await s.setNote(id, { ...d, body: 'yo' }); a.match(fs.readFileSync(path.join(dir, 'O.md'), 'utf8'), /^updated: 2025-01-02$/m); await s.close();
});
