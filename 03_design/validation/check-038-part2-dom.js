'use strict';
const {JSDOM, VirtualConsole} = require('jsdom');
const assert = require('node:assert/strict');
const url = require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../prototypes/P-O.7.html'));
const html = require('node:fs').readFileSync(url,'utf8').replace(/<link [^>]*https:[^>]*>/g,'');
const errors = [];
async function visit(href, inspect) {
  const console = new VirtualConsole();
  console.on('jsdomError', e => errors.push([href,e.message]));
  const observers = [];
  const dom = new JSDOM(html, {
    url: new URL(href,url).href, runScripts:'dangerously', virtualConsole:console,
    resources:'usable', pretendToBeVisual:true,
    beforeParse(w) {
      w.scrollTo = () => {}; // No layout engine.
      // Disconnect only at teardown. jsdom clears document during close().
      w.MutationObserver = class extends w.MutationObserver {
        constructor(callback) { super(callback); observers.push(this); }
      };
      const dialog = w.HTMLDialogElement.prototype;
      dialog.showModal ??= function(){ this.setAttribute('open',''); };
      dialog.close ??= function(){ this.removeAttribute('open'); };
    }
  });
  try {
    await new Promise(resolve => dom.window.addEventListener('load',resolve,{once:true}));
    await new Promise(resolve => setTimeout(resolve,100));
    return await inspect(dom.window.document);
  } finally { observers.forEach(o=>o.disconnect()); dom.window.close(); }
}
function navigate(w, route) {
  return new Promise(resolve=>{
    const timeout = setTimeout(()=>assert.fail('Navigation timed out: '+route),3000);
    w.addEventListener('hashchange',()=>{ clearTimeout(timeout); resolve(); },{once:true});
    w.go(route);
  });
}
module.exports = {visit, navigate, errors};
if (require.main === module) (async () => {
  const links = await visit('#states', d => Array.from(d.querySelectorAll('#app .state-groups a'),a=>a.href));
  assert.equal(new Set(links).size,148);
  const none=[], disabled=[], multiple=[];
  for (const [i,href] of links.entries()) await visit(href,d=>{
    assert.equal(d.querySelectorAll('#app h1').length,1,href);
    assert.equal(d.location.hash,new URL(href).hash);
    const primary = [...d.querySelectorAll('#app .primary, #sheet[open] .primary')].filter(b=>!b.closest('[hidden]'));
    if (!primary.length) none.push(i+1);
    if (primary.some(b=>b.disabled)) disabled.push(i+1);
    if (primary.length>1) multiple.push(i+1);
  });
  await visit('?scenario=draft-editor#editor-4', async d=>{
    const w = d.defaultView;
    const sample = () => d.querySelector('[aria-label="Illustrative preview"]');
    assert.ok(!sample());
    d.querySelector('#wb-preview').click();
    assert.ok(sample());
    await navigate(w, 'editor-5');
    const seed = d.querySelector('#wb-seed');
    seed.value = '237';
    seed.dispatchEvent(new w.Event('change',{bubbles:true}));
    assert.match(sample().textContent,/Seed 237/);
    await navigate(w, 'review');
    assert.match(sample().textContent,/Seed 237/);
    await navigate(w, 'versions');
    d.querySelector('#wb-view-current').click();
    await new Promise(resolve=>w.addEventListener('hashchange',resolve,{once:true}));
    assert.ok(!sample());
    await navigate(w, 'editor-5');
    await navigate(w, 'review');
    assert.ok(d.querySelector('#wb-confirm-version'));
    assert.match(sample().textContent,/Seed 237/);
    await navigate(w, 'editor-3');
    assert.ok(!sample());
    await navigate(w, 'editor-4');
    d.querySelector('#wb-preview').click();
    await navigate(w, 'editor-5');
    assert.ok(!sample());
  });
  await visit('?scenario=sites-error#sites', async d=>{
    const w = d.defaultView;
    assert.ok(d.querySelector('#retry-sites.primary'));
    d.querySelector('#retry-sites').click();
    assert.ok(d.querySelector('#create-site.primary'));
    await navigate(w, 'home');
    await navigate(w, 'sites');
    assert.ok(d.querySelector('#create-site.primary'));
  });
  assert.deepEqual(errors,[]);
  console.log(links.length,'links, one app heading each, unchanged hashes, no jsdom errors');
  assert.deepEqual(multiple,[12,13,14,15,44,63]);
  assert.deepEqual(disabled,[68,70,78,79,81]);
  assert.equal(none.length,16);
  console.log({none,disabled,multiple});
  console.log('PASS Sites retry and return, preview opt-in, settings refresh, saved version, draft resume and opt-out');
})();
