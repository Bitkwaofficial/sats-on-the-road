// Use the shared social avatar on pages and the close-up symbol for small favicons.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src', 'profile-logo.png');

async function buildBrand() {
  const symbol = fs.readFileSync(source);
  const logo = sharp(symbol);
  const { width, height } = await logo.metadata();
  if (width !== 512 || height !== 512 || (await logo.stats()).isOpaque) {
    throw Error('Expected the 512 px transparent Africa and Bitcoin symbol.');
  }
  await sharp(path.join(root, 'src', 'social-profile.png')).resize(256, 256).png({compressionLevel: 9}).toFile(path.join(root, 'assets', 'sotr-logo.png'));

  // The original mark spans x=44..494 and y=52..465. The 480-unit frame
  // centres its visible bounds, keeping the entire coin and island inside.
  const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
      width="960" height="960" viewBox="0 0 480 480">
    <rect width="480" height="480" rx="108" fill="#0D0D0D"/>
    <image x="-29.5" y="-19" width="512" height="512"
           xlink:href="data:image/png;base64,${symbol.toString('base64')}"/>
  </svg>`);
  const favicon = sharp(tile);
  const sizes = [16, 32, 48, 180, 192, 512];
  const icons = new Map();
  for (const size of sizes) {
    const png = await favicon.clone().resize(size, size).png({compressionLevel: 9}).toBuffer();
    icons.set(size, png);
    const name = size === 180 ? 'apple-touch-icon' : 'favicon-' + size;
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
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
    return png;
  });
  fs.writeFileSync(path.join(root, 'favicon.ico'), Buffer.concat([header, ...images]));
}

module.exports = buildBrand;
