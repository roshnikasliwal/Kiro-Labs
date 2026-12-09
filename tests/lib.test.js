const test = require('node:test');
const assert = require('node:assert');
const L = require('../docs/assets/lib.js');

const md = `# Title

Some **bold** and \`code\` and [link](https://x.y).

::: track-ide
IDE only
- [ ] ide check
:::

::: track-cli
CLI only
:::

- [ ] common check
`;

test('renders headings, inline, escaping and code fences', () => {
  const h = L.renderMarkdown('# Hi <b>\n\n```sh\necho "<x>"\n```\n\n**b** `c`', {});
  assert.match(h, /<h1 id="hi-b">Hi &lt;b&gt;<\/h1>/);
  assert.match(h, /<pre><code class="lang-sh">echo &quot;&lt;x&gt;&quot;<\/code><\/pre>/);
  assert.match(h, /<strong>b<\/strong> <code>c<\/code>/);
});

test('blocks javascript: links', () => {
  assert.match(L.renderMarkdown('[a](javascript:alert(1))', {}), /href="#"/);
});

test('shows only the selected track', () => {
  const ide = L.renderMarkdown(md, { track: 'ide' });
  assert.match(ide, /IDE only/);
  assert.doesNotMatch(ide, /CLI only/);
  const cli = L.renderMarkdown(md, { track: 'cli' });
  assert.match(cli, /CLI only/);
  assert.doesNotMatch(cli, /IDE only/);
});

test('checkpoint indices are stable across tracks', () => {
  assert.match(L.renderMarkdown(md, { track: 'ide' }), /data-check="1"/);
  assert.match(L.renderMarkdown(md, { track: 'cli' }), /data-check="1"/);
});

test('filterTracks removes markers and other tracks', () => {
  const f = L.filterTracks(md, 'cli');
  assert.doesNotMatch(f, /:::/);
  assert.match(f, /CLI only/);
  assert.doesNotMatch(f, /IDE only/);
});

test('progress and path calculation', () => {
  let p = L.emptyProgress();
  p = L.setLabDone(p, 'a', true);
  p = L.setCheck(p, 'b', 0, true);
  assert.strictEqual(L.getLab(p, 'a').done, true);
  assert.strictEqual(L.getLab(p, 'b').checks[0], true);
  p = L.setCheck(p, 'b', 0, false);
  assert.deepStrictEqual(L.getLab(p, 'b').checks, {});
  assert.deepStrictEqual(L.pathProgress({ labs: ['a', 'b'] }, p), { done: 1, total: 2, percent: 50 });
  assert.deepStrictEqual(L.pathProgress({ labs: [] }, p), { done: 0, total: 0, percent: 0 });
});

test('computeStats', () => {
  const s = L.computeStats({ tracks: [{}, {}, {}, {}], paths: [{}, {}], labs: [{ minutes: 30 }, { minutes: 45 }, { minutes: 15 }] });
  assert.deepStrictEqual(s, { labs: 3, paths: 2, hours: 1.5, tracks: 4 });
});

test('weekStart returns the Monday of the week', () => {
  assert.strictEqual(L.weekStart('2026-10-01'), '2026-09-28');
  assert.strictEqual(L.weekStart('2026-10-04'), '2026-09-28');
  assert.strictEqual(L.weekStart('2026-10-05'), '2026-10-05');
});

test('groupPosts groups by month then week, sorted', () => {
  const g = L.groupPosts([
    { id: 'c', date: '2026-10-05' }, { id: 'a', date: '2026-09-30' },
    { id: 'b', date: '2026-10-01' }
  ]);
  assert.deepStrictEqual(g.map((m) => m.month), ['2026-09', '2026-10']);
  assert.deepStrictEqual(g[1].weeks.map((w) => [w.week, w.posts.map((p) => p.id)]),
    [['2026-09-28', ['b']], ['2026-10-05', ['c']]]);
});
