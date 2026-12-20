import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const ids = new Set();
const catalogs = [];
for (const dir of readdirSync('.', { withFileTypes: true })) {
  const slug = dir.name;
  if (!dir.isDirectory() || slug.startsWith('.') || slug === 'node_modules') continue;
  assert.match(slug, /^[a-z0-9][a-z0-9-]{0,79}$/);
  const files = readdirSync(slug).sort();
  const detail = files.includes('metadata.json') ? read(`${slug}/metadata.json`) : {};
  if (files.includes('metadata.json')) assert.equal(detail.schemaVersion, 1, slug);
  const languages = {};
  for (const file of files) {
    if (file === 'metadata.json' || !file.endsWith('.json')) continue;
    const path = `${slug}/${file}`;
    const { schemaVersion, metadata, questions } = read(path);
    assert.equal(schemaVersion, 1, path);
    const { name, language } = metadata;
    assert.equal(`${language}.json`, file, path);
    assert.equal(Intl.getCanonicalLocales(language)[0], language, path);
    assert.ok(name.trim() && Array.isArray(questions) && questions.length, path);
    for (const { id, items } of questions) {
      assert.match(id, /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/, path);
      assert.ok(!ids.has(id), `${path}: duplicate ${id}`);
      ids.add(id);
      assert.equal(items.length, 10, `${path}: ${id}`);
    }
    languages[language] = { name, count: questions.length };
  }
  assert.ok(Object.keys(languages).length, `No editions in ${slug}`);
  catalogs.push({ slug, languages, icon: detail.icon, tags: detail.tags });
}
assert.ok(catalogs.length, 'Run from the repository root.');
const data = { schemaVersion: 1, name: 'Dumb-9 Tech', catalogs };
writeFileSync('index.json', JSON.stringify(data, null, 2) + '\n');
console.log(`${catalogs.length} catalogs, ${ids.size} cards`);
