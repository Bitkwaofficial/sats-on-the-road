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

test('pages use the new icons and the same site logo for branding and organization metadata', () => {
  for (const file of [...pages.map(p => p.out), 'wall.html', 'wall-admin.html']) {
    const html = read(file).toString();
    for (const size of sizes) assert(html.includes('/assets/favicon-' + size + '.png?v=rounded-map'), file);
    assert(html.includes('/assets/apple-touch-icon.png?v=rounded-map'), file);
    if (file === 'wall-admin.html') continue;
    const count = file === 'wall.html' ? 1 : ['index.html', 'join.html'].includes(file) ? 3 : 2;
    assert.equal(html.split('src="' + logo + '"').length - 1, count, file);
    if (file !== 'wall.html') assert(html.includes('"logo": "https://satsontheroad.africa' + logo + '"'), file);
  }
});

test('the site logo retains the original symbol and transparent surround', async () => {
  const expected = await sharp(read('src/profile-logo.png')).resize(256, 256).ensureAlpha().raw().toBuffer();
  for (const file of ['assets/sotr-logo.png', logo]) {
    const data = await sharp(read(file)).ensureAlpha().raw().toBuffer();
    assert.equal(data.length, 256 * 256 * 4);
    assert.equal(data[128 * 4 + 3], 0, file);
    for (let i = 0; i < data.length; i += 4) {
      assert.equal(data[i + 3], expected[i + 3]);
      // Transparent pixels can carry different RGB values in lossless WebP.
      if (data[i + 3]) assert.equal(data.readUInt32LE(i), expected.readUInt32LE(i));
    }
  }
});

test('icons have clear corners, ink-black edges and a centred close-up of the symbol', async () => {
  for (const size of [...sizes, 180]) {
    const file = size === 180 ? 'assets/apple-touch-icon.png' : 'assets/favicon-' + size + '.png';
    const { data, info } = await sharp(read(file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert.deepEqual([info.width, info.height], [size, size]);
    for (const x of [0, size - 1]) for (const y of [0, size - 1]) {
      assert.equal(data[(y * size + x) * 4 + 3], 0, file);
    }
    const top = (size + size / 2) * 4;
    assert.deepEqual([...data.subarray(top, top + 4)], [13, 13, 13, 255]);
    const gold = x => data.some((v, i) => i % (size * 4) === x * 4 && v > 140);
    const inset = Math.ceil(size * 0.045);
    assert(gold(inset) && gold(size - 1 - inset), file);
  }
});

test('the ICO embeds the rounded PNGs at all three tab sizes', () => {
  const ico = read('favicon.ico');
  assert.equal(ico.readUInt16LE(4), 3);
  for (const [i, size] of [16, 32, 48].entries()) {
    const entry = 6 + 16 * i;
    assert.equal(ico.readUInt16LE(entry + 6), 32);
    const offset = ico.readUInt32LE(entry + 12);
    const bytes = ico.readUInt32LE(entry + 8);
    assert(ico.subarray(offset, offset + bytes).equals(read('assets/favicon-' + size + '.png')));
  }
});
