#!/usr/bin/env node
'use strict';

/*
 * Session 038 Part 1 — focused A.4 headless-DOM assertions for P-I.7.html.
 *
 * Supplementary source/DOM surrogate, NOT browser/rendered-design acceptance.
 * Requires a jsdom install: defaults to /tmp/domtest/node_modules/jsdom
 * (temporary, uncommitted) or set JSDOM_PATH=/path/to/node_modules/jsdom.
 * Run: node 03_design/validation/test_a4_focus.js
 *
 * jsdom lacks native <dialog>.showModal()/close(); a minimal polyfill toggles
 * the open attribute so modal content can be asserted. Native focus/backdrop/
 * Escape behavior is not tested here.
 */

const path = require('path');
const fs = require('fs');

const jsdomPath = process.env.JSDOM_PATH || '/tmp/domtest/node_modules/jsdom';
let JSDOM;
let VirtualConsole;
try {
  ({ JSDOM, VirtualConsole } = require(jsdomPath));
} catch (e) {
  console.error('jsdom not found at ' + jsdomPath + '. Set JSDOM_PATH to a jsdom install.');
  process.exit(2);
}

const file = path.resolve(__dirname, '..', 'prototypes', 'P-I.7.html');
const html = fs.readFileSync(file, 'utf8');

function beforeParse(w) {
  if (w.HTMLDialogElement) {
    if (!w.HTMLDialogElement.prototype.showModal)
      w.HTMLDialogElement.prototype.showModal = function () {
        this.setAttribute('open', '');
      };
    if (!w.HTMLDialogElement.prototype.close)
      w.HTMLDialogElement.prototype.close = function () {
        this.removeAttribute('open');
      };
  }
}

async function load(page, scenario = '', settle = 80) {
  const vc = new VirtualConsole();
  const errs = [];
  vc.on('jsdomError', (e) => errs.push(String(e.message || e).split('\n')[0]));
  const url = 'file://' + file + (scenario ? '?scenario=' + scenario : '') + '#' + page;
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    url,
    pretendToBeVisual: true,
    resources: 'usable',
    virtualConsole: vc,
    beforeParse,
  });
  const w = dom.window;
  const d = w.document;
  const start = Date.now();
  while (Date.now() - start < 1500) {
    const app = d.getElementById('app');
    if (app && app.children.length > 0) break;
    await new Promise((r) => setTimeout(r, 25));
  }
  await new Promise((r) => setTimeout(r, settle));
  const app = d.getElementById('app');
  return { w, d, app, errs, close: () => dom.window.close() };
}

