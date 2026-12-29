const { test } = require('node:test'), a = require('node:assert'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { Code, functionsOf, diffLines, mapRange } = require('../src/code');
const C = `#include <x.h>

static int add(int a, int b)
{
	return a + b;
}

/* takes a buffer
 * and frees it */
int release(struct buf *b,
	    int flags)
{
	if (!b)
		return -EINVAL;
	kfree(b->data);
	kfree(b);
	return 0;
}

SYSCALL_DEFINE3(read, unsigned int, fd, char __user *, buf, size_t, count)
{
	if (!buf)
		return -EINVAL;
	return ksys_read(fd, buf, count);
}
`;
function repo() {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'codaro-repo-'))), g = (...x) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...x], { cwd: dir, encoding: 'utf8' });
  g('init', '-q'); fs.mkdirSync(path.join(dir, 'mm')); const f = path.join(dir, 'mm/a.c'), write = s => fs.writeFileSync(f, s), commit = m => { g('add', '-A'); g('commit', '-qm', m); }; write(C); commit('first'); return { dir, g, f, write, commit };
}
const start = async () => { const r = repo(), c = new Code(), name = await c.add(path.join(r.dir, 'mm')); return { ...r, c, name }; };
test('functions in C, Python, JavaScript, Rust and Go', () => {
  a.deepStrictEqual(functionsOf(C.split('\n'), 'c').map(f => [f.name, f.from, f.to]), [['add', 3, 6], ['release', 10, 18], ['read', 20, 25]]);
  a.deepStrictEqual(functionsOf('class A:\n    def b(self,\n          x):\n        return 1\n\n    def c(self): return 2\nz = 1'.split('\n'), 'py').map(f => [f.name, f.from, f.to]), [['A', 1, 6], ['b', 2, 4], ['c', 6, 6]]);
  a.deepStrictEqual(functionsOf('export async function go(a) {\n  if (a) {\n  }\n}\nconst f = x => x;\nclass Q {\n  run(a) {\n    for (;;) {\n    }\n  }\n}'.split('\n'), 'js').map(f => [f.name, f.from, f.to]), [['go', 1, 4], ['f', 5, 5], ['run', 7, 10]]);
  a.deepStrictEqual(functionsOf('impl A {\n    pub async fn go<T>(&self) -> u8 {\n        1\n    }\n}'.split('\n'), 'rs').map(f => [f.name, f.from, f.to]), [['go', 2, 4]]); a.deepStrictEqual(functionsOf('func (s *S) Run(x int) error {\n\treturn nil\n}'.split('\n'), 'go').map(f => f.name), ['Run']);
});
test('linking, then: same, moved, edited, reviewed, kept', async () => {
  const { c, name, write, commit } = await start(), l = await c.link(name, 'mm/a.c', 13, 17); a.strictEqual(l.fn, 'release'); a.match(l.commit, /^[0-9a-f]{12}$/); a.strictEqual(l.loose, false); a.strictEqual(l.from, 13);
  a.strictEqual((await c.check(l)).state, 'ok'); write('// top\n// two\n' + C); let r = await c.check(l); a.deepStrictEqual([r.state, r.from, r.to], ['ok', 15, 19]); commit('move');
  write(('// top\n// two\n' + C).replace('kfree(b->data);', 'kvfree(b->data);\n\tb->data = NULL;')); r = await c.check(l); a.deepStrictEqual([r.state, r.from, r.to], ['changed', 15, 20]); a.match(r.now, /kvfree/); commit('use kvfree');
  const d = await c.changes(l); a.deepStrictEqual(d.diff.filter(x => x.k !== ' ').map(x => x.k + x.t.trim()), ['-kfree(b->data);', '+kvfree(b->data);', '+b->data = NULL;']); a.ok(d.commits.some(x => x.subj === 'use kvfree')); a.strictEqual(d.dirty, false);
  a.strictEqual((await c.check({ ...l, seen: r.id })).state, 'seen'); a.strictEqual((await c.check({ ...l, keep: true })).state, 'kept'); write(C.replace('kfree(b->data);', 'vfree(b->data);')); a.strictEqual((await c.check({ ...l, seen: r.id })).state, 'changed');
});
test('a copy in another function does not hide a change', async () => {
  const { c, name, write } = await start(), l = await c.link(name, 'mm/a.c', 13, 14); a.strictEqual(l.fn, 'release');
  const now = C.replace('if (!b)\n\t\treturn -EINVAL;', 'if (IS_ERR_OR_NULL(b))\n\t\treturn -EINVAL;') + '\nint other(int b)\n{\n\tif (!b)\n\t\treturn -EINVAL;\n}\n'; write(now);
  a.strictEqual((await c.check(l)).state, 'changed'); a.strictEqual((await c.check({ ...l, commit: '' })).state, 'changed'); a.strictEqual((await c.check({ ...l, commit: 'deadbeef' })).state, 'changed');
});
test('moved inside the file, removed, file renamed, file deleted', async () => {
  const { c, name, write, g, commit, f, dir } = await start(), l = await c.link(name, 'mm/a.c', 10, 18), body = C.split('\n').slice(9, 18).join('\n');
  write(C.replace(body + '\n\n', '') + '\n' + body + '\n'); a.strictEqual((await c.check(l)).state, 'ok'); a.strictEqual((await c.check({ ...l, commit: '' })).state, 'ok');
  write(C.replace(body, 'int zz;')); a.strictEqual((await c.check(l)).state, 'gone'); write(C); g('mv', 'mm/a.c', 'mm/b.c'); commit('rename'); const r = await c.check(l); a.deepStrictEqual([r.state, r.file], ['ok', 'mm/b.c']);
  fs.rmSync(path.join(dir, 'mm/b.c')); a.strictEqual((await c.check(l)).state, 'nofile'); a.strictEqual((await c.check({ ...l, repo: 'nope' })).state, 'norepo'); void f;
});
test('uncommitted code and edits above it', async () => {
  const { c, name, write } = await start(); write('// new\n' + C.replace('return a + b;', 'return a - b;')); const l = await c.link(name, 'mm/a.c', 4, 7); a.strictEqual(l.loose, true); a.strictEqual((await c.check(l)).state, 'ok');
  const m = await c.link(name, 'mm/a.c', 11, 19); a.strictEqual(m.loose, false); a.strictEqual(m.from, 10); const r = await c.check(m); a.deepStrictEqual([r.state, r.from], ['ok', 11]);
});
test('nothing outside the repository can be read', async () => {
  const { c, name, dir } = await start(); fs.writeFileSync(path.join(dir, '..', 'secret.txt'), 'x'); fs.symlinkSync('/etc/passwd', path.join(dir, 'ln')); for (const f of ['../secret.txt', '/etc/passwd', 'ln', '.git/config', 'mm', '']) await a.rejects(c.view(name, f), undefined, f);
  a.strictEqual((await c.check({ repo: name, file: '../secret.txt', text: 'x', from: 1 })).state, 'nofile'); await a.rejects(c.add(os.tmpdir())); await a.rejects(c.view('__proto__', 'x')); a.strictEqual((await c.check({ ...await c.link(name, 'mm/a.c', 3, 6), commit: '--output=/tmp/x', from: 4 })).state, 'ok');
});
test('finding files, and small helpers', async () => {
  const { c, name, dir } = await start(); fs.writeFileSync(path.join(dir, 'alpha.py'), 'x'); fs.writeFileSync(path.join(dir, 'pic.png'), 'x'); a.deepStrictEqual((await c.find(name, 'a.c')).files, ['mm/a.c']); a.strictEqual((await c.find(name, '')).total, 2);
  a.deepStrictEqual(diffLines(['a', 'b'], ['a', 'c', 'b']).map(x => x.k).join(''), ' + '); a.deepStrictEqual(mapRange('@@ -2,0 +3,2 @@\n', 3, 4), { from: 5, to: 6 }); a.deepStrictEqual(mapRange('@@ -5 +5,3 @@\n', 4, 6), { from: 4, to: 8 });
});
test('a large file is checked quickly', async () => {
  const { c, name, write, commit } = await start(); const big = Array.from({ length: 30000 }, (_, i) => `\tcall_${i % 977}(x${i}, ${i * 7});`); write(big.join('\n')); commit('big'); const l = await c.link(name, 'mm/a.c', 20000, 20199);
  big[20050] = '\tother();'; big.splice(5, 0, 'x', 'y'); write(big.join('\n')); for (const commit of [l.commit, '']) { const t = Date.now(), r = await c.check({ ...l, commit }); a.deepStrictEqual([r.state, r.from, r.to], ['changed', 20002, 20201]); a.ok(Date.now() - t < 4000, String(Date.now() - t)); }
});
