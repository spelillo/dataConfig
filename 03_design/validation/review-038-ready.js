'use strict';
const {JSDOM, VirtualConsole} = require('jsdom');
const assert = require('node:assert/strict');
assert.ok(['6','7'].includes(process.argv[2]), 'Pass 6 or 7 as the prototype version');
const url = require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../prototypes/P-O.'+process.argv[2]+'.html'));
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

// Only inspect and edit the local draft. Never approve or start a run.
async function checkReady(d) {
  const w = d.defaultView;
  async function inspectReady() {
    await navigate(w, 'versions');
    const changed = new Promise(resolve => w.addEventListener('hashchange',resolve,{once:true}));
    d.querySelector('#wb-view-current').click();
    await changed;
    const title = d.querySelector('#app h2').textContent;
    assert.match(title, /v1$/);
    const orders = Array.from(d.querySelectorAll('#app tr'))
      .find(row => row.cells[0].textContent === 'Orders').cells[1].textContent;
    return {title,orders};
  }
  const before = await inspectReady();
  await navigate(w, 'editor-5');
  const field = d.querySelector('#wb-count');
  field.value = '237';
  field.dispatchEvent(new w.Event('change',{bubbles:true}));
  const after = await inspectReady();
  await navigate(w, 'run-review');
  const approvalDisabled = d.querySelector('#wb-run-approve').disabled;
  const draftBlock = d.querySelector('#app').textContent.includes('Approve the configuration version first.');
  assert.deepEqual(errors,[]);
  console.log({before,after,approvalDisabled,draftBlock});
  if (before.orders !== after.orders || draftBlock) {
    console.error('FAIL: Ready review must preserve saved values and remain available alongside a draft.');
    process.exitCode = 1;
  }
}

async function checkRule(d) {
  const w = d.defaultView;
  const style = d.querySelector('#wb-discount');
  style.value = 'Every order';
  style.dispatchEvent(new w.Event('change', {bubbles:true}));
  assert.ok(d.querySelector('#wb-threshold').disabled);
  await navigate(w, 'editor-4');
  await navigate(w, 'editor-3');
  const input = d.querySelector('#wb-threshold');
  if (input.disabled) return;
  input.value = '137';
  input.dispatchEvent(new w.Event('input', {bubbles:true}));
  console.log(d.querySelector('#wb-discount').value, d.querySelector('#wb-rule-current').textContent);
  await navigate(w, 'review');
  console.log(Array.from(d.querySelectorAll('#app tr'),r=>r.textContent).find(t=>t.startsWith('Rule')));
  console.error('FAIL: Every order must keep the minimum disabled on return.');
  process.exitCode = 1;
}

async function checkRecovery(d) {
  const w = d.defaultView;
  const changed = new Promise(resolve=>w.addEventListener('hashchange',resolve,{once:true}));
  Array.from(d.querySelectorAll('#app button')).find(b=>b.textContent.trim()==='Use schema only').click();
  await changed;
  const title = d.querySelector('#app h1').textContent;
  console.log('Schema-only destination:',title);
  if (title === 'Saved configuration') {
    console.error('FAIL: Schema-only recovery did not reach an editable draft.');
    process.exitCode = 1;
  }
}

(async () => {
  await visit('?scenario=draft-editor#editor-5', checkReady);
  await visit('?scenario=draft-editor#editor-3', checkRule);
  await visit('?scenario=gate-fail#sample-review', checkRecovery);
  assert.deepEqual(errors,[]);
})();
