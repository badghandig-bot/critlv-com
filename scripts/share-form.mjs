// Regenerate the noindex direct-link FieldOps form from the same template.
import {readFile, writeFile} from 'node:fs/promises';
import {quote} from './render-home.mjs';
import {home} from './residential.mjs';
const asset = name=>readFile(new URL('../assets/'+name,import.meta.url),'utf8');
const [css,js] = await Promise.all([asset('residential.css'),asset('residential.js')]);
const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Request a home networking quote | CRIT Networking</title>
<style>${css}
.quote{min-height:100vh}
</style></head><body><main>${quote(home,true)}</main>
<script>${js}</script></body></html>`;
if (process.argv[2]) {
  await writeFile(process.argv[2], '// Generated from the marketing site with scripts/share-form.mjs\nexport const quotePage = '+JSON.stringify(html)+'\n');
} else process.stdout.write(html);
