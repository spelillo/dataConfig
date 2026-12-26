'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const dir = path.resolve(__dirname,'../prototypes');
const read = name => fs.readFileSync(path.resolve(dir,name),'utf8');
const html = read('P-O.7.html');
const wb = read('P-O.7-workbench.js');
const docs = [read('P-O.7.md'),read('../038-part2-a4-audit.md')];
function check(name,ok,detail='') {
  assert.ok(ok,name+' '+detail);
  console.log('PASS',name);
}
function stripRawBlocks(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}
/* 1. HTML tag balance (static shell; script/style bodies removed). */
const markup = stripRawBlocks(html).replace(/<!--[\s\S]*?-->/g, '');
const voidTags = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);
const stack = [];
const tagErrors = [];
const tagRe = /<\/?([a-zA-Z][\w:-]*)(?:\s[^<>]*?)?\/?>/g;
let m;
while ((m = tagRe.exec(markup))) {
  const raw = m[0];
  const name = m[1].toLowerCase();
  if (raw.startsWith('</')) {
    const last = stack.pop();
    if (last !== name) tagErrors.push(`closing </${name}> does not match <${last || 'none'}>`);
  } else if (!raw.endsWith('/>') && !voidTags.has(name)) {
    stack.push(name);
  }
}
for (const unclosed of stack) tagErrors.push(`unclosed <${unclosed}>`);
check('HTML tag balance (static markup)', tagErrors.length === 0, tagErrors.slice(0, 5).join('; ') || '0 errors');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
scripts.forEach(m=>new vm.Script(m[1]));
new vm.Script(wb);
const assets = [...html.matchAll(/<(?:script src|link rel="stylesheet" href)="(?!https:)([^"]+)"/g)].map(m=>m[1]);
check('7 inline scripts, Workbench and six local references',scripts.length===7 &&
  assets.length===6 && assets.every(file=>read(file).length) && assets.at(-1)==='P-O.7-workbench.js');
check('Version markers', [html,wb].every(s=>s.includes('P-O.7')&&!s.includes('P-O.6')));

