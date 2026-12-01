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

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${data.labs.length} labs, ${data.paths.length} paths, ${data.tracks.length} tracks`);
