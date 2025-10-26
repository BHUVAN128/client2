const Jimp = require('jimp');
const path = require('path');

async function cropCenter(srcPath, outPath, size) {
  const image = await Jimp.read(srcPath);
  const w = image.bitmap.width;
  const h = image.bitmap.height;
  const x = Math.max(0, Math.floor((w - size) / 2));
  const y = Math.max(0, Math.floor((h - size) / 2));
  image.crop(x, y, size, size);
  await image.resize(size, size); // ensure size
  await image.writeAsync(outPath);
  console.log(`Wrote ${outPath}`);
}

(async () => {
  try {
    const base = path.join(__dirname, '..', 'assets', 'images');
    await cropCenter(path.join(base, 'icon.png'), path.join(base, 'icon-512.png'), 512);
    await cropCenter(path.join(base, 'adaptive-icon.png'), path.join(base, 'adaptive-icon-512.png'), 512);
    console.log('Done cropping icons.');
  } catch (e) {
    console.error('Error cropping icons:', e);
    process.exit(1);
  }
})();
