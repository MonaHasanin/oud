import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const arg=process.argv[2]; if(!arg)throw Error('Usage: node scripts/install.mjs /path/to/salla-react-theme');
const root=path.resolve(arg), read=p=>fs.readFileSync(path.join(root,p),'utf8');
const original=JSON.parse(read('twilight.json')); if(original.type!=='react')throw Error('Requires a React starter theme, not Twig');
const add=JSON.parse(fs.readFileSync(path.join(here,'twilight.oud.json'),'utf8'));
const router='app/router.tsx',layout='app/components/layout/ThemeLayout.tsx',css='app/styles/app.css';
let r=read(router),l=read(layout),c=read(css);
if(r.includes('OUD_SIGNATURE_PATCH')||l.includes('OUD_SIGNATURE_PATCH')||c.includes('OUD_SIGNATURE_PATCH'))throw Error('Already installed; use clean starter or restore backup.');
function patch(str,pattern,replacement,label){const matches=str.match(new RegExp(pattern.source,'g')); if(matches?.length!==1)throw Error('Starter version mismatch: '+label+'; no changes applied.');return str.replace(pattern,replacement);}
r=patch(r,/registerHomeComponents\(\s*\{/, 'registerHomeComponents({\n  ...oudBlocks,', 'home registry');
r=patch(r,/registerHomeComponentConfig\(\s*\{/, 'registerHomeComponentConfig({\n  ...oudBlockConfig,', 'home config');
r="// OUD_SIGNATURE_PATCH\nimport { oudBlocks, oudBlockConfig } from './oud/blocks';\n"+r;
l=patch(l,/className=\{`app-inner /,'style={themeStyle(theme?.settings) as CSSProperties}\n        className={`oud-theme app-inner ','layout class');
l="// OUD_SIGNATURE_PATCH\nimport type { CSSProperties } from 'react';\nimport { themeStyle } from '../../oud/model';\n"+l;
c=patch(c,/@import\s+["']\.\/app\.scss["'];/,'$&\n@import "./oud.css"; /* OUD_SIGNATURE_PATCH */','app stylesheet');
function merge(items,newItems,key){const old=items??[];if(!Array.isArray(old))throw Error('Invalid manifest list');const ids=new Set(old.map(x=>x[key]));for(const item of newItems){if(ids.has(item[key]))throw Error('Manifest conflict: '+item[key]);}return [...old,...newItems];}
const m={...original,name:add.name,description:add.description,settings:merge(original.settings,add.settings,'id'),components:merge(original.components,add.components,'path')};
const backup=path.join(root,'.oud-backup');if(fs.existsSync(backup))throw Error('Backup already exists.');
for(const file of ['app/oud/model.ts','app/oud/blocks.tsx','app/styles/oud.css'])if(fs.existsSync(path.join(root,file)))throw Error('File conflict: '+file);
for(const file of [router,layout,css,'twilight.json']){const dest=path.join(backup,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,file),dest);}
fs.cpSync(path.join(here,'overlay'),root,{recursive:true});
for(const [file,value] of [[router,r],[layout,l],[css,c],['twilight.json',JSON.stringify(m,null,2)+'\n']])fs.writeFileSync(path.join(root,file),value);
console.log('OUD SIGNATURE installed. Backups: '+backup+'\nRun pnpm check:manifest, pnpm typecheck, pnpm build and salla theme dev.');
