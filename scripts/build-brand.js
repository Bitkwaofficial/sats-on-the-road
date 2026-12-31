// Render every web size from the same approved social profile artwork.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src', 'profile-logo.png');

async function buildBrand() {
  const logo = sharp(source);
  const { width, height, isOpaque } = { ...await logo.metadata(), ...await logo.stats() };
  if (width !== height || width < 512 || !isOpaque) throw Error('Expected an opaque square profile logo, at least 512 px.');
  const sizes = [16, 32, 48, 180, 192, 256, 512];
  const icons = new Map();
  for (const size of sizes) {
    const png = await logo.clone().resize(size, size).removeAlpha().png({compressionLevel: 9}).toBuffer();
    icons.set(size, png);
    const name = size === 256 ? 'sotr-logo' : size === 180 ? 'apple-touch-icon' : 'favicon-' + size;
    fs.writeFileSync(path.join(root, 'assets', name + '.png'), png);
  }

  // The conventional root favicon contains PNG frames for common browser sizes.
  const frames = [16, 32, 48];
  const header = Buffer.alloc(6 + frames.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  const images = frames.map((size, index) => {
    const png = icons.get(size);
    const entry = 6 + index * 16;
    header[entry] = header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(24, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
    return png;
  });
  fs.writeFileSync(path.join(root, 'favicon.ico'), Buffer.concat([header, ...images]));
}

module.exports = buildBrand;
