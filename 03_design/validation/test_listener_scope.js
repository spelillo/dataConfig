const { JSDOM, VirtualConsole } = require('/tmp/domtest/node_modules/jsdom');
const fs = require('fs');
const path = '/Users/seanpelillo/Documents/dataConfig/03_design/prototypes/P-O.6.html';
const html = fs.readFileSync(path, 'utf8');

function load(hash, scenario) {
  const vc = new VirtualConsole();
  const errors = [];
  vc.on('jsdomError', e => errors.push(String(e.stack || e.message).split('\n')[0]));
  const url = 'file://' + path + (scenario ? '?scenario=' + encodeURIComponent(scenario) : '') + hash;
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url, pretendToBeVisual: true, resources: 'usable', virtualConsole: vc,
    beforeParse(window) {
      window.HTMLDialogElement.prototype.showModal = function() { this.setAttribute('open', ''); };
      window.HTMLDialogElement.prototype.close = function() { this.removeAttribute('open'); };
      window.scrollTo = () => {};
    }
  });
  return { dom, errors };
}
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function ready(dom, ms = 1500) { for (let i=0;i<ms/50;i++) { if (dom.window.document.getElementById('app')?.children.length) return; await wait(50); } }

const results = [];
function check(name, cond, detail) { results.push({ name, pass: !!cond, detail }); }

(async () => {
  const { dom, errors } = load('#editor-1', 'draft-editor');
  await ready(dom);
  const w = dom.window, d = w.document;
  const field = d.getElementById('wb-field');
  const add = d.getElementById('wb-add');

  // synthetic non-wb field and its own error, untouched by the user
  const otherInput = d.createElement('input');
  otherInput.id = 'other-field';
  otherInput.setAttribute('aria-describedby', 'other-error');
  const otherErr = d.createElement('p');
  otherErr.id = 'other-error';
  otherErr.setAttribute('role', 'alert');
  otherErr.textContent = 'Other error';
  d.body.appendChild(otherInput);
  d.body.appendChild(otherErr);

  // wb error + non-wb error; wb input must clear only wb error
  field.value = '';
  add.click();
  await wait(100);
  const wbErr = d.getElementById('wb-field-error');
  check('wb error present', wbErr && wbErr.hidden === false);
  check('non-wb error present', otherErr.textContent === 'Other error');
  field.value = 'new_field';
  field.dispatchEvent(new w.Event('input', { bubbles: true }));
  await wait(50);
  check('wb input clears wb error only', wbErr.hidden !== false && otherErr.textContent === 'Other error');

  // re-trigger wb error; non-wb input must clear only non-wb error
  field.value = '';
  add.click();
  await wait(100);
  check('wb error re-present', wbErr.hidden === false);
  otherInput.value = 'x';
  otherInput.dispatchEvent(new w.Event('input', { bubbles: true }));
  await wait(50);
  check('non-wb input clears non-wb error only', otherErr.textContent === '' && wbErr.hidden === false);

  console.log('ERRORS:', errors.slice(0, 2));
  for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', '-', r.name);
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  dom.window.close();
  process.exit(failed ? 1 : 0);
})();
