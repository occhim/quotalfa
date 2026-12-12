// Scrive source-manifest.json: percorso e SHA-1 di ogni file sorgente caricato su Vercel,
// calcolati prima di qualsiasi modifica della build. La sincronizzazione lo copia su GitHub,
// cosi chi pubblica un nuovo articolo puo rimandare tutti i file esistenti per SHA senza elencarli.
// Attenzione: prima della build Vercel genera package-lock.json (npm install) e riscrive vercel.json
// aggiungendo "name". Il primo non e stato caricato e va escluso; per il secondo si registra
// lo SHA del contenuto caricato (JSON con rientro di 2 spazi, senza "name", a capo finale).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const skip = new Set(['node_modules', '.next', '.vercel', '.git', 'source-manifest.json', 'package-lock.json']);
const sha1 = (buf) => crypto.createHash('sha1').update(buf).digest('hex');
const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) { walk(p); continue; }
    const file = path.relative(process.cwd(), p).split(path.sep).join('/');
    let buf = fs.readFileSync(p);
    if (file === 'vercel.json') {
      try {
        const obj = JSON.parse(buf.toString('utf8'));
        delete obj.name;
        buf = Buffer.from(JSON.stringify(obj, null, 2) + '\n');
      } catch {}
    }
    files.push({ file, sha: sha1(buf), size: buf.length });
  }
};
walk(process.cwd());
files.sort((a, b) => a.file.localeCompare(b.file));
fs.writeFileSync('source-manifest.json', JSON.stringify({ generatedAt: new Date().toISOString(), deployment: process.env.VERCEL_URL || null, count: files.length, files }, null, 1) + '\n');
console.log(`source-manifest: ${files.length} files`);
