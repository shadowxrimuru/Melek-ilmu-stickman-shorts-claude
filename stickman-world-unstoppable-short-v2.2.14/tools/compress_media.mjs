// Compression candidates for the skill's reference images (v1.18).
// Generates WebP (lossy q80/q85) + palette-PNG candidates at several scales
// into /tmp/compress/ and prints a size table. NOTHING in the skill is
// changed by this script — the author reads the candidates and picks the
// smallest legible one per file by hand (see COMPRESSION-NOTES.md).
// Usage: node tools/compress_media.mjs
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = '/tmp/compress';
fs.mkdirSync(outDir, { recursive: true });

const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.png')) files.push(p); } };
walk(path.join(root, 'example'));
files.sort();

const variants = [
  ['webp-q80-s100', (src, dst) => `python3 -c "from PIL import Image; im=Image.open('${src}'); im.save('${dst}', 'WEBP', quality=80, method=6)"`],
  ['webp-q80-s75', (src, dst) => `python3 -c "from PIL import Image; im=Image.open('${src}'); w,h=im.size; im.resize((w*3//4,h*3//4), Image.LANCZOS).save('${dst}', 'WEBP', quality=80, method=6)"`],
  ['webp-q80-s50', (src, dst) => `python3 -c "from PIL import Image; im=Image.open('${src}'); w,h=im.size; im.resize((w//2,h//2), Image.LANCZOS).save('${dst}', 'WEBP', quality=80, method=6)"`],
  ['webp-q85-s75', (src, dst) => `python3 -c "from PIL import Image; im=Image.open('${src}'); w,h=im.size; im.resize((w*3//4,h*3//4), Image.LANCZOS).save('${dst}', 'WEBP', quality=85, method=6)"`],
  ['png8-s100', (src, dst) => `python3 -c "from PIL import Image; im=Image.open('${src}').convert('RGBA'); bg=Image.new('RGBA', im.size, (255,255,255,255)); a=Image.alpha_composite(bg, im).convert('RGB'); a.quantize(colors=256, method=2).save('${dst}', 'PNG', optimize=True)"`],
];
const fmt = (n) => (n / 1024).toFixed(0) + ' KB';
for (const f of files) {
  const rel = path.relative(root, f), base = rel.replaceAll('/', '__').replace(/\.png$/, '');
  const orig = fs.statSync(f).size;
  const row = [rel + '  ' + fmt(orig)];
  for (const [name, cmd] of variants) {
    const dst = path.join(outDir, base + '.' + name + (name.startsWith('png8') ? '.png' : '.webp'));
    try { execFileSync('bash', ['-c', cmd(f, dst)], { stdio: 'pipe' }); row.push(name + ' ' + fmt(fs.statSync(dst).size)); }
    catch (e) { row.push(name + ' ERR'); }
  }
  console.log(row.join('  |  '));
}
console.log('candidates in', outDir);
