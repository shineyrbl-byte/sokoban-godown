import test from 'node:test'; import assert from 'node:assert/strict'; import * as L from './logic.js';
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

import { ROOMS } from './rooms.js';
test('sacks stop, ice slides, and nobody pulls', () => { const a = L.read('#######\n#@$  .#\n#######'), b = L.move(a, 'right'); assert.ok(b.box.has(10)); const i = L.move(L.read('#######\n#@o  .#\n#######'), 'right'); assert.ok(i.box.has(12)); assert.equal(L.won(i), true); assert.equal(L.move(L.read('#####\n#@$$#\n#####'), 'right'), null); });
test('every room has an answer of the promised length', () => { assert.ok(ROOMS.length >= 12); let last = 0; for (const { map, par } of ROOMS) { let g = L.read(map); const way = L.solve(g); assert.equal(way.length, par); for (const d of way) g = L.move(g, d); assert.ok(L.won(g)); assert.ok(par >= last); last = par; } });
