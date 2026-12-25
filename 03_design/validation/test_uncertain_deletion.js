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
  const { dom, errors } = load('#dataset-details', 'delete-unknown');
  await ready(dom);
  const w = dom.window, d = w.document;
  const store = w.wb040Store;
  const s = store();
  const datasetId = s.selectedDataset || (s.rows[0] && s.rows[0].id);
  check('dataset details renders', !!datasetId && !!d.getElementById('wb-delete-dataset'));
  check('dataset exists before deletion', s.rows.some(r => r.id === datasetId));

  d.getElementById('wb-delete-dataset').click();
  await wait(200);
  check('modal opens', d.getElementById('sheet-title')?.textContent === 'Delete dataset?');
  check('confirm enabled initially', d.getElementById('wb-delete-confirm')?.disabled === false);
  d.getElementById('wb-delete-confirm').click();
  await wait(100);
  check('confirm disabled after uncertain outcome', d.getElementById('wb-delete-confirm')?.disabled === true);
  check('status says outcome unknown', /Outcome unknown/.test(d.getElementById('wb-delete-status')?.textContent || ''));
  check('check status button appears', !!d.getElementById('wb-delete-check'));
  check('retry unavailable disabled', d.getElementById('wb-delete-retry')?.disabled === true);
  check('retry text unavailable', /unavailable/i.test(d.getElementById('wb-delete-retry')?.textContent || ''));
  check('dataset still exists after uncertain confirm', s.rows.some(r => r.id === datasetId));

  d.getElementById('wb-delete-check').click();
  await wait(100);
  check('check status shows verification in progress', /verification in progress/i.test(d.getElementById('wb-delete-status')?.textContent || ''));
  await wait(1000);
  check('verification remains unknown', /outcome remains unknown/i.test(d.getElementById('wb-delete-status')?.textContent || ''));
  check('re-check available', d.getElementById('wb-delete-check')?.textContent === 'Re-check status');
  check('retry still disabled', d.getElementById('wb-delete-retry')?.disabled === true);
  check('delete still disabled', d.getElementById('wb-delete-confirm')?.disabled === true);
  check('dataset still exists after re-check', s.rows.some(r => r.id === datasetId));

  // re-check cycle
  d.getElementById('wb-delete-check').click();
  await wait(100);
  check('re-check shows in progress', /verification in progress/i.test(d.getElementById('wb-delete-status')?.textContent || ''));
  await wait(1000);
  check('re-check returns to unknown', /outcome remains unknown/i.test(d.getElementById('wb-delete-status')?.textContent || ''));
  check('re-check re-enabled', d.getElementById('wb-delete-check')?.textContent === 'Re-check status');

  // cancel leaves dataset intact and closes modal
  d.getElementById('wb-delete-cancel').click();
  await wait(100);
  check('cancel closes modal', d.getElementById('sheet') && d.getElementById('sheet').open === false);
  check('dataset still exists after cancel', s.rows.some(r => r.id === datasetId));

  console.log('ERRORS:', errors.slice(0, 2));
  for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', '-', r.name, r.detail ? ' (' + r.detail + ')' : '');
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  dom.window.close();
  process.exit(failed ? 1 : 0);
})();
