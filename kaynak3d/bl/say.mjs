import fs from 'fs';
globalThis.fetch = async u => { const b = fs.readFileSync(String(u).split('?')[0]); return { ok: true, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length) }; };
import { kitYukle } from '../geo.js'; import { build, buildWall } from '../yapi.js'; import { sehir, kampG } from '../harita.js'; import { SLOT } from '../koy.js';
await kitYukle('/home/claude/k3/out/kit.bin');
for (const k in SLOT) { if (k === 'wall') continue; console.log(k.padEnd(8), SLOT[k][2], [0, 1, 2].map(tr => [1, 4, 8, 13, 18].map(l => { const g = build(k, tr, l, SLOT[k][2]); return Math.round(g.p.length / 9 / 100) / 10; }).join(' ')).join(' | ')); }
console.log('sehir', [0, 1, 2].map(tr => [1, 8, 13, 18].map(l => Math.round(sehir(tr, l).p.length / 9000)).join(' ')).join(' | '));
