import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = async (relativePath) =>
  JSON.parse(await readFile(new URL(`../${relativePath}`, import.meta.url), 'utf8'));

const catalog = await readJson('prompts/catalog.json');
const candidates = await readJson('sources/candidates.json');
const schema = await readJson('schema/prompt.schema.json');

assert.equal(catalog.version, 1, 'catalog version must be 1');
assert.equal(catalog.model, 'Wan 3.0', 'catalog model must be Wan 3.0');
assert.equal(catalog.releaseStatus, 'live', 'releaseStatus must be live');
assert.ok(Array.isArray(catalog.prompts) && catalog.prompts.length >= 5, 'catalog must have at least 5 verified prompts');

const promptSlugs = new Set();
for (const entry of catalog.prompts) {
  assert.match(entry.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.equal(promptSlugs.has(entry.slug), false, `duplicate prompt slug: ${entry.slug}`);
  promptSlugs.add(entry.slug);
  assert.ok(['wan-3.0', 'wan-3.0-prime'].includes(entry.modelVariant), `${entry.slug}: invalid modelVariant`);
  assert.ok(entry.title?.en && entry.title?.zh, `${entry.slug}: bilingual title required`);
  assert.ok(entry.description?.en && entry.description?.zh, `${entry.slug}: bilingual description required`);
  assert.ok(entry.prompt?.length >= 80, `${entry.slug}: prompt too short`);
  assert.match(entry.media.video, /^https:\/\/cdn\.beatapi\.io\//, `${entry.slug}: video must be on cdn.beatapi.io`);
  assert.match(entry.media.thumbnail, /^https:\/\/cdn\.beatapi\.io\//, `${entry.slug}: thumbnail must be on cdn.beatapi.io`);
  assert.match(entry.media.videoSha256, /^[a-f0-9]{64}$/, `${entry.slug}: invalid videoSha256`);
  await access(new URL(`../${entry.media.localPreview.replace(/^\.\//, '')}`, import.meta.url));
  if (entry.media.localReferencePreview) {
    await access(new URL(`../${entry.media.localReferencePreview.replace(/^\.\//, '')}`, import.meta.url));
  }
  await access(new URL(`../prompts/cases/${entry.slug}.md`, import.meta.url));
}

const caseFiles = (await readdir(new URL('../prompts/cases', import.meta.url))).filter((f) => f.endsWith('.md'));
assert.equal(caseFiles.length, catalog.prompts.length, 'prompts/cases count must match catalog.prompts');

assert.equal(candidates.version, 1, 'candidate ledger version must be 1');
assert.equal(candidates.model, 'Wan 3.0', 'candidate model must be Wan 3.0');
assert.ok(Array.isArray(candidates.candidates), 'candidates must be an array');

const candidateSlugs = new Set();
for (const candidate of candidates.candidates) {
  assert.match(candidate.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.equal(candidateSlugs.has(candidate.slug), false, `duplicate candidate: ${candidate.slug}`);
  candidateSlugs.add(candidate.slug);
  assert.match(candidate.sourceUrl, /^https:\/\//, `${candidate.slug}: source URL required`);
  assert.match(candidate.authorHandle, /^@/, `${candidate.slug}: author handle required`);
  assert.equal(candidate.outputStatus, 'candidate-unverified', `${candidate.slug}: must stay candidate-unverified`);
  assert.ok(candidate.notes?.length >= 40, `${candidate.slug}: evidence notes are too thin`);
}

assert.equal(schema.title, 'Wan 3.0 prompt entry', 'prompt schema title changed unexpectedly');
assert.ok(schema.required.includes('modelEvidenceUrls'), 'model evidence must be required');

const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
const readmeZh = await readFile(new URL('../README.zh-CN.md', import.meta.url), 'utf8');
for (const source of [readme, readmeZh]) {
  assert.ok(source.includes('./assets/readme-hero.webp'), 'README cover is required');
  assert.ok(source.includes('<table>'), 'README must render HTML card grid');
}
await access(new URL('../assets/readme-hero.webp', import.meta.url));

// Strict hostname & BeatAPI route allowlist across all markdown and JSON files
const allowedHosts = new Set([
  'beatapi.io',
  'cdn.beatapi.io',
  'api.beatapi.io',
  'github.com',
  'x.com',
  'json-schema.org',
  'www.alibabacloud.com',
]);
const allowedBeatapiPaths = new Set([
  '/docs/api-reference/video-api/wan-3-0',
  '/docs/api-reference/video-api/wan-3-0-prime',
  '/wan-3-0-api',
  '/zh/wan-3-0-api',
  '/wan-3-0-prime-api',
  '/zh/wan-3-0-prime-api',
  '/pricing',
  '/zh/pricing',
]);
const textsToScan = [
  ['README.md', readme],
  ['README.zh-CN.md', readmeZh],
  ['prompts/catalog.json', JSON.stringify(catalog)],
  ['sources/candidates.json', JSON.stringify(candidates)],
  ['prompts/README.md', await readFile(new URL('../prompts/README.md', import.meta.url), 'utf8')],
];
for (const entry of catalog.prompts) {
  textsToScan.push([
    `prompts/cases/${entry.slug}.md`,
    await readFile(new URL(`../prompts/cases/${entry.slug}.md`, import.meta.url), 'utf8'),
  ]);
}
for (const [name, content] of textsToScan) {
  for (const match of content.matchAll(/https:\/\/[^\s"'<>)\]]+/g)) {
    const parsed = new URL(match[0]);
    assert.ok(allowedHosts.has(parsed.hostname), `Disallowed external host ${parsed.hostname} in ${name}`);
    if (parsed.hostname === 'beatapi.io') {
      assert.ok(allowedBeatapiPaths.has(parsed.pathname), `Unverified beatapi.io route ${parsed.pathname} in ${name}`);
    }
  }
}

execFileSync(process.execPath, ['scripts/build-readme.mjs', '--check'], { cwd: root, stdio: 'pipe' });

console.log(
  `Validated ${catalog.prompts.length} verified Wan 3.0 / Wan 3.0 Prime cases and ${candidates.candidates.length} candidate leads.`
);
