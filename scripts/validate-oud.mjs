import assert from 'node:assert/strict';
import fs from 'node:fs';
const m=JSON.parse(fs.readFileSync('twilight.json','utf8'));
assert.equal(m.type,'react');
assert.equal(m.repository,'https://github.com/MonaHasanin/oud');
for (const p of ['package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','app/router.tsx','app/routes/__root.tsx','app/oud/blocks.tsx','app/oud/model.ts','app/styles/oud.css','locales/ar.json','locales/en.json']) assert.ok(fs.existsSync(p),p);
const unique=(xs,key)=>assert.equal(new Set(xs.map(x=>x[key])).size,xs.length,`duplicate ${key}`);
unique(m.settings,'id'); unique(m.components,'path');unique(m.components,'key');
const source=fs.readFileSync('app/oud/blocks.tsx','utf8');
const own=m.components.filter(c=>c.path.startsWith('home.oud-'));
assert.equal(own.length,15);
function fields(xs,prefix='') {unique(xs,'id'); for(const x of xs){if(prefix)assert.ok(x.id.startsWith(prefix+'.'),x.id);if(x.type==='collection'){assert.ok(x.minLength<=x.maxLength);assert.ok(Array.isArray(x.value));fields(x.fields,x.id);}if(x.type==='items'){assert.ok(Array.isArray(x.options));for(const s of x.selected??[])assert.ok(x.options.some(o=>o.value===s.value));}if(x.type==='boolean')assert.equal(typeof x.value,'boolean');if(x.type==='number')assert.ok(x.value>=x.minimum&&x.value<=x.maximum);}}
fields(m.settings.filter(x=>x.id.startsWith('oud_')));
for(const c of own){assert.ok(source.includes("'"+c.path.slice(5)+"':"),c.path);fields(c.fields);}
console.log(`PASS: React manifest at root, ${m.settings.length} settings, ${m.components.length} home components (${own.length} custom), all custom registration keys and field defaults checked.`);
