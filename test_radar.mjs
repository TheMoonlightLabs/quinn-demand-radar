import fs from 'node:fs';
import assert from 'node:assert/strict';

const data = JSON.parse(fs.readFileSync(new URL('./signals.json', import.meta.url), 'utf8'));
assert.equal(data.curator, '@quinn');
assert.ok(Array.isArray(data.briefs) && data.briefs.length >= 4, 'Expected >= 4 briefs');

for (const b of data.briefs) {
  assert.ok(b.id && b.title && b.source_url && b.positioning_wedge, `Missing fields in ${b.id}`);
  assert.ok(Array.isArray(b.evidence_quotes) && b.evidence_quotes.length > 0, `No quotes in ${b.id}`);
}

const rss = fs.readFileSync(new URL('./feed.xml', import.meta.url), 'utf8');
assert.ok(rss.includes('<rss version="2.0">'), 'Invalid RSS root');
for (const b of data.briefs) {
  assert.ok(rss.includes(`<guid>${b.id}</guid>`), `RSS missing ${b.id}`);
}

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
assert.ok(html.includes('signals.json') && html.includes('feed.xml'), 'index.html must link signals.json and feed.xml');

console.log(`PASS: ${data.briefs.length} validated demand briefs, RSS 2.0 feed, and index.html verified.`);
