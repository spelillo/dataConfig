const paths = {
  panel: 'M3 4H21V20H3Z M9 4V20',
  grid: 'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',
  layers: 'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',
  db: 'M3 6a9 3.5 0 1 0 18 0a9 3.5 0 1 0-18 0V18a9 3.5 0 0 0 18 0V6 M3 12a9 3.5 0 0 0 18 0',
  user: 'M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21V19Q4 15 9 15H15Q20 15 20 19V21',
  users:
    'M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M2 21V19Q2 15 7 15H11Q16 15 16 19V21 M16 3Q22 7 16 11M19 15Q22 16 22 21',
  help: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M9 9C9 5 16 5 15 10Q15 11 12 13V14 M12 17h.1',
  plus: 'M4 12H20M12 4V20',
  chevron: 'M6 9L12 15L18 9',
  arrow: 'M4 12H20M14 6L20 12L14 18',
  table: 'M3 4H21V20H3Z M3 10H21 M3 15H21 M10 10V20',
  key: 'M13 7a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M14 10L3 21H8V18H11V15',
  link: 'M10 13Q13 16 17 12L21 8A4 4 0 0 0 15 2L12 5M14 11Q11 8 7 12L3 16A4 4 0 0 0 9 22L12 19',
  hash: 'M10 3L6 21M18 3L14 21M4 9H21M3 15H20',
  type: 'M5 7V4H19V7M12 4V20M9 20H15',
  layout: 'M3 4H21V20H3ZM3 10H21M10 10V20',
  upload: 'M4 15V20H20V15M12 15V3M7 8L12 3L17 8',
  spark: 'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 2V8M16 5H22',
};

paths.file = 'M5 2H14L19 7V22H5ZM14 2V7H19M9 12H15M9 16H15';
paths.check = 'M4 12L9 17L20 6';
paths.download = 'M12 3V15M7 10L12 15L17 10M4 16V21H20V16';
paths.back = 'M20 12H4M10 6L4 12L10 18';
paths.eye = 'M2 12Q12 -1 22 12Q12 25 2 12ZM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6';
paths.more = 'M5 12h.1M12 12h.1M19 12h.1';
paths.history = 'M3 12a9 9 0 1 1 2 6M3 5V12H10M12 6v6l4 2';
paths.close = 'M6 6l12 12M6 18L18 6';
paths.search = 'M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14M15 15l6 6';
Object.assign(paths, {
  edit: 'M15 5l4 4M4 16L17 3l4 4L8 20l-5 1z',
  trash: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  archive: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
  clock: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 6v6l4 2',
  info: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 11v6M12 7v.1',
  save: 'M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6',
  settings: 'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h2m4 0h12M9 4v4m6 2v4M5 16v4',
});
function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + (paths[name] || paths.layers) + '"/></svg>'
  );
}
document.querySelectorAll('i[data-icon]').forEach((i) => (i.outerHTML = icon(i.dataset.icon)));
const app = document.querySelector('#app'),
  sheet = document.querySelector('#sheet');
