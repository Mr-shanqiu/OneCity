// Optional smoke test. Run with Node 18+ from the repository root.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path) => readFileSync(path, 'utf8');
const { city, harbor } = vm.runInNewContext(
  read('city.js') + '\n' + read('harbor.js') + '\n;({city,harbor})',
);
new vm.Script(read('app.js'));
const ids = ['profile', 'creations', 'arsenal', 'journal', 'contact'];
assert.deepEqual(Object.keys(city.places).sort(), ids.sort());
assert.ok(city.id && city.name && city.title && city.role && city.letter[0]);
assert.ok(['day', 'dusk', 'night'].includes(city.time));
for (const id of ids) {
  assert.ok(city.places[id].length === 2 && city.places[id].every(Boolean));
  assert.ok(harbor.portrait(id).includes('<svg'));
}
function checkLink(url) {
  assert.ok(url && (/^(https?:\/\/|mailto:)/.test(url) || existsSync(url)), 'Check link: ' + url);
}
for (const entry of [...city.projects, ...city.posts]) {
  assert.ok(entry.title && entry.body?.length && Array.isArray(entry.body));
  if (entry.url) checkLink(entry.url);
}
for (const entry of [...city.contacts, ...city.tools]) checkLink(entry.url);
if (city.resume?.url) checkLink(city.resume.url);
else if (city.resume)
  assert.ok(
    city.resume.summary && Array.isArray(city.resume.history) && Array.isArray(city.resume.skills),
  );
for (const [width, height] of [
  [320, 590],
  [390, 844],
  [768, 1024],
  [1360, 820],
  [1920, 1080],
]) {
  const layout = harbor.layout(width, height);
  const svg = harbor.render(width, height, layout);
  assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
  for (const [x, y] of Object.values(layout)) {
    assert.ok(x > 48 && x < width - 48 && y > 80 && y < height - 65);
  }
}
for (const [, file] of read('index.html').matchAll(/(?:href|src)="([^"#]+)"/g)) checkLink(file);
console.log('OneCity OK — configuration, local files, five buildings and five viewport sizes');
