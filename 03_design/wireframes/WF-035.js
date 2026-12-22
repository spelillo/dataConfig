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
const example = new URLSearchParams(location.search).get('example');
const storageKey = 'dataConfig.WF035.1' + (example ? '.example' : '');
function fresh(name, version) {
  return {
    name,
    version,
    ready: false,
    draft: true,
    threshold: false,
    seed: 42,
    format: 'CSV',
    preview: false,
    step: 1,
  };
}
function original() {
  const v1 = { ...fresh('Retail Orders', 1), ready: true, draft: false, id: 'CFG-1048' };
  return {
    id: v1.id,
    configs: [
      {
        id: v1.id,
        name: v1.name,
        description: 'Linked customers, orders and line items for retail testing.',
        versions: [v1],
        results: [{ id: 'DS-1048', event: 'GEN-1048', version: 1, rows: 100000 }],
        activity: 0,
        log: ['v1 approved · 10% off every order', 'GEN-1048 completed · DS-1048 saved'],
      },
    ],
    filter: 'All',
    search: '',
    sort: 'Recent',
    recent: 0,
  };
}
let book = original();
if (example) {
  const c = book.configs[0];
  if (['first-save','returning','inventory-draft'].includes(example)) {
    const returning = example === 'returning';
    if (!returning) {
      if (example === 'inventory-draft') {
        c.name = 'Inventory Management';
        c.id = book.id = 'CFG-1047';
        c.description = 'Products, warehouses and stock movements.';
      }
      c.versions = [];
      c.results = [];
      c.log = [];
    } else {
      c.versions.push({ ...fresh(c.name, 2), id: c.id, ready: true, draft: false, threshold: true });
      c.results.push({id:'DS-1049',event:'GEN-1049',version:2,rows:100000},{id:'DS-1050',event:'GEN-1050',version:2,rows:50000});
    }
    const version = returning ? 3 : 1;
    c.draft = { ...fresh(c.name, version), id: c.id, step: 3, threshold: returning };
    if (example === 'inventory-draft') c.draft.initialTables = ['Products', 'Warehouses', 'StockMovements'];
    c.log.push('Draft v' + version + ' saved');
    book.workspace = JSON.parse(JSON.stringify(c.draft));
  } else if (example === 'mixed') {
    c.draft = { ...fresh(c.name, 2), id: c.id, step: 3 };
    c.log.push('Draft v2 created from v1');
    for (const [name, id, initialTables, archived] of [
      ['Inventory Management', 'CFG-1047', ['Products', 'Warehouses', 'StockMovements'], false],
      ['Personal Budget', 'CFG-1046', ['Accounts', 'Transactions', 'Categories'], true],
    ]) {
      const draft = { ...fresh(name, 1), id, initialTables };
      book.configs.push({
        id,
        name,
        description: initialTables.join(' · '),
        draft,
        versions: [],
        log: archived ? ['Draft saved', 'Configuration archived'] : ['Draft saved'],
        results: [],
        archived,
        activity: 0,
      });
    }
  } else if (['run', 'dependency', 'credits', 'capacity'].includes(example)) {
    c.versions.push({ ...fresh(c.name, 2), id: c.id, ready: true, draft: false, threshold: true });
    c.log.push('v2 approved · 10% off subtotals of $100 or more');
    book.workspace = JSON.parse(JSON.stringify(c.versions[1]));
  } else if (
    [
      'draft',
      'threshold',
      'preview',
      'preview-error',
      'save-failed',
      'conflict',
      'recalibrate',
      'unsupported',
      'mismatch',
      'cycle',
      'contradiction',
      'behavior-conflict',
      'proposal',
      'approval-fail',
      'approval-stale',
    ].includes(example)
  ) {
    c.draft = { ...fresh(c.name, 2), id: c.id, threshold: example === 'threshold', step: 3 };
    if (example.startsWith('preview'))
      Object.assign(c.draft, {
        previewEnabled: true,
        preview: example === 'preview',
        previewStatus: example === 'preview' ? 'current' : 'failed',
      });
    if (example === 'recalibrate')
      c.draft.profile = { version: 1, summary: 'Moderate repeat purchases. Limited seasonal evidence.' };

    c.log.push('Draft v2 created from v1');
    book.workspace = JSON.parse(JSON.stringify(c.draft));
    if (example === 'conflict' || example === 'save-failed')
      book.workspace.editorSaveFailure = example === 'conflict' ? 'conflict' : 'failure';
  } else if (example === 'archived') c.archived = true;
  else if (example === 'replicate') {
    book.serial = 2;
    c.id = book.id = 'CFG-1050';
    c.name = 'Retail Orders copy';
    c.description = 'Replicated from Retail QA · Imported snapshot v1';
    c.versions = [];
    c.results = [];
    c.log = ['Independent Draft created from snapshot'];
    c.draft = { ...fresh(c.name, 1), id: c.id };
    book.workspace = c.draft;
  }
} else
  try {
    book = JSON.parse(sessionStorage.getItem(storageKey)) || book;
  } catch {}
