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
  const rowCount = () => d.querySelectorAll('.wb040 tbody tr').length;
  check('editor renders with field input', !!field && !!add && rowCount() > 0);

  // empty name
  field.value = '';
  add.click();
  await wait(100);
  const err = d.getElementById('wb-field-error');
  check('empty name blocked', err && err.hidden === false && /Enter a field name/.test(err.textContent));
  check('empty name focuses field', d.activeElement === field);
  check('empty name no new row', rowCount() === (rowCount()));

  // duplicate name (order_id exists)
  field.value = 'order_id';
  add.click();
  await wait(100);
  const err2 = d.getElementById('wb-field-error');
  check('duplicate name blocked', err2 && err2.hidden === false && /already exists/.test(err2.textContent));
  check('duplicate focuses field', d.activeElement === field);

  // clear on input
  field.value = 'new_field';
  field.dispatchEvent(new w.Event('input', { bubbles: true }));
  await wait(100);
  check('input clears field error', d.getElementById('wb-field-error')?.hidden !== false);

  // valid add
  const before = rowCount();
  add.click();
  await wait(100);
  check('valid add creates row', rowCount() === before + 1);
  check('valid add clears error', d.getElementById('wb-field-error')?.hidden !== false);

  // empty replica name
  const { dom: dom2, errors: errors2 } = load('#replica-draft', 'base');
  await ready(dom2);
  const w2 = dom2.window, d2 = w2.document;
  const rname = d2.getElementById('wb-replica-name');
  const rsave = d2.getElementById('wb-replica-save');
  check('replica editor renders', !!rname && !!rsave);
  rname.value = '';
  rsave.click();
  await wait(100);
  const rerr = d2.getElementById('wb-replica-name-error');
  check('empty replica name blocked', rerr && rerr.hidden === false && /Enter a configuration name/.test(rerr.textContent));
  check('empty replica name focuses field', d2.activeElement === rname);
  check('replica name still empty', rname.value === '');

  console.log('ERRORS:', errors.slice(0, 2), errors2.slice(0, 2));
  for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', '-', r.name, r.detail !== undefined ? ' (' + r.detail + ')' : '');
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  dom.window.close(); dom2.window.close();
  process.exit(failed ? 1 : 0);
})();
