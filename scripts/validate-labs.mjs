import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'data');
const data = JSON.parse(readFileSync(join(root, 'labs.json'), 'utf8'));
const errors = [];
const required = ['Checkpoint', 'Clean up', 'Troubleshooting'];
const ids = new Set();

for (const lab of data.labs) {
  if (ids.has(lab.id)) errors.push(`duplicate lab id ${lab.id}`);
  ids.add(lab.id);
  const file = join(root, 'labs', `${lab.id}.md`);
  if (!existsSync(file)) { errors.push(`missing markdown for ${lab.id}`); continue; }
  const md = readFileSync(file, 'utf8');
  const headings = md.split('\n').map((l) => /^#{1,6}\s+(.*?)\s*$/.exec(l)).filter(Boolean).map((m) => m[1]);
  for (const h of required) if (!headings.includes(h)) errors.push(`${lab.id}: missing heading "${h}"`);
  if (md.includes('\u2014')) errors.push(`${lab.id}: contains an em dash`);
  const trackIds = new Set(data.tracks.map((t) => t.id));
  for (const m of md.matchAll(/^:::\s*track-([\w-]+)\s*$/gm)) {
    if (!trackIds.has(m[1])) errors.push(`${lab.id}: unknown track ${m[1]}`);
  }
}
for (const p of data.paths) {
  for (const id of p.labs) if (!ids.has(id)) errors.push(`path ${p.id}: unknown lab ${id}`);
}
if (readFileSync(join(root, 'labs.json'), 'utf8').includes('\u2014')) errors.push('labs.json contains an em dash');

// Posts: one per day from 2026-10-01 to 2027-04-30, so every full week has 7.
const postsFile = join(root, 'posts.json');
const postsRaw = readFileSync(postsFile, 'utf8');
if (postsRaw.includes('\u2014')) errors.push('posts.json contains an em dash');
const posts = JSON.parse(postsRaw).posts;
const postIds = new Set();
const perDay = new Map();
for (const p of posts) {
  if (postIds.has(p.id)) errors.push(`duplicate post id ${p.id}`);
  postIds.add(p.id);
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(p.date) && new Date(p.date + 'T00:00:00Z').toISOString().slice(0, 10) === p.date;
  if (!valid) { errors.push(`post ${p.id}: invalid date ${p.date}`); continue; }
  if (p.date < '2026-10-01' || p.date > '2027-04-30') errors.push(`post ${p.id}: date ${p.date} outside range`);
  perDay.set(p.date, (perDay.get(p.date) || 0) + 1);
  const pf = join(root, 'posts', `${p.id}.md`);
  if (!existsSync(pf)) errors.push(`missing markdown for post ${p.id}`);
  else if (readFileSync(pf, 'utf8').includes('\u2014')) errors.push(`post ${p.id}: contains an em dash`);
}
for (let t = Date.UTC(2026, 9, 1); t <= Date.UTC(2027, 3, 30); t += 864e5) {
  const day = new Date(t).toISOString().slice(0, 10);
  if (perDay.get(day) !== 1) errors.push(`expected exactly 1 post on ${day}, found ${perDay.get(day) || 0}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${data.labs.length} labs, ${data.paths.length} paths, ${data.tracks.length} tracks, ${posts.length} posts`);
