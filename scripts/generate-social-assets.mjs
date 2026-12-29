import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import * as fontkit from 'fontkit';

const outfit = fontkit.openSync('node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2');
function textPaths(text, x, y, size, weight, color = '#fff') {
  const font = outfit.getVariation({ wght: weight });
  const run = font.layout(text);
  const scale = size / font.unitsPerEm;
  let cursor = 0;
  const paths = run.glyphs.map((glyph, index) => {
    const position = run.positions[index];
    const path = `<path transform="translate(${cursor + position.xOffset} ${position.yOffset})" d="${glyph.path.toSVG()}"/>`;
    cursor += position.xAdvance;
    return path;
  }).join('');
  return `<g fill="${color}" transform="translate(${x} ${y}) scale(${scale} ${-scale})">${paths}</g>`;
}

const logo = await readFile('static/logos/abw-white.svg');
const logoMarkup = logo.toString().replace(/^<svg[^>]*>/, '<svg x="7" y="19" width="50" height="26" viewBox="0 0 200 92.147">');
const cardLogo = logo.toString().replace(/^<svg[^>]*>/, '<svg x="72" y="65" width="128" height="64" viewBox="0 0 200 92.147">');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0b2c3d"/>
  ${logoMarkup}
</svg>`;
await writeFile('static/favicon.svg', icon);
for (const [name, size] of [['favicon-32.png', 32], ['favicon-96.png', 96], ['apple-touch-icon.png', 180]]) {
  await sharp(Buffer.from(icon)).resize(size, size).png().toFile(`static/${name}`);
}

const iconSizes = [16, 32, 48, 96];
const iconImages = await Promise.all(iconSizes.map((size) =>
  sharp(Buffer.from(icon)).resize(size, size).png().toBuffer()
));
const icoHeader = Buffer.alloc(6 + 16 * iconSizes.length);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(iconSizes.length, 4);
let iconOffset = icoHeader.length;
iconImages.forEach((image, index) => {
  const entry = 6 + index * 16;
  icoHeader[entry] = iconSizes[index];
  icoHeader[entry + 1] = iconSizes[index];
  icoHeader.writeUInt16LE(1, entry + 4);
  icoHeader.writeUInt16LE(32, entry + 6);
  icoHeader.writeUInt32LE(image.length, entry + 8);
  icoHeader.writeUInt32LE(iconOffset, entry + 12);
  iconOffset += image.length;
});
await writeFile('static/favicon.ico', Buffer.concat([icoHeader, ...iconImages]));

function socialCard(role, subtitle) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0b2c3d"/><stop offset=".55" stop-color="#174d75"/><stop offset="1" stop-color="#345c75"/></linearGradient>
    <linearGradient id="accent"><stop stop-color="#1463e8"/><stop offset="1" stop-color="#40b3ff"/></linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="2"/></pattern>
  </defs>
  <path fill="url(#bg)" d="M0 0h1200v630H0z"/>
  <path fill="url(#grid)" d="M0 0h1200v630H0z"/>
  <g transform="translate(850 145)" fill="none">
    <path d="M0 70 190 0l105 78-190 72z" fill="#1463e8" fill-opacity=".2" stroke="#40b3ff" stroke-opacity=".8" stroke-width="2"/>
    <path d="M0 120 190 50l105 78-190 72z" fill="#174d75" fill-opacity=".65" stroke="#40b3ff" stroke-opacity=".65" stroke-width="2"/>
    <path d="M0 170 190 100l105 78-190 72z" fill="#174d75" fill-opacity=".8" stroke="#40b3ff" stroke-opacity=".5" stroke-width="2"/>
    <path d="M0 220 190 150l105 78-190 72z" fill="#174d75" fill-opacity=".9" stroke="#40b3ff" stroke-opacity=".4" stroke-width="2"/>
    <circle cx="190" cy="0" r="5" fill="#dff6ff"/>
  </g>
  ${cardLogo}
  ${textPaths('Adhitya Bagus', 72, 253, 64, 700)}
  ${textPaths('Wicaksono', 72, 327, 64, 700)}
  ${textPaths(role, 74, 390, 28, 500, '#dff6ff')}
  ${textPaths(subtitle, 74, 438, 22, 400, '#dff6ff')}
  ${textPaths('adhityabaguswicaksono.github.io', 74, 557, 19, 500, '#dff6ff')}
  <rect x="0" y="622" width="1200" height="8" fill="url(#accent)"/>
</svg>`;
}

for (const [file, role, subtitle] of [
  ['og-portfolio.png', 'Front End Web Developer & UI/UX Designer', 'Responsive interfaces · UI/UX Design · UX Research'],
  ['og-portfolio-id.png', 'Pengembang Web Front End & Desainer UI/UX', 'Antarmuka responsif · Desain UI/UX · Riset UX']
]) {
  await sharp(Buffer.from(socialCard(role, subtitle))).png().toFile(`static/${file}`);
}
