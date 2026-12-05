// TypeForge build script.
// Canonical source: src/typeforge.html
// Outputs: index.html and Typeforge-Multi-Mode-Typing.html (byte-identical deliverables)
import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src', 'typeforge.html');
const outputs = [join(root, 'index.html'), join(root, 'Typeforge-Multi-Mode-Typing.html')];

const html = await readFile(src, 'utf8');

// Sanity gates before publishing the single-file deliverable
const checks = [
  { name: 'no external network refs', pass: !/https?:\/\/(?!www\.w3\.org)/.test(html.replace(/<!--[\s\S]*?-->/g, '')) },
  { name: 'no eval()', pass: !/\beval\s*\(/.test(html) },
  // The only raw localStorage access allowed is inside the safeStorage helpers.
  { name: 'localStorage guarded', pass: (html.match(/localStorage\.(get|set)Item/g) || []).length === 2 },
  { name: 'has script block', pass: html.includes('<script>') && html.includes('</script>') },
  { name: 'has style block', pass: html.includes('<style>') && html.includes('</style>') },
];

let failed = false;

// JS syntax gate: compile the script block, abort on syntax errors
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  try {
    new Function(scriptMatch[1]);
    console.log('PASS  js syntax');
  } catch (e) {
    console.log(`FAIL  js syntax: ${e.message}`);
    failed = true;
  }
} else {
  console.log('FAIL  js syntax: no script block found');
  failed = true;
}
for (const c of checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}`);
  if (!c.pass) failed = true;
}
if (failed) {
  console.error('Build aborted: sanity checks failed.');
  process.exit(1);
}

for (const out of outputs) {
  await copyFile(src, out);
  console.log(`Built ${out} (${Buffer.byteLength(html)} bytes)`);
}