const current = () => book.configs.find((c) => c.id === book.id);
const clone = (value) => JSON.parse(JSON.stringify(value));
const state = book.workspace
  ? clone(book.workspace)
  : clone(current()?.versions[0] || fresh('Retail Orders', 2));
function replaceStateWith(data) {
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, clone(data));
}
function save() {
  const c = current();
  if (c && c.id === state.id && !state.ready && !c.archived && !state.editorSaveFailure && state.draft)
    c.draft = clone(state);
  book.workspace = state;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(book));
  } catch {
    toast('Changes will last only while this page stays open.');
  }
}
function change(c, message) {
  c.activity = ++book.recent;
  c.log.push(message);
}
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
function go(route) {
  closeModal();
  if (location.hash === '#' + route) renderRoute();
  else location.hash = route;
}
function selectConfig(id) {
  if (book.id !== id) {
    save();
    book.id = id;
    const c = current();
    replaceStateWith(c.draft || c.versions.at(-1));
    state.archived = !!c.archived;
  }
  save();
}
function openVersion(n, route = 'editor/1') {
  const c = current(),
    v = c?.versions.find((v) => v.version === n);
  if (!v) return;
  replaceStateWith(v);
  state.archived = !!c.archived;
  save();
  go(route);
}
function loadDraft() {
  const c = current();
  if (!c?.draft || c.archived) return go('versions');
  replaceStateWith(c.draft);
  save();
  go('editor/' + state.step);
}
function newDraft() {
  const c = current();
  if (!c || c.archived) return go('list');
  if (c.draft) return loadDraft();
  const source = c.versions.find((v) => v.version === state.version) || c.versions.at(-1);
  const version = c.versions.at(-1).version + 1;
  replaceStateWith({ ...source, version, ready: false, draft: true, step: 1, preview: false });
  change(c, 'Draft v' + version + ' created from v' + source.version);
  save();
  go('editor/1');
}
function startDraft(name, description) {
  const id = 'CFG-' + (1049 + (book.serial || 0));
  book.serial = (book.serial || 0) + 1;
  const c = { id, name, description: description || '', versions: [], log: [], results: [] };
  book.configs.push(c);
  book.id = id;
  book.filter = 'All';
  book.search = '';
  replaceStateWith({ ...fresh(name, 1), id, description });
  change(c, 'Draft v1 saved');
  save();
  go('editor/1');
}
function approveVersion() {
  const c = current();
  if (
    !c ||
    c.archived ||
    state.editorSaveFailure ||
    state.ready ||
    c.versions.some((v) => v.version === state.version)
  )
    return;
  state.ready = true;
  state.draft = false;
  state.active = false;
  c.versions.push(clone(state));
  delete c.draft;
  change(
    c,
    'v' +
      state.version +
      ' approved · ' +
      (state.threshold ? '10% off subtotals of $100 or more' : 'Configuration frozen'),
  );
  save();
}
function recordResult(result) {
  const c = current();
  if (!c || !state.ready || c.archived || c.results.some((r) => r.event === result.event)) return;
  c.results.push({ ...result, version: state.version });
  change(c, result.event + ' completed · ' + result.id + ' saved');
  save();
}
let initialFixture = !!example;
window.addEventListener('beforeunload', (e) => {
  if (state.editorSaveFailure) {
    e.preventDefault();
    e.returnValue = '';
  }
});
function renderRoute() {
  const seedExample = initialFixture;
  initialFixture = false;
  closeModal();
  const [route, step] = location.hash.slice(1).split('/');
  const c = current();
  if (c && state.editorSaveFailure && route !== 'editor' && route !== 'states' && !sheet.open) {
    const hash = 'editor/' + (state.step || 1);
    const d = modal(
      'Leave with unsaved changes?',
      '<div class="stack"><p>Your last save did not finish. Stay to resolve it or discard local changes and return to the last saved draft.</p><div class="actions"><button autofocus id="unsaved-stay">Keep editing</button><button class="danger" id="discard-local">Discard changes</button></div></div>',
    );
    let discard = false;
    d.addEventListener(
      'close',
      () => {
        if (!discard) go(hash);
      },
      { once: true },
    );
    d.querySelector('#unsaved-stay').onclick = closeModal;
    d.querySelector('#discard-local').onclick = () => {
      discard = true;
      replaceStateWith(c.draft);
      save();
      closeModal();
      renderRoute();
    };
    return;
  }
  if (route === 'original') {
    const retail = book.configs.find((c) => c.id === 'CFG-1048');
    if (!retail) return inventory('deleted');
    selectConfig(retail.id);
    const target = step === 'review' ? 'run/review' : 'editor/1';
    history.replaceState(null, '', '#' + target);
    return openVersion(1, target);
  }
  const titles = {
    start: 'New Configuration',
    editor: 'Configuration editor',
    run: 'Review & Generate',
    versions: 'Versions',
    list: 'Configurations',
    states: 'Wireframe index',
  };
  document.getElementById('crumb').textContent =
    route === 'start' &&
    ['calibrate', 'profile', 'gate-fail', 'gate-pass', 'gate-flag', 'sample'].includes(step)
      ? 'Historical calibration'
      : titles[route] || 'Configurations';
  document.title = 'WF-035 · ' + (titles[route] || 'Configurations') + ' — dataConfig';
  app.innerHTML = '';
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  if (route === 'states') return renderStates();
  if (route === 'start' && step === 'calibrate' && state.ready && !example) {
    if (!c || c.archived) return inventory('denied');
    app.innerHTML =
      '<section class="panel stack"><h1>Historical calibration</h1><p>Open a draft before changing how this version uses historical data.</p><div><button class="primary" onclick="newDraft()">Open editable draft</button></div></section>';
    return;
  }
  if (route === 'start') return renderStart(step || 'choose');
  if (route === 'versions' && c) return versions(step);
  if ((route === 'editor' || route === 'run') && c) {
    if (c.archived && route === 'run') return versions();
    if (!state.id || state.id !== c.id) replaceStateWith(c.draft || c.versions.at(-1));
    if (c.archived) state.archived = true;
    if (seedExample && route === 'run' && state.ready) demoRun(step);
    if (route === 'editor') {
      renderEditor(step || '1');
      if (seedExample && example === 'proposal') document.querySelector('#ed-suggest')?.click();
    } else {
      renderRun(step || 'review');
      if (seedExample && example?.startsWith('approval-')) {
        const select = document.querySelector('#approvalOutcome');
        select.value = example.slice(9);
        select.closest('details').open = true;
      }
    }
    return;
  }
  inventory(step);
}
window.addEventListener('hashchange', renderRoute);
document.getElementById('collapse').onclick = (e) => {
  const compact = document.body.classList.toggle('collapsed');
  e.currentTarget.setAttribute('aria-expanded', !compact);
  e.currentTarget.setAttribute('aria-label', compact ? 'Expand sidebar' : 'Collapse sidebar');
};
document.querySelectorAll('[data-destination]').forEach(
  (button) =>
    (button.onclick = () => {
      button.closest('[popover]')?.hidePopover();
      if (['datasets', 'sites'].includes(button.dataset.destination)) {
        location.href = 'WF-036.html#' + button.dataset.destination;
        return;
      }
      location.href = 'WF-037.html#' + button.dataset.destination;
    }),
);
Object.assign(window, {
  app,
  state,
  esc,
  save,
  icon,
  go,
  toast,
  modal,
  closeModal,
  loadDraft,
  newDraft,
  startDraft,
  approveVersion,
  recordResult,
});
const steps = [
  'Structure',
  'Relationships',
  'Data Rules',
  'Distributions & Behavior',
  'Generation Preferences',
];
const plusButton =
  '<button class="primary" onclick="go(\'start/choose\')">' + icon('plus') + 'New Configuration</button>';
