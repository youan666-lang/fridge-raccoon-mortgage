// One line about opening the fridge at midnight. The fridge light is the
// only honest mirror in the house, and it does not flatter the person
// standing in it eating shredded cheese from the bag.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'At midnight the fridge light is the only honest mirror: I came for water, and it showed me eating shredded cheese straight from the bag like a raccoon with a mortgage.';

if (line.includes('\n')) throw new Error('the fridge sent more than one line');
if (line.length > 280) throw new Error(`the fridge rambled: ${line.length} characters, gate is 280`);
if (line.length < 40) throw new Error('the fridge was suspiciously brief');
if (!/fridge|midnight|cheese/i.test(line)) throw new Error('the line forgot the fridge');
if (line !== line.trim()) throw new Error('the fridge left stray spaces at the edges');
if (!line.endsWith('.')) throw new Error('the fridge never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`fridge line handed in (${line.length}/280 characters):`);
console.log(line);
