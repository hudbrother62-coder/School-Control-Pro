const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const src=fs.readFileSync('lib/marketing-angles.ts','utf8');
const m={exports:{}};new Function('exports','module',ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(m.exports,m);
const angles=m.exports.marketingAngles;
assert.deepEqual(Object.keys(angles),["kepala-sekolah","guru","bendahara","tata-usaha","bk","kurikulum","kesiswaan","yayasan","hr","perpustakaan","sarpras"]);
for(const [slug,a] of Object.entries(angles)){assert(a.headline.length>30);assert(a.features.length>=5);assert(fs.existsSync('public/landing/'+a.image));assert(fs.existsSync('app/'+slug+'/page.tsx'));}
const headlines=Object.values(angles).map(a=>a.headline);assert.equal(new Set(headlines).size,11);
const landing=fs.readFileSync('components/SekolaLanding.tsx','utf8');
assert(!landing.includes('href={checkoutUrls.monthly}'));assert(!landing.includes('plans.monthly.price'));assert(landing.includes('href={checkoutUrls.lifetime}'));
const angle=fs.readFileSync('components/AngleLanding.tsx','utf8');assert(angle.includes('checkoutUrls.lifetime'));assert(!angle.includes('/daftar'));assert(angle.includes('Super Admin'));assert(angle.includes('SekolaDemo'));
for(const a of Object.values(angles)){assert(a.workspace);assert.equal(a.tabs.length,3);assert.equal(a.rows.length,3);}
assert(angle.includes('WorkspacePreview'));assert(angle.includes('bukan tangkapan layar'));assert(!angle.includes("'/landing/'+a.image"));
console.log('PASS: 11 unique angle routes, lifetime-only public offer, no public registration links.');
