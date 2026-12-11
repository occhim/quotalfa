// Scrive source-manifest.json: percorso e SHA-1 di ogni file sorgente caricato su Vercel,
// calcolati prima di qualsiasi modifica della build. La sincronizzazione lo copia su GitHub,
// cosi chi pubblica un nuovo articolo puo rimandare tutti i file esistenti per SHA senza elencarli.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const skip = new Set(['node_modules', '.next', '.vercel', '.git', 'source-manifest.json']);
const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else files.push({ file: path.relative(process.cwd(), p).split(path.sep).join('/'), sha: crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex'), size: st.size });
  }
};
walk(process.cwd());
files.sort((a, b) => a.file.localeCompare(b.file));
fs.writeFileSync('source-manifest.json', JSON.stringify({ generatedAt: new Date().toISOString(), deployment: process.env.VERCEL_URL || null, count: files.length, files }, null, 1) + '\n');
console.log(`source-manifest: ${files.length} files`);
