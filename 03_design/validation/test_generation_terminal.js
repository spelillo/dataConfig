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
async function goto(dom, hash, ms = 2000) {
  dom.window.location.hash = hash;
  for (let i=0;i<ms/50;i++) { if (dom.window.document.querySelector('h1')?.textContent) return; await wait(50); }
}

const results = [];
function check(name, cond, detail) { results.push({ name, pass: !!cond, detail }); }

(async () => {
  const { dom, errors } = load('#run-review', 'base');
  await ready(dom);
  const w = dom.window, d = w.document;
  const store = w.wb040Store;
  check('preflight page renders', d.getElementById('wb-run-approve') && d.getElementById('wb-start-run'));

  // approve and start run 1
  d.getElementById('wb-run-approve').click();
  check('start enabled after approval', d.getElementById('wb-start-run').disabled === false);
  d.getElementById('wb-start-run').click();
  await goto(dom, '#run-progress');
  await wait(500);
  let s = store();
  check('run started with request', !!s.request);
  check('new run has terminal state cleared', s.completedRun == null && s.terminatedRun == null);
  check('run phase queued/generating', ['Queued','Generating'].includes(s.phase), s.phase);
  const run1 = s.runNumber;

  // complete run 1, then repeat: idempotent, no duplicate dataset
  const beforeRows = s.rows.length;
  const r1 = w.wb040Terminate('Completed');
  check('terminate Completed returns Completed', r1 === 'Completed');
  check('completion records run', s.completedRun === run1 && s.completedStatus === 'Completed');
  check('completion adds dataset', s.rows.some(r => r.id === 'DS-' + run1) && s.rows.some(r => r.event === 'GEN-' + run1));
  const afterRows = s.rows.length;
  check('completion adds exactly one dataset row', afterRows === beforeRows + 1, beforeRows + ' -> ' + afterRows);
  check('repeat Completed idempotent', w.wb040Terminate('Completed') === 'Completed');
  check('repeat Completed no duplicate dataset', s.rows.length === afterRows && new Set(s.rows.map(r => r.id)).size === s.rows.length);
  check('Completed terminal locks cancel', w.wb040Terminate('Cancelled') === 'Completed');
  check('Completed terminal keeps dataset', s.rows.some(r => r.id === 'DS-' + run1));

  // start run 2 from preflight, distinct identity
  await goto(dom, '#run-review');
  await wait(500);
  check('preflight renders for run 2', d.getElementById('wb-run-approve') && d.getElementById('wb-start-run'));
  d.getElementById('wb-run-approve').click();
  d.getElementById('wb-start-run').click();
  await goto(dom, '#run-progress');
  await wait(500);
  s = store();
  check('run 2 has distinct number', s.runNumber === run1 + 1, run1 + ' -> ' + s.runNumber);
  check('run 2 has new request', !!s.request);
  check('run 2 terminal state cleared', s.completedRun == null && s.terminatedRun == null);

  // cancel run 2: removes partial dataset, terminal override cannot complete
  const partialBefore = s.rows.filter(r => r.id.startsWith('DS-')).length;
  check('cancel returns Cancelled', w.wb040Terminate('Cancelled') === 'Cancelled');
  check('cancel records run', s.completedRun == null && s.terminatedRun === s.runNumber && s.terminatedStatus === 'Cancelled');
  check('cancel removes partial dataset', !s.rows.some(r => r.id === 'DS-' + s.runNumber) && !s.rows.some(r => r.event === 'GEN-' + s.runNumber));
  check('cancel terminal overrides completion', w.wb040Terminate('Completed') === 'Cancelled');
  check('cancel terminal adds no dataset', !s.rows.some(r => r.id === 'DS-' + s.runNumber));

  // invalid status rejected
  check('invalid status rejected', w.wb040Terminate('Queued') == null);

  console.log('ERRORS:', errors.slice(0, 2));
  for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', '-', r.name, r.detail ? ' (' + r.detail + ')' : '');
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  dom.window.close();
  process.exit(failed ? 1 : 0);
})();
