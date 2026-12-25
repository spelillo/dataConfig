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
      window.HTMLDialogElement.prototype.showModal = function() { this.setAttribute('open',''); };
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
  const { dom, errors } = load('#help-receipt', 'received');
  await ready(dom);
  const w = dom.window, d = w.document;
  const copy = d.querySelector('[data-help="copy"]');
  check('copy button present', !!copy);
  check('reference shown', d.getElementById('help-reference')?.textContent === 'SR-K7M4Q');

  // success
  let copied = null;
  Object.defineProperty(w.navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { copied = t; } } });
  copy.click();
  await wait(200);
  check('success writes reference', copied === 'SR-K7M4Q');
  check('success toast', d.getElementById('feedback')?.textContent === 'Reference copied');

  // rejection -> fallback
  Object.defineProperty(w.navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('denied'); } } });
  copy.click();
  await wait(200);
  const fallback = d.getElementById('help-copy-fallback');
  check('rejection shows fallback notice', fallback && fallback.textContent.includes('Copy unavailable'));
  check('rejection toast manual', d.getElementById('feedback')?.textContent === 'Select and copy the reference manually.');

  // unavailable -> fallback
  Object.defineProperty(w.navigator, 'clipboard', { configurable: true, value: undefined });
  copy.click();
  await wait(200);
  check('unavailable shows fallback notice', d.getElementById('help-copy-fallback')?.textContent.includes('Copy unavailable'));
  check('unavailable toast manual', d.getElementById('feedback')?.textContent === 'Select and copy the reference manually.');

  console.log('ERRORS:', errors.slice(0, 2));
  for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', '-', r.name, r.detail ? ' (' + r.detail + ')' : '');
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  dom.window.close();
  process.exit(failed ? 1 : 0);
})();