const historyButton = '<a class="outline" href="WF-034.html">' + icon('history') + 'Generation History</a>';
function inventory(mode) {
  const head =
    '<div class="between intro"><div><h1>Configurations</h1><p>Manage saved versions and prepare your next dataset.</p></div><div class="actions">' +
    historyButton +
    plusButton +
    '</div></div>';
  const alerts = {
    empty: [
      'layers',
      'Create your first configuration',
      'Start with a template, import a schema or define your own tables.',
      plusButton,
    ],
    loading: ['clock', 'Loading configurations…', 'Checking your personal workspace.', ''],
    error: [
      'info',
      'Configurations could not load',
      'Your saved work is unchanged. Check your connection and try again.',
      '<button onclick="go(\'list/loading\')">Retry</button>',
    ],
    revoked: [
      'info',
      'Access changed',
      'Deletion was blocked. Check your current access before continuing.',
      '<button onclick="go(\'list\')">Refresh configurations</button>',
    ],
    denied: [
      'info',
      'Site unavailable',
      'Your access to this Site has changed. Return to your personal configurations.',
      '<button onclick="go(\'list\')">Return to Personal</button>',
    ],
    deleted: [
      'check',
      'Configuration deleted',
      'Access to its versions and saved files has ended. Allow up to 30 days for permanent removal.',
      '<button onclick="go(\'list\')">View configurations</button>',
    ],
  };
  if (!book.configs.length && !alerts[mode]) mode = 'empty';
  if (alerts[mode]) {
    const [symbol, title, text, action] = alerts[mode];
    const removed =
      mode === 'deleted' && book.deleted?.length
        ? '<div class="notice" style="margin:0 auto 16px;max-width:500px">' +
          book.deleted.map((e) => esc(e) + ' · Configuration Deleted').join('<br>') +
          '</div>'
        : '';
    app.innerHTML =
      '<div class="inventory">' +
      (mode === 'denied' ? '<h1>Workspace access</h1>' : head) +
      '<section class="panel empty" role="status"><div class="tile">' +
      icon(symbol) +
      '</div><h2>' +
      title +
      '</h2><p>' +
      text +
      '</p>' +
      removed +
      action +
      '</section></div>';
    if (mode === 'loading')
      setTimeout(() => {
        if (location.hash === '#list/loading') go('list');
      }, 1100);
    return;
  }
  app.innerHTML = `<div class="inventory">${head}
 <div class="filters"><label class="find">Search configurations${icon('search')}<input id="query" type="search" value="${esc(book.search)}" placeholder="Name or configuration ID"></label>
 <label>Status<select id="filter"><option>All</option><option>Draft</option><option>Ready</option><option>Archived</option></select></label>
 <label>Sort by<select id="sort"><option value="Recent">Last activity</option><option value="Name">Name A–Z</option></select></label>
 <button id="clear">Clear filters</button></div><section id="matches"></section></div>`;
  const lookup = (id) => document.getElementById(id);
  lookup('filter').value = book.filter;
  lookup('sort').value = book.sort;
  function draw() {
    const entries = book.configs
      .filter(
        (c) =>
          (c.name + ' ' + c.id).toLowerCase().includes(book.search.trim().toLowerCase()) &&
          (book.filter === 'All' ||
            (c.archived
              ? book.filter === 'Archived'
              : book.filter === 'Draft'
                ? !!c.draft
                : book.filter === 'Ready' && c.versions.length)),
      )
      .sort((a, b) => (book.sort === 'Name' ? a.name.localeCompare(b.name) : b.activity - a.activity));
    const count = entries.length;
    if (!count) {
      lookup('matches').innerHTML =
        '<div class="empty panel" role="status"><h2>No matching configurations</h2><p>Try a different name or ID, or clear your filters.</p><button onclick="document.getElementById(\'clear\').click()">Clear search and filters</button></div>';
      return;
    }
    const chosen = entries.find((c) => c.id === book.id) || entries[0];
    lookup('matches').innerHTML =
      `<div class="small muted" role="status">${count} configuration${count === 1 ? '' : 's'}</div><div class="panel list-panel"><table aria-label="Personal configurations"><thead><tr><th>Configuration</th><th>Version &amp; status</th><th>Last activity</th><th class="right">Actions</th></tr></thead><tbody>${entries
        .map((c) => {
          const choose = "selectConfig('" + c.id + "');";
          const ready = c.versions.at(-1);
          return `<tr><td><div class="row"><span class="tile">${icon('layers')}</span><div class="inventory-name"><button class="link config-name" onclick="${choose}go('versions')">${esc(c.name)}</button><div class="eyebrow">${c.id}</div><p>${esc(c.description)}</p></div></div></td>
   <td>${c.archived ? '<span class="badge">Archived</span>' : (c.draft ? '<span class="badge">v' + c.draft.version + ' · Draft</span><br>' : '') + (ready ? '<span class="badge success">' + icon('check') + 'v' + ready.version + ' · Ready</span>' : '')}</td>
   <td>${c.activity ? 'Just now' : 'Dec 21, 2026<p>10:00 AM</p>'}</td>
   <td><div class="actions"><button onclick="${choose}go('versions')">Versions</button>${c.archived ? `<button onclick="${choose}archiveConfig()">Restore</button>` : c.draft ? `<button class="primary" onclick="${choose}loadDraft()">Resume v${c.draft.version} ${icon('arrow')}</button>` : `<button class="outline" onclick="${choose}openVersion(${ready.version},'run/review')">Review &amp; Generate ${icon('arrow')}</button>`}<button aria-label="Actions for ${esc(c.name)}" onclick="${choose}configMenu()">${icon('more')}</button></div></td></tr>`;
        })
        .join('')}</tbody></table></div>${summary(chosen)}`;
  }
  lookup('query').oninput = (e) => {
    book.search = e.target.value;
    save();
    draw();
  };
  for (const key of ['sort', 'filter'])
    lookup(key).onchange = (e) => {
      book[key] = e.target.value;
      save();
      draw();
    };
  lookup('clear').onclick = () => {
    Object.assign(book, { search: '', sort: 'Recent', filter: 'All' });
    save();
    inventory();
    lookup('query').focus();
  };
  draw();
}
function summary(c) {
  const v = c.versions.at(-1),
    r = c.results.at(-1);
  const choose = "selectConfig('" + c.id + "');";
  return `<div class="bottom"><section class="panel stack"><div class="between"><h2 class="headline">${esc(c.name)}</h2><button class="link" onclick="${choose}go('versions')">All versions ${icon('arrow')}</button></div>
 ${
   c.archived
     ? '<p>Archived configurations keep their versions, saved datasets and history. Restore to resume work.</p>'
     : c.draft
       ? `<div class="between"><div><span class="badge">Draft v${c.draft.version}</span><p>Step ${c.draft.step} · ${steps[c.draft.step - 1]}</p></div><button onclick="${choose}loadDraft()">Resume draft</button></div>`
       : `<p>Start a draft to change the tables or rules. Your approved version and its datasets will stay available.</p>
 <div><button class="outline" onclick="${choose}newDraft()">${icon('edit')} Edit as new Draft</button></div>`
 }
 ${v ? `<div class="between version" style="border-top:1px solid var(--line)"><div class="row"><span class="badge success">Ready v${v.version}</span><span class="muted small">${esc(v.format)} · Seed ${esc(v.seed)}</span></div><button class="link" onclick="${choose}openVersion(${v.version},'${c.archived ? 'editor/1' : 'run/review'}')">${c.archived ? 'Inspect' : 'Review &amp; Generate'} v${v.version} ${icon('arrow')}</button></div>` : ''}</section>
 <section class="panel stack"><h2>Latest dataset</h2>${
   r
     ? `<div class="row file"><span class="tile">${icon('db')}</span><div><strong>${esc(r.id)}</strong><p class="small">v${r.version} · ${Number(r.rows).toLocaleString('en-US')} rows · ${esc(r.event)} · ${esc(r.status || 'ZIP ready')}</p></div></div>
 ${r.id === 'DS-1048' ? '<a class="row small" href="WF-033.html">View dataset details ' + icon('arrow') + '</a>' : '<p class="small">Saved in this desktop example. See the version log for the original run.</p>'}`
     : '<p>Results will appear after a successful generation.</p>'
 }</section></div>`;
}
function versions(mode) {
  const c = current(),
    name = esc(c.name);
  app.innerHTML = `<div class="inventory stack">
 <div><button class="link" onclick="go('list')">${icon('back')}Configurations</button></div>
 <div class="between"><div><h1 class="headline">${name}</h1><p>${c.id} · Personal ${c.archived ? '· Archived' : ''}</p></div>
 <div class="actions">${c.archived ? '<button onclick="archiveConfig()">Restore</button>' : c.draft ? '<button class="primary" onclick="loadDraft()">Resume v' + c.draft.version + icon('arrow') + '</button>' : '<button class="primary" onclick="newDraft()">' + icon('edit') + ' Edit as new Draft</button>'}<button aria-label="Configuration actions" onclick="configMenu()">${icon('more')}</button></div></div>
 ${c.archived ? '<div class="notice">Restore this configuration before editing or generating. Existing datasets and history are still available.</div>' : ''}
 ${c.lastEvent && c.lastEvent.phase !== 'denied' ? `<div class="notice between">${esc(c.lastEvent.id)} · ${esc(c.lastEvent.phase.replaceAll('-', ' '))} <button onclick="openVersion(${c.lastEvent.version},'run/progress')">View run</button></div>` : ''}
 <section class="panel"><h2>Versions</h2>
 ${c.draft ? `<div class="version between"><div><div class="version-title"><b>v${c.draft.version}</b><span class="badge">Draft</span></div><p>Step ${c.draft.step} · ${steps[c.draft.step - 1]}</p></div>${c.archived ? '' : `<button onclick="loadDraft()">Resume draft</button>`}</div>` : ''}
 ${[...c.versions]
   .reverse()
   .map(
     (
       v,
     ) => `<div class="version between"><div><div class="version-title"><b>v${v.version}</b><span class="badge success">Ready</span></div><p>${v.threshold ? '10% off subtotals of $100 or more' : v.id === 'CFG-1048' && !v.editor ? '10% off every order' : 'Approved settings'} · ${esc(v.format)} · Seed ${esc(v.seed)}</p></div>
 <div class="actions"><button onclick="openVersion(${v.version})">${icon('eye')} View v${v.version}</button>${c.archived ? '' : `<button onclick="openVersion(${v.version},'run/review')">Review &amp; Generate v${v.version}</button>`}</div></div>`,
   )
   .join('')}</section>
 <div class="bottom" style="margin-top:0"><section class="panel"><h2>Change log</h2>${c.log
   .slice()
   .reverse()
   .map((item) => '<div class="log">' + esc(item) + '</div>')
   .join('')}</section>
 <section class="panel stack"><h2>Saved results</h2>${c.results.length ? c.results.map((r) => `<div class="file"><strong>${r.id === 'DS-1048' ? '<a href="WF-033.html">DS-1048</a>' : esc(r.id)}</strong> · v${r.version}<p class="small">${esc(r.event)} · ${Number(r.rows).toLocaleString('en-US')} rows · ${esc(r.status || 'ZIP ready')}</p></div>`).join('') : '<p>No results yet.</p>'}${historyButton}</section></div>
 </div>`;
  if (mode === 'archive') archiveConfig();
  if (mode?.startsWith('delete')) deleteConfig(mode.slice(7));
}
function configMenu() {
  const c = current();
  modal(
    c.name,
    `<div class="stack"><button onclick="go('versions')">${icon('layers')} Versions and change log</button>
 ${c.id === 'CFG-1048' && c.name === 'Retail Orders' ? '<a class="outline" href="WF-036.html#copy/CFG-1048">Copy to Site</a>' : ''}
 <button onclick="archiveConfig()">${icon('archive')}${c.archived ? 'Restore' : 'Archive'} configuration</button>
 <button class="error" onclick="deleteConfig()">${icon('trash')}Delete configuration</button></div>`,
  );
}
function archiveConfig() {
  const c = current();
  if (c.active) return deleteConfig('active');
  const verb = c.archived ? 'Restore' : 'Archive';
  const d = modal(
    verb + ' ' + c.name + '?',
    `<div class="stack"><p>${c.archived ? 'Restore every version to its previous status. No generation will start.' : 'All versions will be archived. Editing and generation will be unavailable until you restore this configuration. Your history and datasets will remain accessible.'}</p><div class="actions"><button autofocus onclick="closeModal()">Cancel</button><button id="archive-action" class="primary">${verb}</button></div></div>`,
  );
  d.querySelector('#archive-action').onclick = () => {
    c.archived = !c.archived;
    state.archived = c.archived;
    book.filter = 'All';
    change(c, c.archived ? 'Configuration archived' : 'Configuration restored');
    save();
    go('versions');
    toast(verb + 'd ' + c.name);
  };
}
function deleteConfig(mode = '') {
  const c = current();
  if (mode === 'active' || c.active || state.active) {
    modal(
      'Generation in progress',
      '<div class="stack"><p>Wait for the active run to finish or cancel it from Generation Progress. Review the affected results again before deleting.</p><div class="actions"><button autofocus onclick="closeModal()">Cancel</button><button onclick="go(\'versions\')">Back to versions</button></div></div>',
    );
    return;
  }
  const d = modal(
    'Delete ' + c.name + '?',
    `<form id="delete-form" class="stack">
 <div class="notice"><strong>Personal · ${c.id}</strong><br>All versions · ${[...c.versions, c.draft]
   .filter(Boolean)
   .map((v) => 'v' + v.version)
   .join(
     ', ',
   )}<br>${c.results.length ? c.results.map((r) => esc(r.id) + ' · ' + Number(r.rows).toLocaleString('en-US') + ' rows · ZIP').join('<br>') : 'No saved datasets'}</div>
 <p>Access to this configuration, its datasets and download links ends immediately. Permanent removal includes backups and replicas within 30 days. This cannot be undone.</p>
 <p>Retained events will show <b>Configuration Deleted</b>. Independent copies and lifetime counts will stay intact.</p>
 <label>Type DELETE to confirm<input autocomplete="off" id="confirm-word" required></label>
 <div id="delete-check" role="alert" hidden></div>
 <div class="actions"><button type="button" autofocus onclick="closeModal()">Cancel</button><button id="delete-final" class="danger" disabled>Delete configuration</button></div></form>`,
  );
  const confirm = d.querySelector('#delete-final'),
    input = d.querySelector('#confirm-word');
  input.oninput = () => (confirm.disabled = input.value !== 'DELETE');
  d.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    if (input.value !== 'DELETE' || confirm.disabled) return;
    confirm.disabled = true;
    if (mode === 'denied' || current() !== c) {
      closeModal();
      go('list/revoked');
      return;
    }
    if (mode === 'failed' || mode === 'unknown') {
      const unknown = mode === 'unknown';
      const box = d.querySelector('#delete-check');
      box.hidden = false;
      box.className = 'notice error';
      box.innerHTML =
        (unknown
          ? 'We could not confirm deletion. Check the outcome before trying again.'
          : 'Deletion failed. Your configuration is still available.') +
        ' <button type="button">' +
        (unknown ? 'Check status' : 'Review again') +
        '</button>';
      input.disabled = true;
      box.querySelector('button').onclick = () => {
        deleteConfig();
        const check = d.querySelector('#delete-check');
        check.hidden = false;
        check.className = 'notice';
        check.textContent = 'Configuration still available. Review the current list of affected files again.';
      };
      return;
    }
    book.deleted = c.results.map((r) => r.event);
    book.configs = book.configs.filter((item) => item !== c);
    book.id = book.configs[0]?.id;
    replaceStateWith(current()?.draft || current()?.versions.at(-1) || {});
    save();
    closeModal();
    go('list/deleted');
  };
}

