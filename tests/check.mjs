import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {ITEMS,TARGET} from '../gallery-data.js';
const p=JSON.parse(await readFile('package.json')),dirs=Object.keys(p.exports).map(x=>x.slice(2)),hashes=new Set();let assets=0;
assert.equal(TARGET,298);assert.equal(ITEMS.length,dirs.length);assert.deepEqual(ITEMS.map(x=>x.slug),dirs);assert.equal(new Set(dirs).size,dirs.length);
for(const d of dirs){const manifest=JSON.parse(await readFile(d+'/package.json'));assert.equal(manifest.name,'@brajesh31-dev/freewheel-'+d);assert.equal(manifest.exports['.'],'./'+d+'.js');assert.ok(manifest.files.includes('art'));for(const f of [d+'.js',d+'.css','index.html','demo.css','README.md','NOTICE.md','LICENSE'])assert.ok((await stat(d+'/'+f)).size>0);execFileSync(process.execPath,['--check',d+'/'+d+'.js']);for(const f of await readdir(d+'/art')){const bytes=await readFile(d+'/art/'+f);assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');let h=createHash('sha256').update(bytes).digest('hex');assert.ok(!hashes.has(h),'duplicate artwork '+d+'/'+f);hashes.add(h);assets++}}
assert.equal(assets,dirs.length*3);execFileSync(process.execPath,['--check','gallery.js']);execFileSync(process.execPath,['--check','tests/browser.mjs']);console.log(dirs.length+' components, '+assets+' unique original WebPs validated');
