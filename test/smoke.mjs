// Runs on the oldest supported version of Node.js, where the development tools do not work
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

import * as esm from '../dist/index.js';

const cjs = createRequire(import.meta.url)('../dist/index.cjs');

assert.deepEqual(new Set(Object.keys(cjs)), new Set(Object.keys(esm)));
for (const { blackFriday } of [esm, cjs]) {
  assert.equal(blackFriday(2026).toDateString(), 'Fri Nov 27 2026');
}
assert.match(esm.toICalendar(2026), /DTSTART;VALUE=DATE:20261127\r\n/);
console.log(`OK on Node.js ${process.version}`);
