const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { pages } = require('../src/pages.json');
const manifest = require('../src/image-manifest.json');
const read = name => fs.readFileSync(path.join(__dirname, '..', name));
const logo = manifest['assets/sotr-logo.png'].src;
const sizes = [16, 32, 48, 192, 512];

test('every page links the current icons and every public header uses the square logo', () => {
  for (const file of [...pages.map(p => p.out), 'wall.html', 'wall-admin.html']) {
    const html = read(file).toString();
    for (const size of sizes) assert(html.includes('/assets/favicon-' + size + '.png?v=gold-map'), file);
    assert(html.includes('/assets/apple-touch-icon.png?v=gold-map'), file);
    if (file === 'wall-admin.html') continue;
    const count = file === 'wall.html' ? 1 : ['index.html', 'join.html'].includes(file) ? 3 : 2;
    assert.equal(html.split('src="' + logo + '"').length - 1, count, file);
  }
});

test('the live logo and all icon sizes match the social artwork pixel for pixel after scaling', async () => {
  const source = read('src/profile-logo.png');
  for (const size of [...sizes, 180, 256]) {
    const file = size === 256 ? logo : size === 180 ? 'assets/apple-touch-icon.png' : 'assets/favicon-' + size + '.png';
    const actual = await sharp(read(file)).ensureAlpha().raw().toBuffer();
    const expected = await sharp(source).resize(size, size).ensureAlpha().raw().toBuffer();
    assert(actual.equals(expected), file);
  }
  const ico = read('favicon.ico');
  assert.equal(ico.readUInt16LE(4), 3);
  for (const [i, size] of [16, 32, 48].entries()) {
    const entry = 6 + 16 * i;
    const offset = ico.readUInt32LE(entry + 12);
    const bytes = ico.readUInt32LE(entry + 8);
    assert(ico.subarray(offset, offset + bytes).equals(read('assets/favicon-' + size + '.png')));
  }
});