(async () => {
  const checks = [];
  const check = (n, c, extra = '') => {
    checks.push([n, c, extra]);
    if (!c) console.log('FAIL', n, extra);
  };
  let x;

  x = await load('dashboard', 'inventory-loading', 100);
  check('loading single h1', x.app.querySelectorAll('h1').length === 1, 'count=' + x.app.querySelectorAll('h1').length);
  check('loading h1 text', x.app.querySelector('h1')?.textContent.trim() === 'Personal dashboard');
  check('no errors loading', x.errs.length === 0, x.errs.join('|'));
  x.close();

  x = await load('dashboard', 'first');
  check('first no duplicate topbar create', !x.d.getElementById('create037'));
  check('first single primary', x.app.querySelectorAll('.primary').length === 1, x.app.querySelectorAll('.primary').length);
  x.close();

  x = await load('dashboard', 'save-failed');
  const primaryHref = x.app.querySelector('a.primary')?.getAttribute('href') || '';
  check('save-failed primary editor', primaryHref.includes('save-failed#editor/3'), primaryHref);
  check('save-failed secondary new', /Start a new configuration/.test(x.app.textContent));
  check('save-failed no topbar duplicate create', !x.d.getElementById('create037'));
  check('save-failed primary count', x.app.querySelectorAll('a.primary').length === 1, x.app.querySelectorAll('a.primary').length);
  check('save-failed no duplicate link sentence', !/Return to the editor to retry/.test(x.app.textContent));
  x.close();

  x = await load('dashboard');
  check('dashboard single primary', x.app.querySelectorAll('.primary').length === 1, x.app.querySelectorAll('.primary').length);
  check('dashboard topbar create outline', x.d.getElementById('create037')?.classList.contains('outline'));
  x.close();

  x = await load('usage', 'shortfall');
  check('shortfall 5pct', /5% remaining/.test(x.app.textContent) && /95% used/.test(x.app.textContent));
  check('shortfall modal content', /More credits needed/.test(x.d.getElementById('sheet').textContent) && x.d.getElementById('sheet').hasAttribute('open'));
  x.close();

  x = await load('usage', 'storage-80');
  check('storage-80 manage outline', x.app.querySelector('a[href="../wireframes/WF-036.html#datasets"]')?.classList.contains('outline'));
  x.close();

  x = await load('usage', 'storage-90');
  check('storage-90 manage primary', x.app.querySelector('a[href="../wireframes/WF-036.html#datasets"]')?.classList.contains('primary'));
  x.close();

  x = await load('usage', 'storage-generate');
  check('storage-generate 99MB', /99 MB of 100 MB/.test(x.app.textContent) && /1 MB available/.test(x.app.textContent));
  const sh = x.d.getElementById('sheet');
  check('storage-generate modal primary manage', /Generation paused/.test(sh.textContent) && sh.querySelector('a.primary')?.textContent.includes('Manage datasets'));
  check('storage-generate copy', /This generation needs more space/.test(sh.textContent));
  x.close();

  x = await load('usage', 'storage-upload');
  check('storage-upload copy', /This upload needs more space/.test(x.d.getElementById('sheet').textContent));
  x.close();

  x = await load('usage', 'usage-error');
  check('usage retry primary', x.app.querySelector('button.primary')?.textContent.trim() === 'Retry');
  x.close();

  x = await load('verify');
  check('verify base open primary', x.app.querySelector('#a-verified')?.classList.contains('primary'));
  check('verify no duplicate help', !x.d.getElementById('a-help'));
  check('topbar guest help present', !!x.d.querySelector('#topbar .guest:is(button)'));
  x.close();

  x = await load('verify', 'verify-expired');
  check('verify expired resend primary', x.app.querySelector('#a-resend')?.classList.contains('primary'));
  check('verify expired open outline disabled', x.app.querySelector('#a-verified')?.classList.contains('outline') && x.app.querySelector('#a-verified')?.disabled);
  check('verify expired copy', /The example link expired/.test(x.app.textContent));
  check('verify expired single primary', x.app.querySelectorAll('.primary').length === 1, x.app.querySelectorAll('.primary').length);
  x.close();

  x = await load('reset-verify', 'reset-expired');
  check('reset expired resend primary', x.app.querySelector('#a-reset-resend')?.classList.contains('primary'));
  check('reset expired open outline disabled', x.app.querySelector('#a-reset-open')?.classList.contains('outline') && x.app.querySelector('#a-reset-open')?.disabled);
  x.close();

  x = await load('welcome');
  check('welcome no duplicate help', !x.d.getElementById('a-help'));
  check('welcome footer text', /Open beta uses credits for generation/.test(x.app.textContent));
  check('welcome guest help present', !!x.d.querySelector('#topbar .guest:is(button)'));
  x.close();

  x = await load('notifications');
  check('notifications internal note removed', !/Notification entry placement remains a design decision/.test(x.app.textContent));
  const sel = x.d.getElementById('acct-notification-filter');
  sel.value = 'Unread';
  sel.dispatchEvent(new x.w.Event('change', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 40));
  check('notifications note stays removed after rerender', !/Notification entry placement remains a design decision/.test(x.app.textContent));
  x.close();

  x = await load('help');
  check('help support not primary', !x.app.querySelector('.help037 [data-help="support"]')?.classList.contains('primary'));
  check('help search primary', x.app.querySelector('.help037 [data-help="search"]')?.classList.contains('primary'));
  check('help single primary', x.app.querySelectorAll('.help037 .primary').length === 1, [...x.app.querySelectorAll('.help037 .primary')].map((b) => b.textContent.trim()).join(','));
  check('help no errors', x.errs.length === 0, x.errs.join('|'));
  x.close();

  x = await load('help-search', 'search-error');
  check('search error retry primary', x.app.querySelector('.help037 [data-help="retry"]')?.classList.contains('primary'));
  check('search error search not primary', !x.app.querySelector('.help037 [data-help="search"]')?.classList.contains('primary'));
  check('search error single primary', x.app.querySelectorAll('.help037 .primary').length === 1, [...x.app.querySelectorAll('.help037 .primary')].map((b) => b.textContent.trim()).join(','));
  x.close();

  x = await load('help-topic');
  check('help topic return primary', x.app.querySelector('.help037 [data-help="return"]')?.classList.contains('primary'));
  check('help topic single primary', x.app.querySelectorAll('.help037 .primary').length === 1);
  x.close();

  x = await load('help-detail', 'closed');
  check('help closed start new primary', x.app.querySelector('.help037 [data-help="support"]')?.classList.contains('primary'));
  check('help closed single primary', x.app.querySelectorAll('.help037 .primary').length === 1, [...x.app.querySelectorAll('.help037 .primary')].map((b) => b.textContent.trim()).join(','));
  x.close();

  x = await load('help-detail', 'thread-denied');
  check('help thread-denied support primary', x.app.querySelector('.help037 [data-help="support"]')?.classList.contains('primary'));
  check('help thread-denied single primary', x.app.querySelectorAll('.help037 .primary').length === 1);
  x.close();

  x = await load('help-receipt', 'received');
  check('receipt return primary', x.app.querySelector('.help037 [data-help="return"]')?.classList.contains('primary'));
  check('receipt single primary', x.app.querySelectorAll('.help037 .primary').length === 1, [...x.app.querySelectorAll('.help037 .primary')].map((b) => b.textContent.trim()).join(','));
  x.close();

  x = await load('help-recovery-verify', 'guest-verify-expired');
  check('help expired resend primary', x.app.querySelector('.help037 [data-help="resend"]')?.classList.contains('primary'));
  check('help expired single primary', x.app.querySelectorAll('.help037 .primary').length === 1, [...x.app.querySelectorAll('.help037 .primary')].map((b) => b.textContent.trim()).join(','));
  x.close();

  x = await load('help-support');
  check('help support form single primary', x.app.querySelectorAll('.help037 .primary').length === 1, [...x.app.querySelectorAll('.help037 .primary')].map((b) => b.textContent.trim()).join(','));
  x.close();

  x = await load('states');
  check('states P-I.7 copy', /P-I\.7 · 94 state examples/.test(x.app.textContent));
  check('states links', x.app.querySelectorAll('.state-groups a').length === 94);
  x.close();

  const passed = checks.filter((c) => c[1]).length;
  console.log('focused checks:', passed + '/' + checks.length);
  if (passed !== checks.length) process.exitCode = 1;
})();