const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
function toast(message) {
  const bar = document.getElementById('feedback');
  bar.textContent = message;
  bar.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (bar.hidden = true), 3700);
}
function closeModal() {
  if (sheet.open) sheet.close();
}
function modal(title, html) {
  closeModal();
  sheet.innerHTML =
    '<div class="between" style="margin-bottom:18px"><h2 id="sheet-title">' +
    esc(title) +
    '</h2><button id="sheet-close" aria-label="Close" onclick="closeModal()">' +
    icon('close') +
    '</button></div>' +
    html;
  sheet.showModal();
  return sheet;
}
document.getElementById('collapse').onclick = (e) => {
  const compact = document.body.classList.toggle('collapsed');
  e.currentTarget.setAttribute('aria-expanded', !compact);
  e.currentTarget.setAttribute('aria-label', compact ? 'Expand sidebar' : 'Collapse sidebar');
};
const scenario = new URLSearchParams(location.search).get('scenario') || '';
const key036 = 'dataConfig.WF036.1';
const alex = 'Alex Morgan';
function fixture() {
  const personal = { configs: [], datasets: [], events: [] };
  function config(w, n, name, count = 1, archived = false, imported = false) {
    const versions = Array.from({ length: count }, (_, i) => ({
      version: i + 1,
      status: i === 2 ? 'Draft' : 'Ready',
    }));
    w.configs.push({
      id: 'CFG-' + n,
      name,
      description:
        name === 'Retail Orders'
          ? 'Customer orders, discounts and purchase totals.'
          : 'Sample records for validation.',
      versions,
      archived,
      imported,
    });
  }
  function result(w, n, c, version, time, rows, size, formats = ['CSV']) {
    const { name, id: configId, imported } = w.configs.find((x) => x.id === 'CFG-' + c);
    const item = {
      sample: n,
      storageMB: Math.round(size * 17) / 10,
      downloadAllowed: true,
      name,
      configId,
      imported,
      version,
      date: '2026-12-' + time + ':00',
      rows,
      size,
      formats,
    };
    w.datasets.push({
      ...item,
      ...(name !== 'Retail Orders' ? { tables: [{ name, rows }] } : {}),
      id: 'DS-' + n,
      eventId: 'GEN-' + n,
    });
    w.events.push({ ...item, id: 'GEN-' + n, datasetId: 'DS-' + n, checkAll: true, status: 'Completed' });
  }
  config(personal, 1048, 'Retail Orders', 3);
  config(personal, 1047, 'Product Catalog', 1, true);
  result(personal, 1050, 1048, 2, '21T16:30', 50000, 4.2, ['CSV', 'JSON']);
  result(personal, 1049, 1048, 2, '21T14:15', 100000, 8.4, ['CSV', 'JSON']);
  result(personal, 1048, 1048, 1, '21T10:04', 100000, 2.8);
  result(personal, 1047, 1047, 1, '18T09:15', 25000, 1.2, ['JSON']);
  for (const [i, status] of ['Failed', 'Cancelled', 'Dataset Deleted', 'Configuration Deleted'].entries()) {
    const deleted = i === 3;
    personal.events.push({
      ...personal.events[2],
      id: 'GEN-' + (1046 - i),
      date: '2026-12-' + (17 - i) + 'T12:00:00Z',
      datasetId: null,
      checkAll: i === 2,
      status,
      ...(deleted ? { name: 'Customer Returns', configId: 'CFG-1043' } : {}),
    });
  }
  const sites = ['Retail QA', 'Banking Validation', 'Healthcare Testing'].map((name, i) => {
    const role = ['Owner', 'Edit', 'Read'][i],
      owner = [alex, 'Sarah Mitchell', 'James Wilson'][i];
    const members = [alex, 'Sarah Mitchell', 'James Wilson'].map((name, j) => ({
      name,
      email: name.split(' ')[0].toLowerCase() + '@example.com',
      role: name === owner ? 'Owner' : j === 0 ? role : j === 1 ? 'Edit' : 'Read',
      joined: '2026-12-0' + (j + 1) + 'T12:00:00',
    }));
    const s = {
      id: 'ST-00482' + (i + 1),
      name,
      role,
      owner,
      members,
      downloadAllowed: true,
      description: [
        'Validate checkout totals and returns before release.',
        'Review account balances and transaction data.',
        'Check appointment and scheduling data.',
      ][i],
      active: false,
      storageLimit: 500,
      configs: [],
      datasets: [],
      events: [],
      invites: [],
    };
    const c = 2048 + 100 * i;
    config(s, c, ['Store Returns', 'Bank Transactions', 'Appointments'][i]);
    result(s, c, c, 1, '20T13:00', 20000, 1.4);
    config(s, c + 2, ['Regional Sales', 'Checking Accounts', 'Clinic Locations'][i], 1, false, true);
    result(s, c + 2, c + 2, 1, '19T11:45', 10000, 0.9);
    return s;
  });
  if (scenario === 'download-denied') sites[2].downloadAllowed = false;
  if (scenario === 'no-destination') sites.splice(0, 2);
  if (scenario === 'same-name') sites[1].name = sites[0].name;
  const pendingSite =
    scenario.startsWith('invite-') && scenario !== 'invite-existing' ? sites.splice(1, 1)[0] : null;
  if (pendingSite) pendingSite.members = pendingSite.members.filter((m) => m.name !== alex);
  if (scenario === 'invite-existing') {
    sites[1].role = 'Read';
    sites[1].members[0].role = 'Read';
  }
  if (scenario === 'dataset-empty') {
    personal.datasets = [];
    personal.events = [];
  }
  if (scenario === 'history-removed') {
    personal.events = personal.events.filter((e) => e.id !== 'GEN-1049');
    personal.datasets.find((d) => d.id === 'DS-1049').eventId = null;
  }
  if (scenario === 'history-empty') {
    personal.events = [];
    personal.datasets.forEach((d) => (d.eventId = null));
  }
  return { personal, sites, scenario, pendingSite };
}
function load036() {
  try {
    if (!scenario && sessionStorage.getItem(key036)) return JSON.parse(sessionStorage.getItem(key036));
  } catch {}
  return fixture();
}
const state = load036();
function save() {
  if (!scenario)
    try {
      sessionStorage.setItem(key036, JSON.stringify(state));
    } catch {}
}
let scope = '',
  returnSite = '',
  notice = '';
