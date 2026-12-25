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
      const Orig = window.history.replaceState;
      window.history.replaceState = function(state, any, url) {
        try { return Orig.call(this, state, any, url); }
        catch (e) {
          const u = new URL(url, window.location.href);
          return Orig.call(this, state, '', u.pathname + u.search + u.hash);
        }
      };
    }
  });
  return { dom, errors };
}
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function ready(dom, ms = 1500) { for (let i=0;i<ms/50;i++) { if (dom.window.document.getElementById('app')?.children.length) return; await wait(50); } }

const results = [];
function check(name, cond, detail) { results.push({ name, pass: !!cond, detail }); }

(async () => {
  const { dom, errors } = load('#account-profile');
  await ready(dom);
  const w = dom.window, d = w.document;
  const first = d.querySelector('#profile-form [name=first]');
  const last = d.querySelector('#profile-form [name=last]');
  check('profile form renders', !!d.getElementById('profile-form') && first?.value === 'Alex' && last?.value === 'Morgan');
  check('not dirty initially', w.eval('profileDirty') === false);

  first.value = 'Changed';
  first.dispatchEvent(new w.Event('input', { bubbles: true }));
  check('dirty after edit', w.eval('profileDirty') === true);

  d.querySelector('#profile-form [data-destination="account"]').click();
  await wait(150);
  const sheet = d.getElementById('sheet');
  check('discard modal opens', sheet.hasAttribute('open') && /Discard unsaved changes\?/.test(sheet.textContent));
  check('modal has keep/discard', !!d.getElementById('discard-keep') && !!d.getElementById('discard-discard'));

  const other = d.createElement('a');
  other.setAttribute('data-destination', 'home');
  d.body.appendChild(other);
  other.click();
  await wait(100);
  check('no duplicate modal', d.getElementById('discard-keep') && d.getElementById('discard-discard') && sheet.hasAttribute('open'));
  check('route unchanged while modal open', w.location.hash === '#account-profile', w.location.hash);
  check('still dirty while modal open', w.eval('profileDirty') === true);

  d.getElementById('discard-keep').click();
  await wait(100);
  check('keep closes modal', !d.getElementById('sheet').hasAttribute('open'));
  check('keep preserves dirty/draft', w.eval('profileDirty') === true && first.value === 'Changed');
  check('keep restores hash', w.location.hash === '#account-profile', w.location.hash);

  first.value = 'Alex';
  first.dispatchEvent(new w.Event('input', { bubbles: true }));
  check('dirty clears on restore', w.eval('profileDirty') === false);

  first.value = 'Changed2';
  first.dispatchEvent(new w.Event('input', { bubbles: true }));
  d.querySelector('#profile-form [data-destination="account"]').click();
  await wait(150);
  check('second modal opens', d.getElementById('sheet').hasAttribute('open'));
  d.getElementById('discard-discard').click();
  await wait(300);
  check('discard navigates to account', w.location.hash === '#account', w.location.hash);
  check('discard clears dirty', w.eval('profileDirty') === false);

  d.querySelector('#rail a[href="#home"]')?.click();
  await wait(300);
  check('navigation works after discard', w.location.hash === '#home', w.location.hash);

  console.log('ERRORS:', errors.slice(0, 3));
  for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', '-', r.name, r.detail !== undefined ? ' (' + r.detail + ')' : '');
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  dom.window.close();
  process.exit(failed ? 1 : 0);
})();
