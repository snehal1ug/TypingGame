// TypeForge build script.
// Canonical source: src/typeforge.html
// Outputs: index.html and Typeforge-Multi-Mode-Typing.html (byte-identical deliverables)
import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src', 'typeforge.html');
const outputs = [join(root, 'index.html'), join(root, 'Typeforge-Multi-Mode-Typing.html')];

const sourceHtml = await readFile(src, 'utf8');
const coreSource = await readFile(join(root, 'src', 'typeforge-core.js'), 'utf8');
// Core exports rewritten as module-scope declarations so the single-file build
// keeps the same scope semantics the ES-module source has (no window indirection).
const coreForBrowser = coreSource
  .replace(/^export function /gm, 'function ')
  .replace(/^export const /gm, 'const ');
const moduleImport = /^ {4}import \{\n(?: {6}[\w]+,?\n)+ {4}\} from '\.\/typeforge-core\.js';\n/m;
if (!moduleImport.test(sourceHtml)) throw new Error('Expected shared core import in source HTML');
const html = sourceHtml
  .replace(moduleImport, '')
  .replace('    /* ==========================================================================\n       TYPEFORGE - PURE VANILLA JAVASCRIPT ENGINE',
    `${coreForBrowser}\n\n    /* ==========================================================================\n       TYPEFORGE - PURE VANILLA JAVASCRIPT ENGINE`)
  .replace('<script type="module">', '<script>');
const source = Buffer.from(html);
const verifyOnly = process.argv.includes('--check');

// Sanity gates before publishing the single-file deliverable
const checks = [
  { name: 'no external network refs', pass: !/https?:\/\/(?!www\.w3\.org)/.test(html.replace(/<!--[\s\S]*?-->/g, '')) },
  { name: 'no eval()', pass: !/\beval\s*\(/.test(html) },
  // The only raw localStorage access allowed is inside the safeStorage helpers.
  { name: 'localStorage guarded', pass: (html.match(/localStorage\.(get|set)Item/g) || []).length === 2 },
  { name: 'has script block', pass: html.includes('<script>') && html.includes('</script>') },
  { name: 'has style block', pass: html.includes('<style>') && html.includes('</style>') },
  { name: 'one inline app script', pass: (html.match(/<script>/g) || []).length === 1 && (html.match(/<\/script>/g) || []).length === 1 },
  { name: 'required app hooks', pass: ['id="modeNavButtons"', 'id="hiddenInput"', 'id="fallingInput"', 'id="resultsModal"', 'id="audioToggleBtn"'].every(hook => html.includes(hook)) },
  { name: 'shared core inlined', pass: ['calculateMetrics', 'filterFallingWords', 'loadAcademyProgress'].every(name => html.includes(`function ${name}`)) },
];

let failed = false;

// JS syntax gate: compile the script block, abort on syntax errors
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  try {
    new Function(scriptMatch[1].replace(/^\s*import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];?\s*/m, ''));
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

const generatedFiles = [...outputs];
for (const out of generatedFiles) {
  const content = source;
  if (verifyOnly) {
    const generated = await readFile(out).catch(() => null);
    const matches = generated?.equals(content) ?? false;
    console.log(`${matches ? 'PASS' : 'FAIL'}  generated output parity: ${out}`);
    if (!matches) failed = true;
  } else {
    await writeFile(out, content);
    const generated = await readFile(out);
    if (!generated.equals(content)) {
      console.error(`FAIL  generated output parity: ${out}`);
      failed = true;
    } else {
      console.log(`PASS  generated output parity: ${out}`);
      console.log(`Built ${out} (${content.byteLength} bytes)`);
    }
  }
}
if (failed) process.exitCode = 1;