/* ---------------------------------------------------------------------------
   demo.mjs
   Every pattern in examples/, failing markup beside corrected markup, run
   through the same detectors the test suite uses. The output is what the
   README image shows, produced by `npm run demo`.
   --------------------------------------------------------------------------- */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { run } from './checks.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const manifest = JSON.parse(readFileSync(join(ROOT, 'examples', 'manifest.json'), 'utf8'));
const colour = process.stdout.isTTY || process.env.FORCE_COLOR;
const paint = (code, text) => (colour ? `\x1b[${code}m${text}\x1b[0m` : text);

let before = 0;
let after = 0;
for (const example of manifest.examples) {
  const read = (side) => readFileSync(join(ROOT, 'examples', example.directory, `${side}.html`), 'utf8');
  const failing = run(read('fail')).length;
  const corrected = run(read('pass')).length;
  before += failing;
  after += corrected;
  console.log(
    `${example.directory.padEnd(30)} ${paint(31, `before ${String(failing).padStart(2)} finding(s)`)}   ` +
      `${paint(32, `after ${corrected}`)}   ${paint(2, `WCAG ${example.criteria.join(', ')}`)}`
  );
}
console.log(
  `\n${manifest.examples.length} theme patterns. ${before} findings on the failing markup, ${after} on the corrected markup.`
);