// Extract only the registration arguments, in script load order.
function inventory(shell,module) {
  const steps = vm.runInNewContext(module.match(/const steps = (\[[\s\S]*?\]);/)[1]);
  assert.equal(steps.length,5);
  const source = shell.replace(/<script src="[^"]+"><\/script>/,()=>module);
  const groups = [...source.matchAll(/^ *register\(\s*'([^']+)',\s*(\[[\s\S]*?\n *\]),/gm)]
    .map(([,title,list])=>[title,vm.runInNewContext(list,{steps},{timeout:500})]);
  return JSON.parse(JSON.stringify(groups));
}
const groups = inventory(html,wb);
assert.deepEqual(groups,inventory(read('P-O.6.html'),read('P-O.6-workbench.js')));
assert.deepEqual(groups.map(g=>g[1].length),[5,11,13,11,7,11,22,19,8,12,29]);
const items = groups.flatMap(g=>g[1]);
const routes = rows=>new Set(rows.map(r=>r[1])).size;
const moduleRows = items.slice(58,99);
const inline = items.filter(r=>!moduleRows.includes(r));
assert.deepEqual([inline.length,routes(inline),moduleRows.length,routes(moduleRows),routes(items),
  new Set(items.map(r=>r[2]||'base')).size,new Set(items.map(r=>r[1]+'/'+(r[2]||'base'))).size],
  [107,41,41,23,64,97,148]);
assert.equal(items.filter(r=>r[2]==='draft-editor').length,5);
check('V6 = V7 registration order, labels, roles, routes and scenarios: 11 groups, 143 + 5 states, 64 routes, 97 tokens',true);
for (const [source,tokens] of [
  [html,['hashchange','routes.set(','showDiscardModal','aria-invalid','focusHeading','restrictedSiteAccess(page)',
    "scenario === 'sites-error' && !handled.has('sites-error') ?",'supportPrimary = false','contacts(true)','Prototype-only simulation']],
  [wb,['validateWbField','wb-save','wb-start-run','wb-propose','wb-confirm-version','gate-fail','Check-All failed',
    'Preflight check failed','Prototype-only simulation','Accepted rows are retained locally','draftPreview(s)','s.previewEnabled','wb-preview-data','Integrity failed']]
]) for(const token of tokens) assert.ok(source.includes(token),token);
check('Navigation, A.1–A.3 safeguards and F1–F7 source markers',!/(locally in fixture|<h[23]>(Review fixture|Access review|Run review examples)<)/i.test(html+wb));
const rows = docs.map(d=>d.split('\n').filter(l=>/^\| \d+ \| .*\(`#/.test(l)));
assert.deepEqual(rows[0],rows[1]);
assert.equal(rows[0].length,148);
items.forEach(([label,route,scenario,role],i)=>{
  const key = ['`#'+route+'`',scenario && '`'+scenario+'`',role].filter(Boolean).join(' / ');
  assert.ok(rows[0][i].startsWith('| '+(i+1)+' | '+label+' ('+key+') |'),label+' '+key+' '+rows[0][i]);
});
const counts = Array.from({length:7},(_,i)=>rows[0].filter(l=>l.includes('F'+(i+1))).length);
assert.deepEqual(counts,[2,19,16,18,1,16,3]);
const mapped = rows[0].map(l => l.split('|').at(-2).match(/[FR]\d+/g) || []);
for (const [id, expected] of Object.entries({R1:[48,55,60,78,81],R2:[74,78],R3:[67,69]})) {
  assert.deepEqual(mapped.flatMap((ids,i)=>ids.includes(id)?[i+1]:[]),expected);
}
assert.equal(mapped.flat().length,84);
assert.equal(mapped.filter(ids=>ids.length).length,77);
const severity = {F1:2,F2:2,F3:2,F4:2,F5:1,F6:2,F7:2,R1:3,R2:3,R3:2};
assert.deepEqual([1,2,3,4].map(n=>mapped.flat().filter(id=>severity[id]===n).length),[1,76,7,0]);
mapped.forEach((ids,i)=>assert.equal(Number(rows[0][i].split('|').at(-2).trim()[0]),
  Math.max(0,...ids.map(id=>severity[id])), 'Row '+(i+1)));
for(const d of docs) {
  assert.ok(!d.includes('{{'));
  for(const title of ['Quick Diagnostic','Provisional verdict','One Thing','Cut list','Fix list','Back-of-the-fence','Unresolved decisions']) assert.ok(d.includes(title),title);
}
check('Both assessment tables match all registrations, 84 occurrences across 77 corrected states',true);
// SHA-256 from git show 99c9277:<path>, fixed independently of HEAD.
const hashes = {
  '../prototypes/P-O.6.html': '4c4dc5d4d854ecbd3a0c371e2a30451149c6ea43345b1135fc232725e41b785d',
  '../prototypes/P-O.6.md': 'cdb2073efb5ece1c16b53e28becdf432e6c300f71acbf61ce31299fadc67ae48',
  '../prototypes/P-O.6-workbench.js': '31f0dba6feb30cda40d779f7535d4572e4ff377182a26a1e63646cb2489bdfd7',
  '../prototypes/P-I.6.html': '99db9d2a2866467bfb1885f51b20255b40db7e50fc67231e712a81e0133e54a5',
  '../prototypes/P-I.6.md': 'd8f6af3478615b5df6967afe81e96d0fbefa612272c1f35074275cfdf65a4f21',
  '../prototypes/P-I.7.html': '3e6318ff4c284497199820215d57fb8bbcdfd201636110941342f1be77788966',
  '../prototypes/P-I.7.md': '37aa3206ae76b32b7d60050e39e952cd355199481316e2d0963fbb44936c8441',
  '../wireframes/WF-037-account.js': 'e7f7265d2621f8a9bf3d598aed8456b803c295cc04a1d9d1de7b97288e28c2d6',
  '../wireframes/WF-037-help.js': '2f5c91f2deee449d4d5e352381bbe16d1309a740037f1318209022dae81070ac',
  '../prototypes/P-I.2.css': 'ebd984ae84382eddc035f6b59997ceb55feabe8a34ceed3beb1142428f4e3f6e',
  '../prototypes/P-O.2.css': '1dcb17452e858dd3d07aa7bb801a4631ca61046583dbc5928b39172a53b47deb',
  '../prototypes/P-O.1-workbench.css': '315068f0cd5d5ba22f07a60da44f255c5f4d138fcd0f78fba55e1585cc3c9354',
  '../prototypes/P-O.1-account.css': '7da7eaeefbc01a77c7064f4e2a35eb9f0840eaf900bd1ecfc242edc7b39fff03',
  '../wireframes/WF-035.css': '7211945f9968516bb9a2b6547d33437a44767490aa982710cbfe31fdfffa58cb',
  '../wireframes/WF-038.css': 'eae23be940e737fde3164b8651dfd3077d6241ce3fa32317ab14635a417d397a',
  '../wireframes/WF-035.html': 'c90f7d055fb477acd31e8819d8069c4dc6ba1952e452b5316b297f95dcfbded8',
  '../wireframes/WF-038.html': '1edc994184f6c1d4edb3fb92541b57da5b6515e9bda706fdfe5386c1740486b5',
  '../wireframes/WF-039.html': '182dfa6a9fc2e35a0288813760ad1cf766441dd924f542ab58a332b09211785c',
  '../wireframes/WF-034.html': 'd8018ac3c613fb8b672f2ef6a94bb655bf14956ad8b1dd84decf953aff9c6918',
};
assert.equal(Object.keys(hashes).length,19);
for(const [file,expected] of Object.entries(hashes)){
  assert.equal(crypto.createHash('sha256').update(read(file)).digest('hex'),expected,file);
  console.log('PASS',file,expected);
}
