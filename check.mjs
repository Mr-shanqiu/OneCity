// Optional smoke test. Run with Node 18+ from the repository root.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path) => readFileSync(path, 'utf8');
const { city, sites, outlines, mobileSites } = vm.runInNewContext(
  read('city.js') + '\n' + read('scenes.js') + '\n;({city,sites,outlines,mobileSites})',
);
new vm.Script(read('app.js'));
const ids = ['profile', 'creations', 'arsenal', 'journal', 'contact'];
assert.deepEqual(Object.keys(city.places).sort(), ids.sort());
assert.ok(city.id && city.name && city.title && city.role && city.letter[0]);
assert.ok(['day', 'dusk', 'night'].includes(city.time));
for (const id of ids) {
  assert.ok(city.places[id].length === 2 && city.places[id].every(Boolean));
  checkLink('media/room-' + id + '.webp');
  for (const numbers of [sites[id], mobileSites[id]]) {
    assert.equal(numbers.length, 6);
    assert.ok(numbers.every((v) => v >= 0 && v <= 100));
  }
  const polygon = outlines[id].split(' ');
  assert.ok(polygon.length >= 3);
  for (const point of polygon) {
    const [x, y] = point.split(',').map(Number);
    assert.ok(x >= 0 && x <= 1672 && y >= 0 && y <= 941);
  }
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
for (const [, file] of read('index.html').matchAll(/(?:href|src)="([^"#]+)"/g)) checkLink(file);
console.log('OneCity OK — configuration, local files, six scenes, five polygons and portrait crops');
