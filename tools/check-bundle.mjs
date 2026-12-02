import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { resolve } from 'node:path';

const directory = resolve(process.argv[2] ?? 'public/build');
const manifest = JSON.parse(await readFile(resolve(directory, 'manifest.json'), 'utf8'));
const entry = manifest['resources/js/app.tsx'];
if (!entry?.file) throw new Error('Application entry is missing from the build manifest.');
const pending = ['resources/js/app.tsx'];
const files = new Set();
for (const key of pending) {
    const chunk = manifest[key];
    if (!chunk?.file) throw new Error(`Missing application chunk: ${key}`);
    if (files.has(chunk.file)) continue;
    files.add(chunk.file);
    pending.push(...(chunk.imports ?? []));
}
let bytes = 0;
for (const file of files) {
    bytes += gzipSync(await readFile(resolve(directory, file))).length;
}
if (bytes > 160_000) throw new Error(`Initial JavaScript exceeds 160 KB gzip: ${bytes} bytes.`);
console.log(`Initial JavaScript: ${bytes} / 160000 bytes gzip.`);