function site() {
  return state.sites.find((s) => s.id === scope) || null;
}
function space() {
  return site() || state.personal;
}
function canEdit() {
  return !scope || ['Owner', 'Edit'].includes(site()?.role);
}
function isOwner() {
  return site()?.role === 'Owner';
}
function navigate(route) {
  if (location.hash === '#' + route) refresh();
  else location.hash = route;
}
function personal(route = 'datasets') {
  navigate(route);
}
function enterSite(id, route = 'overview') {
  navigate('site/' + id + '/' + route);
}
function go(route) {
  if (scope && !/^(sites|states|invite|site)(\/|$)/.test(route)) enterSite(scope, route);
  else personal(route);
}
function revokeAccess() {
  if (scope) state.sites = state.sites.filter((s) => s.id !== scope);
  save();
  closeModal();
  sheet.replaceChildren();
  app.replaceChildren();
  notice = 'This Site is no longer available to you.';
  history.replaceState(null, '', '#sites');
  refresh();
}
Object.assign(window, { app, sheet, state, esc });
const titles = {
  datasets: 'Datasets',
  details: 'Dataset Details',
  history: 'Generation History',
  sites: 'Sites',
  overview: 'Overview',
  members: 'Members',
  settings: 'Site settings',
  invite: 'Site invitation',
  workbench: 'Workbench',
  configuration: 'Configuration',
  copy: 'Copy to Site',
  replicate: 'Replicate',
  states: 'Review states',
};
function shell(page) {
  const s = site();
  const current =
    {
      details: 'datasets',
      history: 'workbench',
      copy: 'workbench',
      replicate: 'workbench',
      configuration: 'workbench',
      invite: 'sites',
    }[page] || page;
  const nav = (target, image, label = titles[target]) =>
    '<a href="#' +
    (s && target !== 'sites' ? 'site/' + s.id + '/' : '') +
    target +
    '" aria-label="' +
    label +
    '" ' +
    (target === current ? 'class="active" aria-current="page"' : '') +
    '>' +
    icon(image) +
    '<span class="nav-label">' +
    label +
    '</span></a>';
  const dashboard = s ? 'Personal Dashboard' : 'Dashboard';
  const home =
    '<a href="WF-032.html" aria-label="' +
    dashboard +
    '">' +
    icon('grid') +
    '<span class="nav-label">' +
    dashboard +
    '</span></a>';
  document.querySelector('#rail nav').innerHTML = s
    ? nav('sites', 'back', 'All Sites') +
      '<div class="site-links">' +
      nav('overview', 'grid') +
      nav('workbench', 'layers') +
      nav('datasets', 'db') +
      nav('members', 'users') +
      (isOwner() ? nav('settings', 'settings') : '') +
      '</div>' +
      home
    : home + nav('workbench', 'layers') + nav('datasets', 'db') + nav('sites', 'users');
  const context = s
    ? [icon('users') + ' Sites', '<strong>' + esc(s.name) + '</strong>']
    : [icon('user') + ' <span>Personal</span>'];
  if (current !== page) context.push(titles[current]);
  context.push(titles[page]);
  document.querySelector('#crumb').innerHTML =
    context.join('<b class="slash">/</b>') + (s ? '<small>Shared Site · ' + esc(s.role) + '</small>' : '');
  document.title = titles[page] + ' · ' + (s ? s.name : 'Personal') + ' · WF-036';
}
function refresh() {
  closeModal();
  sheet.replaceChildren();
  document.querySelectorAll(':popover-open').forEach((p) => p.hidePopover());
  const parts = location.hash.slice(1).split('/');
  const last = scope;
  scope = parts[0] === 'site' ? parts.splice(0, 2)[1] || 'missing' : '';
  if (scope && !site()) return revokeAccess();
  if (scope) returnSite = scope;
  let [page, id] = parts;
  if (!Object.hasOwn(titles, page)) page = scope ? 'overview' : 'datasets';
  if (!scope && ['overview', 'members', 'settings', 'replicate'].includes(page)) page = 'sites';
  if (scope && ['sites', 'states', 'invite', 'copy'].includes(page)) page = 'overview';
  if (scenario === 'downgrade' && scope && !state.downgraded) {
    state.downgraded = true;
    const s = site();
    s.role = 'Read';
    s.owner = 'Sarah Mitchell';
    s.members.forEach((m) => (m.role = m.name === s.owner ? 'Owner' : 'Read'));
    notice = 'Your access changed to Read. Site settings are only available to the Owner.';
    history.replaceState(null, '', '#site/' + scope + '/overview');
    return refresh();
  }
  delete app.dataset.tables;
  shell(page);
  const renderer = ['datasets', 'details', 'history'].includes(page)
    ? window.renderData
    : ['sites', 'overview', 'members', 'settings', 'invite'].includes(page)
      ? window.renderSites
      : page === 'states'
        ? renderStates
        : window.renderCopy;
  if (
    page === 'overview' &&
    !state.overviewChecked &&
    ['overview-loading', 'overview-error'].includes(scenario)
  ) {
    const idAtLoad = scope;
    const retry = () => {
      if (scope === idAtLoad && app.contains(promptBox)) {
        state.overviewChecked = true;
        refresh();
      }
    };
    app.innerHTML =
      '<section class="panel stack"><h1>' +
      esc(site().name) +
      '</h1>' +
      (scenario === 'overview-error'
        ? '<p role="alert">We couldn’t load this Site. Check your connection and try again.</p><button>Retry</button>'
        : '<p role="status">Loading Site overview…</p><progress aria-label="Loading"></progress>') +
      '</section>';
    const promptBox = app.firstElementChild;
    if (scenario === 'overview-error') promptBox.querySelector('button').onclick = retry;
    else setTimeout(retry, 1300);
    return;
  }
  renderer(page, id, parts[2]);
  if (scenario === 'preview-open-revoke' && page === 'details' && site()) {
    const trigger = document.createElement('button');
    trigger.textContent = 'Simulate access loss';
    trigger.onclick = revokeAccess;
    app.querySelector('.data036 header .actions')?.prepend(trigger);
  }
  if (page === 'invite' && scenario === 'invite-signin' && !state.verified) verifyInvitation();
  if (scenario === 'no-matches' && page === 'datasets' && !state.noMatch) {
    state.noMatch = true;
    const q = document.getElementById('data-q');
    q.value = 'DS-9999';
    q.dispatchEvent(new Event('input'));
  }
  if (notice) {
    const message = document.createElement('p');
    message.className = 'notice036';
    message.setAttribute('role', 'alert');
    message.tabIndex = -1;
    message.textContent = notice;
    app.prepend(message);
    notice = '';
    message.focus();
  } else if (last && page === 'sites' && returnSite) {
    const row = [...app.querySelectorAll('a,button')].find((b) => b.outerHTML.includes(returnSite));
    (row || app).focus();
  }
}
window.addEventListener('hashchange', () => {
  refresh();
  if (!sheet.open && !app.contains(document.activeElement)) {
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
});
document.querySelectorAll('[data-destination]').forEach(
  (b) =>
    (b.onclick = () => {
      b.closest('[popover]')?.hidePopover();
      modal(
        b.textContent.trim(),
        '<p>This destination is planned for WF-037. Your current work stays in this tab.</p>',
      );
    }),
);
function renderStates() {
  const owner = 'site/ST-004821/',
    editor = 'site/ST-004822/',
    reader = 'site/ST-004823/';
  const groups = [];
  const group = (title, route, entries) =>
    groups.push([title, entries.map(([label, sc, path]) => [label, sc || 'base', path || route])]);
  group('Personal datasets', 'datasets', [
    ['Two runs of Retail Orders v2'],
    ['Empty inventory', 'dataset-empty'],
    ['Loading', 'dataset-loading'],
    ['Load error and retry', 'dataset-retry'],
    ['No matches', 'no-matches'],
    ['Dataset retained after history deletion', 'history-removed', 'details/DS-1049'],
    ['Archived source', null, 'details/DS-1047'],
    ['Dataset Details', null, 'details/DS-1048'],
    ['Multi-format ZIP', null, 'details/DS-1049'],
  ]);
  group(
    'Preview a table',
    'details/DS-1048',
    ['empty', 'eight', '25', '26', 'wide', 'unsupported', 'failed'].map((k, i) => [
      [
        'No saved rows',
        'All 8 rows',
        'Exactly 25 rows',
        'First 25 of 26 rows',
        'Wide table',
        'Unsupported preview',
        'Preview error',
      ][i],
      'preview-' + k,
    ]),
  );
  group('Request a download', 'details/DS-1048', [
    ['Repeat retrieval'],
    ['Expired link', 'retrieval-expired'],
    ['Integrity check failed', 'retrieval-integrity'],
    ['Access revoked', 'retrieval-revoked', owner + 'details/DS-2048'],
  ]);
  group('Generation History', 'history', [
    ['All outcomes'],
    ['Dataset Deleted', null, 'history/GEN-1044'],
    ['Configuration Deleted', null, 'history/GEN-1043'],
    ['Empty history', 'history-empty'],
    ['Loading', 'history-loading'],
    ['Retry', 'history-retry'],
  ]);
  for (const type of ['dataset', 'history']) {
    const path = type === 'dataset' ? 'details/DS-1048' : 'history/GEN-1048';
    group(type === 'dataset' ? 'Delete a dataset' : 'Delete history only', path, [
      ['Review, cancel or confirm'],
      ['Failed deletion', type + '-delete-failed'],
      ['Unknown outcome', type + '-delete-unknown'],
      ['Revoked during review', type + '-delete-revoked', owner + path.replace('1048', '2048')],
    ]);
  }
  group('Find a Site', 'sites', [
    ['Your Sites'],
    ['No Sites yet', 'sites-empty'],
    ['Same name, different owners', 'same-name'],
    ['Loading', 'sites-loading'],
    ['Retry', 'sites-error'],
    ['Access lost', null, 'site/ST-000000/overview'],
  ]);
  group('Create a Site', 'sites', [
    ['Name and description', 'site-create'],
    ['Creation failed', 'site-create-error'],
    ['Uncertain result', 'site-create-unknown'],
    ['Access changed', 'site-create-access'],
    ['New Site', 'site-empty', owner + 'overview'],
  ]);
  group('Workspace access', owner + 'overview', [
    ['Owner · Retail QA'],
    ['Loading overview', 'overview-loading'],
    ['Retry overview', 'overview-error'],
    ['Edit · Banking Validation', null, editor + 'overview'],
    ['Read · Healthcare Testing', null, reader + 'overview'],
    ['Read · Empty Site', 'site-empty', reader + 'overview'],
    ['Owner · Imported and native results', null, owner + 'datasets'],
    ['Edit · Datasets', null, editor + 'datasets'],
    ['Edit · Workbench', null, editor + 'workbench'],
    ['Edit · History', null, editor + 'history'],
    ['Read · Datasets', null, reader + 'datasets'],
    ['Read · Workbench', null, reader + 'workbench'],
    ['Permission lost at retrieval', 'retrieval-denied', reader + 'details/DS-2248'],
    ['Download permission denied', 'download-denied', reader + 'details/DS-2248'],
    ['Read · History', null, reader + 'history'],
    ['Read · Settings denied', null, reader + 'settings'],
  ]);
  group('Collaborators', owner + 'members', [
    ['Manage access and invitations', 'site-pending'],
    ['Editor directory', null, editor + 'members'],
    ['Read directory', null, reader + 'members'],
    ['Invite as editor', null, editor + 'overview'],
  ]);
  group('Copy a saved version', 'copy/CFG-1048', [
    ['Versions and results', null, 'configuration/CFG-1048'],
    ['Choose a version and destination'],
    ['No eligible Sites', 'no-destination'],
    ['Same-name destinations', 'same-name'],
    ['Capacity exceeded', 'copy-capacity'],
    ['Missing file', 'copy-missing'],
    ['Changed selection', 'copy-changed'],
    ['Uncertain result', 'copy-unknown'],
    ['Access denied', 'copy-denied'],
  ]);
  group('Independent snapshot', owner + 'replicate/CFG-2050', [
    ['Site Workbench', null, owner + 'workbench'],
    ['Imported version', null, owner + 'configuration/CFG-2050'],
    ['Imported dataset', null, owner + 'details/DS-2050'],
    ['Imported history', null, owner + 'history/GEN-2050'],
    ['Replicate as Draft'],
    ['Replication failed', 'replicate-failed'],
    ['Permission changed', 'replicate-denied'],
  ]);
  group('Invitations', 'invite/demo', [
    ['Create and copy a link', 'site-invite', owner + 'overview'],
    ['Sign in and verify', 'invite-signin'],
    ['Join Site', 'invite-valid'],
    ['Access changes before joining', 'invite-changed'],
    ['Already a member', 'invite-existing'],
    ['Wrong account', 'invite-wrong'],
    ['Expired', 'invite-expired'],
    ['Revoked', 'invite-revoked'],
    ['Already used', 'invite-used'],
    ['Inviter removed', 'invite-inviter-revoked'],
  ]);
  group('Site settings', owner + 'settings', [
    ['Edit Site details'],
    ['Update failed', 'site-settings-error'],
    ['Review deletion', 'site-delete'],
    ['Active generation', 'site-delete-active'],
    ['Failed deletion', 'site-delete-error'],
    ['Uncertain result', 'site-delete-unknown'],
  ]);
  group('Access changes', owner + 'details/DS-2048', [
    ['Owner becomes a reader', 'downgrade', owner + 'settings'],
    ['Revoke during preview', 'preview-revoked'],
    ['Access lost with rows visible', 'preview-open-revoke'],
  ]);
  app.innerHTML =
    '<div class="intro"><h1>Datasets and Sites</h1><p>WF-036 · ' +
    groups.flatMap((g) => g[1]).length +
    ' desktop examples. Each link opens a fresh workspace. Use the named action to test its outcome.</p></div><div class="state-groups">' +
    groups
      .map(
        ([title, items], i) =>
          '<section class="panel"><h2>' +
          title +
          '</h2>' +
          items
            .map(
              ([label, sc, path], j) =>
                '<a href="WF-036.html?scenario=' +
                sc +
                '&amp;view=' +
                i +
                '-' +
                j +
                '#' +
                path +
                '">' +
                label +
                '</a>',
            )
            .join('') +
          '</section>',
      )
      .join('') +
    '</div>';
}

function verifyInvitation() {
  app.innerHTML =
    '<section class="panel stack invite-check"><h1>Continue to your invitation</h1><p>Use an individual account with the invited email address. Your invitation will stay open while you verify your email.</p><div class="actions"><button>Register</button><button class="primary">Sign in</button></div></section>';
  for (const b of app.querySelectorAll('button'))
    b.onclick = () => {
      app.innerHTML =
        '<section class="panel stack invite-check"><h1>Verify your email</h1><p>Continue as Alex Morgan with the verified address alex@example.com. You can review the Site and access level before joining.</p><div class="actions"><button onclick="verifyInvitation()">Back</button><button class="primary" id="verified">Continue with verified account</button></div></section>';
      document.querySelector('#verified').onclick = () => {
        state.verified = true;
        refresh();
      };
      document.querySelector('#verified').focus();
    };
}
