import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const readJson = async (relativePath) =>
  JSON.parse(await readFile(new URL(`../${relativePath}`, import.meta.url), 'utf8'));

const catalog = await readJson('prompts/catalog.json');
const candidates = await readJson('sources/candidates.json');
const schema = await readJson('schema/prompt.schema.json');

assert.equal(catalog.version, 1, 'catalog version must be 1');
assert.equal(catalog.model, 'Wan 3.0', 'catalog model must be Wan 3.0');
assert.equal(
  catalog.releaseStatus,
  'preview-unconfirmed',
  'release status must remain preview-unconfirmed until official evidence exists'
);
assert.ok(Array.isArray(catalog.prompts), 'catalog prompts must be an array');

assert.equal(candidates.version, 1, 'candidate ledger version must be 1');
assert.equal(candidates.model, 'Wan 3.0', 'candidate model must be Wan 3.0');
assert.ok(Array.isArray(candidates.candidates), 'candidates must be an array');

const slugs = new Set();
for (const candidate of candidates.candidates) {
  assert.match(candidate.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.equal(slugs.has(candidate.slug), false, `duplicate candidate: ${candidate.slug}`);
  slugs.add(candidate.slug);
  assert.match(candidate.sourceUrl, /^https:\/\//, `${candidate.slug}: source URL required`);
  assert.match(candidate.authorHandle, /^@/, `${candidate.slug}: author handle required`);
  assert.equal(
    candidate.outputStatus,
    'candidate-unverified',
    `${candidate.slug}: unreviewed source must stay candidate-unverified`
  );
  assert.ok(candidate.notes?.length >= 40, `${candidate.slug}: evidence notes are too thin`);
}

assert.equal(schema.title, 'Wan 3.0 prompt entry', 'prompt schema title changed unexpectedly');
assert.ok(schema.required.includes('modelEvidenceUrls'), 'model evidence must be required');

const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
const readmeZh = await readFile(new URL('../README.zh-CN.md', import.meta.url), 'utf8');
for (const source of [readme, readmeZh]) {
  assert.ok(source.includes('./assets/readme-hero.webp'), 'README cover is required');
}
await access(new URL('../assets/readme-hero.webp', import.meta.url));

console.log(
  `Validated the empty Wan 3.0 catalog and ${candidates.candidates.length} unverified candidates.`
);
