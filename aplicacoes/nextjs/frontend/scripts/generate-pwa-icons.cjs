const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'public', 'pwa');
const symbol = fs.readFileSync(path.join(root, 'public', 'assets', 'asset_00.svg'), 'utf8');
const paths = symbol.match(/<g[\s\S]*<\/g>/)?.[0];

if (!paths) throw new Error('Símbolo da marca não encontrado.');
fs.mkdirSync(output, {recursive: true});

async function writeIcon(file, size, symbolSize) {
  const inset = (size - symbolSize) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#10233f"/><svg x="${inset}" y="${inset}" width="${symbolSize}" height="${symbolSize}" viewBox="0 0 100 100">${paths}</svg></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(output, file));
}

Promise.all([
  writeIcon('icon-192.png', 192, 132),
  writeIcon('icon-512.png', 512, 352),
  writeIcon('icon-maskable-512.png', 512, 288),
  writeIcon('apple-touch-icon.png', 180, 124),
]).catch(error => { console.error(error); process.exitCode = 1; });
