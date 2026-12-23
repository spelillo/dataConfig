const app = document.getElementById('app');
const sheet = document.getElementById('sheet');
function esc(v){ return String(v).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const groups = [],
  routes = new Map(),
  scenario = new URLSearchParams(location.search).get('scenario') || '';
const state = {
  scenario,
  name: 'Alex Morgan',
  email: 'alex@example.com',
  signedIn: !scenario.startsWith('guest-'),
  returnPage: 'dashboard',
};
Object.assign(window, { app, state, esc, sheet });
function register(title, items, render) {
  groups.push({ title, items });
  for (const [label, page] of items) if (!routes.has(page)) routes.set(page, { label, render, title });
}
const visitors = new Set([
  'welcome',
  'login',
  'register',
  'account-type',
  'verify',
  'reset',
  'reset-verify',
  'reset-password',
  'retention-closed',
  'closed',
  'retention-warning',
  'retention-reminder',
  'expired',
]);
function go(page) {
  if (page === 'help' && !state.page.startsWith('help')) state.helpReturn = state.returnPage = state.page;
  if (page === 'account' && ['dashboard', 'usage', 'billing', 'onboarding'].includes(state.page))
    state.returnPage = state.page;
  if (location.hash === '#' + page) refresh();
  else location.hash = page;
}
function refresh() {
  closeModal();
  document.querySelectorAll(':popover-open').forEach((e) => e.hidePopover());
  let page = location.hash.slice(1) || 'welcome';
  if (page !== 'states' && !routes.has(page)) page = 'welcome';
  if (['closed', 'expired', 'login'].includes(page)) window.clearHelpSession?.();
  if (state.closed && state.page === 'verify' && state.verified && page === 'onboarding')
    state.closed = false;
  if (state.page === 'logout' && !state.signedIn) state.loggedOut = true;
  if (state.loggedOut && state.signedIn && ['login', 'verify'].includes(state.page)) state.loggedOut = false;
  if (
    (state.closed || state.loggedOut) &&
    !visitors.has(page) &&
    page !== 'states' &&
    !page.startsWith('help')
  ) {
    page = state.closed ? 'closed' : 'login';
    history.replaceState(null, '', '#' + page);
  }
  if (page === 'onboarding' && state.firstTime === undefined) state.firstTime = true;
  const item = routes.get(page);
  state.page = page;
  if (visitors.has(page)) state.signedIn = false;
  else if (page.startsWith('help') && (state.loggedOut || state.closed)) state.signedIn = false;
  else if (!page.startsWith('help')) state.signedIn = true;
  const guest = !state.signedIn || page === 'states';
  document.body.classList.toggle('visitor', guest);
  const title =
    {
      dashboard: 'Dashboard',
      account: 'Account',
      usage: 'Usage',
      billing: 'Billing',
      help: 'Help',
      profile: 'Profile and settings',
      onboarding: 'Getting started',
      states: 'Review states',
    }[page] || item?.label;
  document.title = title + ' · WF-037 · dataConfig';
  document.querySelector('#crumb').innerHTML =
    icon('user') + '<span>Personal</span><b class="slash">/</b>' + esc(title);
  document.querySelector('#rail nav').innerHTML = [
    ['Dashboard', 'grid', '#dashboard'],
    ['Workbench', 'layers', 'WF-035.html'],
    ['Datasets', 'db', 'WF-036.html'],
    ['Sites', 'users', 'WF-036.html#sites'],
  ]
    .map(
      ([name, img, path]) =>
        '<a href="' +
        path +
        '" aria-label="' +
        name +
        '" ' +
        (page === name.toLowerCase() ? 'class="active" aria-current="page"' : '') +
        '>' +
        icon(img) +
        '<span class="nav-label">' +
        name +
        '</span></a>',
    )
    .join('');
  const prof = document.querySelector('#profile');
  prof.innerHTML =
    esc(state.name.split(' ')[0] + ' ' + (state.name.split(' ')[1]?.[0] || '') + '.') + icon('chevron');
  prof.setAttribute('aria-label', state.name + ' account menu');
  document.querySelector('#rail .help').classList.toggle('active', page.startsWith('help'));
  document.querySelector('#topbar .guest:is(button)').hidden = page.startsWith('help');
  document.getElementById('create037')?.remove();
  updateMeter();
  app.replaceChildren();
  if (page === 'states') {
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    app.innerHTML =
      '<section class="stack"><h1>Individual account</h1><p>WF-037 · ' +
      total +
      ' desktop examples. Each opens with independent sample data.</p><div class="state-groups">' +
      groups
        .map(
          ({ title, items }, i) =>
            '<section class="panel"><h2>' +
            esc(title) +
            '</h2>' +
            items
              .map(
                ([label, path, sc], j) =>
                  '<a href="?scenario=' +
                  encodeURIComponent(sc || 'base') +
                  '&amp;view=' +
                  i +
                  '-' +
                  j +
                  '#' +
                  path +
                  '">' +
                  esc(label) +
                  '</a>',
              )
              .join('') +
            '</section>',
        )
        .join('') +
      '</div></section>';
  } else item.render(page);
  if (page.startsWith('help') && state.runActive) {
    app.insertAdjacentHTML(
      'afterbegin',
      '<aside class="notice between run037"><strong>Retail Orders · Generation in progress</strong><div class="row"><a href="#active-run">Return to progress</a><button id="stop037">Cancel generation</button></div></aside>',
    );
    document.querySelector('#stop037').onclick = () => {
      modal(
        'Cancel generation?',
        '<p>This run cannot resume. No partial dataset will be delivered.</p><div class="actions"><button onclick="closeModal()">Keep running</button><button class="danger" id="confirm037">Cancel generation</button></div>',
      );
      document.querySelector('#confirm037').onclick = () => {
        state.runActive = false;
        state.runStopped = true;
        state.helpReturn = 'dashboard';
        closeModal();
        document.querySelector('.run037').remove();
        toast('Generation cancelled. Your support draft is still here.');
      };
    };
  }
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-destination]');
  if (btn) go(btn.dataset.destination);
});
window.addEventListener('hashchange', () => {
  refresh();
  if (!sheet.open && !app.contains(document.activeElement)) app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
function balance() {
  const sc = state.retried ? '' : scenario;
  const pct =
    { 'credits-low': 20, 'credits-last': 0.5, 'credits-empty': 0 }[sc] ?? (state.firstTime ? 100 : 72);
  const free = sc === 'free',
    unknown = sc === 'usage-error' || sc === 'usage-loading';
  const left = unknown ? 'Unavailable' : free ? '5,000 rows' : pct === 0.5 ? '&lt;1%' : pct + '%';
  return {
    pct,
    free,
    unknown,
    left,
    title: free ? 'Free allowance' : 'Beta credits',
    status: unknown
      ? ''
      : free
        ? 'Up to 5,000 output rows'
        : pct === 0
          ? 'All beta credits used'
          : pct <= 20
            ? 'Low credits'
            : '',
    tone: unknown || free ? '' : pct === 0 ? 'stop' : pct <= 20 ? 'low' : '',
  };
}
function updateMeter() {
  const { pct, free, unknown, left, title, status, tone } = balance(),
    b = document.querySelector('.credits');
  b.className = 'credits ' + tone;
  b.style.setProperty('--level', unknown ? 0 : free ? 100 : pct);
  b.innerHTML =
    '<span class="credit">' +
    title +
    ' <span>' +
    left +
    '</span></span><span class="compact">' +
    (unknown ? '?' : free ? 'Free' : left) +
    '</span>' +
    (unknown || free ? '' : '<span class="bar"></span>') +
    '<span class="nav-label">' +
    status +
    '</span>';
  b.setAttribute(
    'aria-label',
    title + ' · ' + left.replace('&lt;', 'less than ') + (unknown || free ? '' : ' remaining') + ' ' + status,
  );
  document.querySelector('#credit-summary').innerHTML =
    '<h2>' +
    title +
    '</h2><p>' +
    (unknown
      ? 'Beta credits unavailable'
      : free
        ? status
        : left + ' remaining · ' + (pct === 0.5 ? '&gt;99' : 100 - pct) + '% used') +
    '</p><button data-destination="usage">View usage</button>';
}
register(
  'Usage and billing',
  [
    ['Usage', 'usage'],
    ['Billing', 'billing'],
    ['Loading', 'usage', 'usage-loading'],
    ['Unavailable and retry', 'usage', 'usage-error'],
    ['20% remaining', 'usage', 'credits-low'],
    ['Below 1%', 'usage', 'credits-last'],
    ['No credits left', 'usage', 'credits-empty'],
    ['Request exceeds credits', 'usage', 'shortfall'],
    ['Free allowance', 'usage', 'free'],
  ],
  usage,
);
register(
  'Storage',
  [
    ['80% used', 'usage', 'storage-80'],
    ['90% used', 'usage', 'storage-90'],
    ['Full storage', 'usage', 'storage-100'],
    ['Generation exceeds space', 'usage', 'storage-generate'],
    ['Upload exceeds space', 'usage', 'storage-upload'],
  ],
  usage,
);
function usage(page) {
  const { pct, free, unknown, left, title, status, tone } = balance();
  const used =
    state.firstTime || ['first-save', 'empty-after', 'first', 'save-failed'].includes(scenario)
      ? 0
      : ({
          'storage-80': 80,
          'storage-90': 90,
          'storage-100': 100,
          'storage-generate': 94,
          'storage-upload': 94,
        }[scenario] ?? 28.2);
  const manage = '<a class="outline" href="WF-036.html#datasets">Manage datasets</a>';
  const back = '<a class="link" href="#dashboard">← Dashboard</a>';
  if (page === 'billing') {
    app.innerHTML =
      '<section class="stack narrow037">' +
      back +
      '<h1>Billing</h1><section class="panel stack"><h2>Individual · ' +
      (free ? 'Free' : 'Beta') +
      '</h2><p>No paid subscription or automatic charges. ' +
      (free
        ? 'Your free allowance covers up to 5,000 output rows.'
        : 'Beta credits expire when the beta ends. You’ll move to the free allowance without automatic enrollment in a paid plan.') +
      '</p><a class="outline" href="#usage">View usage</a></section><a href="#help">Get help with billing</a></section>';
    return;
  }
  app.innerHTML =
    '<section class="stack summary037">' +
    back +
    '<h1>Usage</h1><p>Your personal account excludes activity in shared Sites.</p><div id="capacity"></div></section>';
  const box = app.querySelector('#capacity');
  if (unknown) {
    const wait = scenario === 'usage-loading';
    box.innerHTML = wait
      ? '<p class="panel" role="status">Checking credits and storage…</p>'
      : '<div class="panel stack"><h2>Beta credits unavailable</h2><p role="alert">We couldn’t confirm your balance or storage. Your saved work is still available.</p><div class="row"><button onclick="state.retried=true;refresh()">Retry</button>' +
        manage +
        '</div></div>';
    if (wait)
      setTimeout(() => {
        if (box.isConnected) {
          state.retried = true;
          refresh();
        }
      }, 1300);
    return;
  }
  const storageTone = used >= 90 ? 'stop' : used >= 80 ? 'low' : '';
  const history =
    state.firstTime || ['first', 'save-failed'].includes(scenario)
      ? [0, 0, 0]
      : scenario === 'first-save'
        ? [1, 0, 0]
        : [scenario === 'recent' ? 9 : 6, 8, '475,000'];
  box.innerHTML = `<div class="capacity-grid">
 <section class="panel stack ${tone}"><div class="row">${icon('spark')}<h2>${title}</h2></div>
 <h3>${free ? 'Up to 5,000 output rows' : left + ' remaining'}</h3>
 ${free ? '' : `<progress aria-label="Beta credits remaining" value="${pct}" max="100"></progress><div class="between"><strong>${status}</strong><span>${pct === 0.5 ? '&gt;99' : 100 - pct}% used</span></div>`}
 <p>${free ? 'Beta credits have expired. You’re on the free allowance with no paid enrollment.' : pct === 0 ? 'You’ve used all your beta credits. You can still edit configurations and download saved datasets.' : 'Beta credits cover generation. We check each request before you approve it. Downloads use no credits.'}</p>
 <div><a class="outline" href="#billing">View billing</a></div></section>
 <section class="panel stack ${storageTone}"><div class="row">${icon('db')}<h2>Current storage</h2></div><h3>${used} MB of 100 MB</h3><progress aria-label="Storage used" value="${used}" max="100"></progress><div class="between"><strong>${used}% used</strong><span>${+(100 - used).toFixed(1)} MB available</span></div>
 <p>${used === 100 ? 'Storage limit reached. You can still download or delete saved files.' : used >= 90 ? 'Storage nearly full. Free up space before your next large request.' : used >= 80 ? 'Approaching storage limit. Review saved datasets to free up space.' : 'Storage includes retained personal data. Download size can differ from storage used.'}</p><div>${manage}</div></section></div>
 <section class="panel stack"><h2>Lifetime activity</h2><dl class="metrics037">${['Configurations created', 'Datasets generated', 'Rows generated'].map((label, i) => '<div><dt>' + label + '</dt><dd>' + history[i] + '</dd></div>').join('')}</dl><p>Includes deleted work. Versions, previews and repeat downloads don’t increase these totals.</p></section>`;
  if (!state.checked && ['storage-generate', 'storage-upload', 'shortfall'].includes(scenario)) {
    state.checked = true;
    const short = scenario === 'shortfall';
    modal(
      short ? 'More credits needed' : scenario === 'storage-upload' ? 'Upload paused' : 'Generation paused',
      '<div class="stack"><p role="alert">' +
        (short
          ? 'This request exceeds your remaining beta credits. Reduce the row count and check again. Your configuration is saved.'
          : 'You don’t have enough available storage to complete this action. Delete existing datasets to free up space.') +
        '</p><div class="actions"><button onclick="closeModal()">Cancel</button>' +
        (short ? '<a class="primary" href="WF-035.html#original/review">Adjust request</a>' : manage) +
        '</div></div>',
    );
  }
}
register(
  'Personal dashboard',
  [
    ['Dashboard', 'dashboard'],
    ['First visit', 'dashboard', 'first'],
    ['First autosave', 'dashboard', 'first-save'],
    ['Save failed', 'dashboard', 'save-failed'],
    ['Recent work and versions', 'dashboard', 'recent'],
    ['Run needs clarification', 'dashboard', 'clarify'],
    ['Stopped generation', 'dashboard', 'stopped'],
    ['Empty after deletion', 'dashboard', 'empty-after'],
    ['Loading inventory', 'dashboard', 'inventory-loading'],
    ['Inventory unavailable', 'dashboard', 'inventory-error'],
  ],
  dashboard,
);
function dashboard() {
  const create = 'WF-035.html#start/choose',
    resume = 'WF-035.html?example=' + (scenario === 'first-save' ? 'first-save' : 'returning') + '#editor/3';

  const s = state.inventoryReady ? '' : scenario;
  document
    .querySelector('#profile')
    .insertAdjacentHTML(
      'beforebegin',
      '<a id="create037" class="primary" href="' + create + '">' + icon('plus') + 'New Configuration</a>',
    );
  app.innerHTML = '<section class="stack summary037"></section>';
  const box = app.firstChild;
  if (['inventory-error', 'inventory-loading'].includes(s)) {
    box.innerHTML =
      '<h1>Personal dashboard</h1>' +
      (s === 'inventory-error'
        ? '<div class="panel stack"><p role="alert">We couldn’t load your personal work. Try again to check your saved items.</p><div class="row"><button class="primary" onclick="state.inventoryReady=true;refresh()">Retry</button><button onclick="go(\'help\')">Get help</button></div></div>'
        : '<p role="status" class="panel">Loading personal inventory…</p>');
    if (s === 'inventory-loading')
      setTimeout(() => {
        if (box.isConnected) {
          state.inventoryReady = true;
          refresh();
        }
      }, 1100);
    return;
  }
  const first = state.firstTime || s === 'first' || s === 'save-failed',
    deleted = s === 'empty-after';
  const name = esc(state.name.split(' ')[0]);
  if (first || deleted) {
    box.innerHTML = `<div class="panel stack welcome037"><h1>${deleted ? 'Your workspace is empty' : 'Welcome, ' + name}</h1><p>${deleted ? 'You have no saved configurations or datasets. You can still review retained generation history.' : 'Create reusable tables, relationships and rules for your first dataset.'}</p>
 ${s === 'save-failed' ? '<p class="notice error" role="alert">Your first draft hasn’t been saved. Return to the editor to retry.</p><a href="WF-035.html?example=save-failed#editor/3">Return to editor</a>' : ''}
 <div class="row"><a class="primary" href="${create}">Create ${deleted ? 'a' : 'your first'} configuration ${icon('arrow')}</a>${deleted ? '<a href="WF-034.html">Generation History</a>' : '<a href="#onboarding">Personalize suggestions</a>'}</div></div>`;
    return;
  }
  const only = s === 'first-save',
    many = s === 'recent';
  const metrics = only
    ? [1, 0, 0, '0 MB']
    : many
      ? [7, 4, '275,000', '28.2 MB']
      : [2, 4, '275,000', '28.2 MB'];
  const task =
    s === 'clarify'
      ? [
          'Generation needs your input',
          'Retail Orders · Waiting for an answer',
          'Answer question',
          'WF-035.html?example=run#run/clarify',
        ]
      : s === 'stopped'
        ? [
            'Generation stopped',
            'Retail Orders · No partial output was saved',
            'View details',
            'WF-036.html#history/GEN-1045',
          ]
        : [
            'Continue Working',
            many
              ? 'Inventory Management · Draft v1 · Step 3 of 5'
              : 'Retail Orders · Draft v' + (only ? 1 : 3) + ' · Step 3 of 5',
            'Resume',
            many ? 'WF-035.html?example=inventory-draft#editor/3' : resume,
          ];
  const configs = many
    ? [
        'Retail Orders',
        'Member Directory',
        'Order Fulfillment',
        'Product Returns',
        'Store Locations',
        'Promotion Codes',
      ]
    : ['Store Locations'];
  const data = [
    [1050, 'Retail Orders', 2, '50,000', 'Dec 21, 4:30 PM'],
    [1049, 'Retail Orders', 2, '100,000', 'Dec 21, 2:15 PM'],
    [1048, 'Retail Orders', 1, '100,000', 'Dec 21, 10:04 AM'],
    [1047, 'Product Catalog', 1, '25,000', 'Dec 18, 9:15 AM'],
  ];
  function recent(title, path, headers, body) {
    return `<section class="stack"><div class="between"><h2>Recent ${title}</h2><a class="row" href="${path}">View all ${title.toLowerCase()} ${icon('arrow')}</a></div><div class="panel list-panel"><table aria-label="Recent ${title}"><thead><tr>${headers.map((h) => '<th>' + h + '</th>').join('')}</tr></thead><tbody>${body}</tbody></table></div></section>`;
  }
  box.classList.add('inventory');
  box.innerHTML = `<h1>Welcome back, ${name}</h1><dl class="metrics037">${['Configurations', 'Datasets', 'Rows stored', 'Storage used'].map((k, i) => '<div class="panel"><dt>' + k + ' ' + icon(['layers', 'db', 'table', 'file'][i]) + '</dt><dd>' + metrics[i] + '</dd></div>').join('')}</dl>
 <h2>${task[0]}</h2><div class="panel between"><div><strong>${task[1]}</strong><p>${task[2] === 'Resume' ? 'Last edited 10 minutes ago' : 'Review this generation before continuing.'}</p></div><a class="primary" href="${task[3]}">${task[2]} ${icon('arrow')}</a></div>`;
  if (only) return;
  box.innerHTML += recent(
    'Configurations',
    'WF-035.html?example=mixed#list',
    ['Configuration', 'Version', 'Status', 'Last activity', 'Action'],
    configs
      .slice(0, 5)
      .map(
        (c, i) =>
          `<tr><td><strong>${c}</strong></td><td>${many && !i ? 'v3 · v2' : 'v1'}</td><td>${many && !i ? '<span class="badge">Draft</span> · ' : ''}<span class="success">Ready</span></td><td>${i + 1} hour${i ? 's' : ''} ago</td><td class="row">${many && !i ? '<a href="' + resume + '">Resume v3</a><a class="outline" href="WF-035.html?example=run#run/review">Review &amp; Generate v2</a>' : '<button data-review="' + i + '">Review &amp; Generate</button>'}</td></tr>`,
      )
      .join(''),
  );
  box.innerHTML += recent(
    'Datasets',
    'WF-036.html#datasets',
    ['Source configuration', 'Version', 'Rows', 'Completed', 'Action'],
    data
      .map(
        ([id, c, v, n, date]) =>
          `<tr><td><a href="WF-036.html#details/DS-${id}">${c} · DS-${id}</a></td><td>v${v}</td><td>${n}</td><td>${date}</td><td><button data-download="${id}" aria-label="Download ZIP for DS-${id}">Download ZIP</button></td></tr>`,
      )
      .join(''),
  );
  for (const b of box.querySelectorAll('[data-review]'))
    b.onclick = () =>
      modal(
        configs[b.dataset.review] + ' · v1',
        '<div class="stack"><p>Ready for review · Personal · CSV · 10,000 rows</p><p>Check your settings and available capacity before approving generation.</p><button onclick="closeModal()">Return to dashboard</button></div>',
      );
  for (const b of box.querySelectorAll('[data-download]'))
    b.onclick = () => {
      const id = b.dataset.download;
      modal('Checking download', '<p role="status">Verifying access and file integrity…</p>');
      const request = sheet.firstChild;
      setTimeout(() => {
        if (sheet.open && sheet.firstChild === request)
          modal(
            'Download ready',
            '<div class="stack"><p>DS-' +
              id +
              ' · Original ZIP verified. This simulated retrieval uses no generation credits.</p><button onclick="closeModal()">Done</button></div>',
          );
      }, 350);
    };
}

register(
  'Session and return',
  [
    ['Session expired', 'expired'],
    ['Help during generation', 'active-run'],
  ],
  (page) => {
    if (page === 'expired') {
      state.loggedOut = true;
      app.innerHTML =
        '<section class="panel narrow037 stack"><h1>Sign in again</h1><p>Your session expired. Sign in to check the latest status of your saved work.</p><div class="row"><a href="#login" class="primary">Sign in</a><button onclick="go(\'help\')">Get help</button></div></section>';
      return;
    }
    if (state.runStopped) {
      go('dashboard');
      return;
    }
    state.runActive = true;
    app.innerHTML =
      '<section class="stack narrow037"><h1>Generation in progress</h1><section class="panel stack"><h2>Retail Orders · v2</h2><p>Generating rows. Opening Help keeps this run active.</p><div class="row"><button onclick="go(\'help\')">Get help</button><a href="WF-035.html?example=run#run/progress" class="primary">View generation progress</a></div></section></section>';
  },
);

function closeModal(){ if (sheet && sheet.open) sheet.close(); }
window.closeModal = closeModal;
