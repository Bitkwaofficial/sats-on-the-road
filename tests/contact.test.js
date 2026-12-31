const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pages } = require('../src/pages.json');
const { email, profiles } = require('../src/contact.json');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('public pages link to the official SOTR profiles and inbox', () => {
  const urls = profiles.map(p => p.url);
  assert.equal(email, 'sotrglobal@gmail.com');
  assert.deepEqual(urls, [
    'https://x.com/SatsOnTheRoad',
    'https://www.facebook.com/SatsOnTheRoad/',
    'https://www.youtube.com/@SatsOnTheRoad',
    'https://www.linkedin.com/company/satsontheroad/'
  ]);
  for (const file of [...pages.map(p => p.out), 'wall.html']) {
    const html = read(file);
    assert.doesNotMatch(html, /instagram\.com|tiktok\.com|@bitkwa\.org|x\.com\/bitkwaofficial|\{\{[A-Z_]+\}\}/i, file);
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)[0];
    assert.equal(footer.split("An Initiative of The Vantage54").length, 2, file);
    assert(footer.includes(`href="mailto:${email}"`), file);
    for (const url of urls) assert(footer.includes(`href="${url}"`), file);
    if (file === 'wall.html') continue;
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const org = schema['@graph'].find(item => item['@type'] === 'Organization');
    assert.equal(org.email, email, file);
    assert.deepEqual(org.sameAs, urls, file);
  }
});

test('direct contact channels and bilingual form fallbacks use the project inbox', () => {
  const channels = read('contact.html').match(/<ul class="channels">[\s\S]*?<\/ul>/)[0];
  for (const profile of profiles) assert(channels.includes(`href="${profile.url}"`));
  assert(channels.includes(`href="mailto:${email}"`));
  for (const file of ['app.js', 'nigeria.js']) {
    assert.equal(read(file).split(email).length - 1, 2, file);
  }
});
