const { JSDOM, VirtualConsole } = require('/tmp/domtest/node_modules/jsdom');
const fs = require('fs');
const path = process.argv[2] || '/Users/seanpelillo/Documents/dataConfig/03_design/prototypes/P-O.6.html';
const statesHash = process.argv[3] || '#states';

function makeDom(url) {
  const html = fs.readFileSync(path, 'utf8');
  const vc = new VirtualConsole();
  const errors = [];
  vc.on('jsdomError', e => errors.push(String(e.stack || e.message).split('\n')[0]));
  const dom = new JSDOM(html, { runScripts: 'dangerously', url, pretendToBeVisual: true, resources: 'usable', virtualConsole: vc });
  return { dom, errors };
}

async function waitForApp(dom, timeoutMs = 1500) {
  const w = dom.window;
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const app = w.document.getElementById('app');
    if (app && app.children.length > 0) return true;
    await new Promise(r => setTimeout(r, 50));
  }
  return false;
}

async function inspect(url) {
  const { dom, errors } = makeDom(url);
  const ok = await waitForApp(dom);
  const w = dom.window;
  const app = w.document.getElementById('app');
  const heading = app && app.querySelector('h1') ? app.querySelector('h1').textContent.trim() : null;
  const info = { ok, appLength: app ? app.innerHTML.length : -1, heading, errors: errors.slice(0, 2) };
  dom.window.close();
  return info;
}

(async () => {
  const base = 'file://' + path;
  const states = await inspect(base + statesHash);
  console.log('states page:', states);
  // extract links from the states page DOM
  const { dom } = makeDom(base + statesHash);
  await waitForApp(dom);
  const links = [...dom.window.document.querySelectorAll('#app a[href]')]
    .map(a => a.getAttribute('href'))
    .filter(h => h.includes('?scenario=') && h.includes('#'));
  dom.window.close();
  const unique = [...new Set(links)];
  console.log('review links:', unique.length);
  const failures = [];
  const results = [];
  for (const href of unique) {
    const url = base + href.split('P-O.6.html').pop();
    const info = await inspect(url);
    results.push({ href, ...info });
    if (!info.ok || !info.heading) failures.push({ href, ...info });
  }
  console.log('rendered:', results.filter(r => r.ok && r.heading).length, '/', results.length);
  console.log('failures:', failures.length);
  for (const f of failures) console.log('FAIL', f.href, JSON.stringify(f));
  // print a compact sample
  for (const r of results.slice(0, 15)) console.log('OK', r.heading, '|', r.href);
})();
