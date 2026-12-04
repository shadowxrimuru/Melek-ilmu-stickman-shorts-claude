// restore-assets.mjs — kembalikan aset biner skill dari versi base64 (.b64) ke file aslinya.
// Kenapa file .b64 ada: repo ini diunggah lewat jalur snapshot yang hanya menerima file teks (UTF-8),
// jadi aset biner (gambar referensi .webp, foto sumber .jpg, contoh audio .mp3, dan meshgen.wasm)
// disimpan sebagai base64.
// Cara pakai (dari root repo):  node restore-assets.mjs
// Skrip ini membaca setiap file *.b64 di bawah root repo, men-decode base64, dan menulis file aslinya
// (nama sama tanpa akhiran .b64). File .b64 tidak dihapus. Node.js saja, tanpa dependensi.
// English: restores the skill's binary assets from their base64 (.b64) text copies — all version
// folders in this repo. Run from the repo root: node restore-assets.mjs
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === '.git') continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.name.endsWith('.b64')) out.push(p);
  }
  return out;
}

const files = await walk(root);
let restored = 0;
for (const b64path of files) {
  const text = await readFile(b64path, 'utf8');
  const buf = Buffer.from(text.replace(/\s/g, ''), 'base64');
  const target = b64path.slice(0, -4);
  await writeFile(target, buf);
  restored++;
  console.log('restored', target.slice(root.length + 1), `(${buf.length} bytes)`);
}
console.log(`\nSelesai: ${restored} file dipulihkan.`);
console.log('Catatan: meshgen.wasm juga bisa dibuat ulang dari sumber TypeScript-nya (engine/wasm/meshgen.ts) dengan AssemblyScript — lihat engine/wasm/build.mjs. File meshgen.wat adalah bentuk teks yang bisa dibaca (audit/diff), bukan sumber build.');
