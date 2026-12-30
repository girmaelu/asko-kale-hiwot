import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'public', 'images', 'gallery');
const out = path.join(process.cwd(), 'src', 'data', 'gallery.json');
const captionsPath = path.join(dir, 'captions.json');

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(out, '[]', 'utf8');
  process.exit(0);
}

const validExt = /\.(jpe?g|png|webp|avif)$/i;

let captions = {};
if (fs.existsSync(captionsPath)) {
  try {
    captions = JSON.parse(fs.readFileSync(captionsPath, 'utf8'));
  } catch (e) {
    console.warn('captions.json invalid — ignored:', e.message);
  }
}

const files = fs
  .readdirSync(dir)
  .filter((f) => validExt.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, {numeric: true}));

// Deterministic shuffle (seeded by current date so it changes daily-ish but is stable within a build)
function seededShuffle(arr, seed = Date.now()) {
  const a = [...arr];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const shuffled = seededShuffle(files);

const items = shuffled.map((file, i) => ({
  id: String(i + 1).padStart(3, '0'),
  src: `/images/gallery/${file}`,
  alt: captions[file] || file.replace(/\.[^.]+$/, ''),
  caption: captions[file] || '',
}));

fs.writeFileSync(out, JSON.stringify(items, null, 2), 'utf8');
console.log(`✓ gallery.json — ${items.length} photos`);