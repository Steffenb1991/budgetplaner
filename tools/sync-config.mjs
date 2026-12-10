// Überträgt NAME, SHORT_NAME, Farben und VERSION aus config.js in manifest.webmanifest und sw.js.
// Aufruf im Projektordner: node tools/sync-config.mjs
import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const src = await readFile(new URL('config.js', root), 'utf8');
const self = {}; new Function('self', src)(self);
const c = self.APP_CONFIG;
const mf = JSON.parse(await readFile(new URL('manifest.webmanifest', root), 'utf8'));
Object.assign(mf, { name: c.NAME, short_name: c.SHORT_NAME, theme_color: c.THEME_COLOR, background_color: c.BACKGROUND_COLOR });
await writeFile(new URL('manifest.webmanifest', root), JSON.stringify(mf, null, 2) + '\n');
let sw = await readFile(new URL('sw.js', root), 'utf8');
sw = sw.replace(/^\/\/ VERSION: .*$/m, '// VERSION: ' + c.VERSION); // geänderte Datei => Browser erkennt das Update sicher
await writeFile(new URL('sw.js', root), sw);
console.log(`✓ ${c.NAME} (${c.SHORT_NAME}) · Version ${c.VERSION} übernommen`);