// The review gallery uses fresh examples, separate from the working tab's saved draft.
function renderStates() {
  const groups = [
    [
      'Configurations',
      'base',
      [
        ['list', 'Configurations'],
        ['list', 'Mixed statuses and sorting', 'mixed'],
        ['versions', 'Versions & change log'],
        ['original/view', 'Read-only v1'],
        ['list/empty', 'Empty workspace'],
        ['list/loading', 'Loading'],
        ['list/error', 'Lookup failure'],
        ['list/denied', 'Site access lost'],
        ['versions/archive', 'Archive review'],
        ['versions', 'Restore archived configuration', 'archived'],
        ['editor/1', 'Replicated draft', 'replicate'],
      ],
    ],
    [
      'Create a draft',
      'base',
      [
        ['start/choose', 'Three ways to start'],
        ['start/template', 'Template browser'],
        ['start/import', 'Schema import & mapping'],
        ['start/scratch', 'Manual or dave-assisted setup'],
      ],
    ],
    [
      'Historical calibration',
      'draft',
      [
        ['start/calibrate', 'Choose related data'],
        ['start/sample', 'Local sample & replacements'],
        ['start/gate-pass', 'Privacy check passed'],
        ['start/gate-flag', 'Human review required'],
        ['start/gate-fail', 'Transmission blocked'],
        ['start/profile', 'Derived profile review'],
        ['start/calibrate', 'Recalibrate a prior profile', 'recalibrate'],
      ],
    ],
    [
      'Five-step editor',
      'draft',
      [
        ...steps.map((name, i) => ['editor/' + (i + 1), i + 1 + ' · ' + name]),
        ['editor/3', 'Compare the $100 threshold', 'threshold'],
        ['editor/4', 'Current preview', 'preview'],
        ['editor/1', 'Save failed', 'save-failed'],
        ['editor/2', 'Revision conflict', 'conflict'],
        ['editor/5', 'Preview unavailable', 'preview-error'],
      ],
    ],
    [
      'Corrections',
      'draft',
      [
        ['editor/1', 'Unsupported field type', 'unsupported'],
        ['editor/2', 'Mismatched key types', 'mismatch'],
        ['editor/2', 'Circular dependency', 'cycle'],
        ['editor/3', 'Conflicting discounts', 'contradiction'],
        ['editor/4', 'Behavior conflicts with order limit', 'behavior-conflict'],
        ['editor/1', 'dave field proposal', 'proposal'],
        ['run/review', 'Approval failed', 'approval-fail'],
        ['run/review', 'Stale revision', 'approval-stale'],
      ],
    ],
    [
      'Approval & preflight',
      'run',
      [
        ['run/review', 'Approve the edited draft', 'threshold'],
        ['run/review', 'Inspect an approved version'],
        ['run/settings', 'Scope, formats & checks'],
        ['run/preflight', 'Review resolved dependencies', 'dependency'],
        ['run/preflight', 'Storage blocked', 'capacity'],
        ['run/preflight', 'Credits blocked', 'credits'],
      ],
    ],
    [
      'Generation',
      'run',
      [
        ['run/queued', 'Waiting in queue'],
        ['run/progress', 'Running'],
        ['run/indeterminate', 'Progress unavailable'],
        ['run/interrupted', 'Confirmed interruption'],
        ['run/clarify', 'Clarification needed'],
        ['run/revised', 'Approve a changed request'],
        ['run/retry', 'Recoverable failure'],
        ['run/unknown', 'Unknown status'],
        ['run/failed', 'Terminal failure'],
        ['run/cancelled', 'Cancelled'],
        ['run/validating', 'Check-All in progress'],
        ['run/repairing', 'Repair & revalidation'],
        ['run/check-failed', 'Check-All failed'],
      ],
    ],
    [
      'Results',
      'run',
      [
        ['run/packaging', 'Packaging'],
        ['run/packaging-failed', 'Packaging failed'],
        ['run/results', 'Accepted ZIP'],
        ['run/retrieved', 'Browser handoff'],
      ],
    ],
    [
      'Configuration deletion',
      'base',
      [
        ['versions/delete', 'Impact review'],
        ['versions/delete-active', 'Active run blocks deletion'],
        ['versions/delete-failed', 'Failure after confirmation'],
        ['versions/delete-unknown', 'Uncertain outcome'],
        ['versions/delete-denied', 'Access lost at confirmation'],
      ],
    ],
  ];
  app.innerHTML = `<div class="inventory stack"><div class="between"><h1>Workbench review</h1><a class="outline" href="WF-035.html">Return to Workbench</a></div><p>WF-035 · Desktop examples use fictional data. Each link opens an isolated example. Return here with the browser Back button.</p><div class="state-groups">${groups.map(([heading, mode, links]) => `<section class="panel"><h2>${heading}</h2>${links.map(([route, label, fixture]) => `<a href="WF-035.html?example=${fixture || mode}&amp;view=${route}#${route}">${label}</a>`).join('')}</section>`).join('')}</div></div>`;
}
function syncEvent(e) {
  const c = current();
  if (!c || c.id !== state.id) return;
  c.active = [
    'queued',
    'running',
    'clarify',
    'revised',
    'retry',
    'validating',
    'repairing',
    'unknown',
  ].includes(e.phase);
  state.active = c.active;
  c.lastEvent = { version: state.version, phase: e.phase, id: e.id };
  const result = c.results.find((r) => r.event === e.id);
  if (e.phase === 'denied') {
    c.results = c.results.filter((r) => r.event !== e.id);
    c.log = c.log.filter((item) => !item.includes(e.dataset));
    return;
  }
  if (!['packaging', 'packaging-failed', 'results', 'retrieved'].includes(e.phase)) return;
  const status =
    e.phase === 'packaging' ? 'Packaging' : e.phase === 'packaging-failed' ? 'Delivery blocked' : 'ZIP ready';
  if (result) result.status = status;
  else {
    c.results.push({
      id: e.dataset,
      event: e.id,
      version: state.version,
      rows: e.q.counts.reduce((sum, n, i) => sum + (e.q.resolved[i] ? Number(n) : 0), 0),
      status,
    });
    change(c, e.id + ' passed Check-All · ' + e.dataset);
  }
}
