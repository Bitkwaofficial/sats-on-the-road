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
    'https://x.com/satsontheroad',
    'https://www.facebook.com/satsontheroad/',
    'https://www.youtube.com/@satsontheroad',
    'https://www.linkedin.com/company/satsontheroad/'
  ]);
  assert(profiles.every(p => p.label === '@satsontheroad'));
  for (const file of [...pages.map(p => p.out), 'wall.html']) {
    const html = read(file);
    assert(html.includes('name="twitter:site" content="@satsontheroad"'), file);
    assert.doesNotMatch(html, /instagram\.com|tiktok\.com|bitcoin kwara|audiomack|\{\{[A-Z_]+\}\}/i, file);
    if (file !== 'fuel.html') assert.doesNotMatch(html, /blink\.sv|bc1qlv474|sotr-qr/);
    for (const [, address] of html.matchAll(/mailto:([^"?]+)/g)) assert.equal(address,email);
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)[0];
    assert.equal(footer.split("An Initiative of The Vantage54").length, 2, file);
    assert(footer.includes(`href="mailto:${email}"`), file);
    for (const p of profiles) assert(footer.includes('aria-label="'+p.name+'"'));
    assert.doesNotMatch(footer, /<\/svg>[^<]+<\/a>/);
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
  assert.doesNotMatch(channels, />@satsontheroad</);
  for (const profile of profiles) assert(channels.includes(`href="${profile.url}"`));
  assert(channels.includes(`href="mailto:${email}"`));
  for (const file of ['app.js', 'nigeria.js', 'waitlist.js']) {
    assert.equal(read(file).split(email).length - 1, 2, file);
  }
});

test('contact, city visits and wall fallback use the same Formspree form', () => {
  const endpoint = 'https://formspree.io/f/xjgqdokd';
  for (const file of ['contact.html', 'countries/nigeria.html', 'wall.html', 'nigeria.js', 'api/wall/submit.js']) {
    assert.deepEqual(read(file).match(/https:\/\/formspree\.io\/f\/[a-z0-9]+/gi), [endpoint], file);
  }
});

test('share links credit the project and the fundraiser has a direct contact option', () => {
  for (const file of ['share.js', 'waitlist.js']) assert(read(file).includes('via=satsontheroad&'), file);
  const fuel = read('fuel.html');
  assert(fuel.includes('https://geyser.fund/project/satsontheroadafrica'));
  assert(fuel.includes('mailto:' + email + '?subject=SOTR%20sponsorship'));
  assert.match(fuel, /src="\/assets\/sotr-qr.jpg\?v=bitkwa1"/);
  assert(fuel.indexOf("Contact us about sponsorship") < fuel.indexOf("cta__qr"));
  assert(fuel.indexOf("cta__qr") < fuel.indexOf("cta__split"));
  assert.match(fuel, /data-copy="bitkwa@blink.sv"/);
  assert.match(fuel, /data-copy="bc1qlv474nsseuleds8n6j0vzv4re5y743hmyd2dar"/);
  assert.doesNotMatch(read('i18n.js'), /bitcoin kwara|audiomack/i);
});
