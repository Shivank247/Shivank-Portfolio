import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('profile and project seed integrity',async()=>{const read=async name=>JSON.parse(await readFile(new URL(`../../database/seeds/${name}.json`,import.meta.url),'utf8'));const p=await read('profile');const projects=await read('projects');assert.equal(p.name,'Shivank Singh');assert.equal(new Set(projects.map(x=>x.slug)).size,projects.length);assert.ok(projects.every(x=>x.title&&x.summary&&x.stack.length));});
