(function () {
  'use strict';

  const style = document.createElement('style');
  style.textContent = `
    .wc036{display:grid;gap:20px;max-width:1080px;margin:auto}
    .wc036 .wc-head p{margin:7px 0 0}
    .wc036 .wc-subtitle{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
    .wc036 .wc-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(270px,1fr);gap:18px;align-items:start}
    .wc036 .wc-filters{display:grid;grid-template-columns:1.55fr 1fr 1fr auto;gap:12px;align-items:end}
    .wc036 .wc-panel-table{padding:0;overflow:auto}
    .wc036 .wc-panel-table th,.wc036 .wc-panel-table td{padding:14px 17px;text-align:left}
    .wc036 .wc-panel-table th:last-child,.wc036 .wc-panel-table td:last-child{text-align:right}
    .wc036 .wc-table-label{color:#555b65;font-size:12px;margin-top:4px}
    .wc036 .wc-name{font-weight:600;color:#162456;text-align:left;padding:0;min-height:0}
    .wc036 .wc-tags{display:flex;gap:6px;flex-wrap:wrap}
    .wc036 .wc-compact{display:grid;gap:9px}
    .wc036 .wc-compact p{line-height:1.55;font-size:13px}
    .wc036 .wc-radio{display:flex;gap:10px;align-items:flex-start;cursor:pointer;border:1px solid #e0e3e8;border-radius:9px;padding:13px}
    .wc036 .wc-radio input{width:auto;margin-top:3px;flex:none}
    .wc036 .wc-radio:has(input:checked){border-color:#8495b8;background:#f5f7fb}
    .wc036 .wc-radio strong{font-weight:600}
    .wc036 .wc-radio small{display:block;color:#555b65;margin-top:4px;line-height:1.45}
    .wc036 .wc-summary{display:grid;grid-template-columns:1fr auto;gap:14px;align-items:start;padding:14px 0;border-bottom:1px solid #e5e7eb}
    .wc036 .wc-summary:last-child{border-bottom:0}
    .wc036 .wc-summary strong{font-size:14px}
    .wc036 .wc-meta{display:grid;grid-template-columns:1fr 1fr;gap:12px 8px;margin:0;font-size:13px}
    .wc036 .wc-meta dt{color:#555b65}
    .wc036 .wc-meta dd{margin:0;font-weight:550;text-align:right;overflow-wrap:anywhere}
    .wc036 .wc-identity{padding:15px;border:1px solid #e5e7eb;border-radius:10px;background:#f9fafb;display:grid;gap:6px}
    .wc036 .wc-state-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:15px}
    .wc036 .wc-copy-progress{min-height:22px}
    .wc036 .wc-selection{display:grid;gap:10px}
    .wc036 .wc-note{font-size:13px;color:#555b65;line-height:1.6}
    .wc036 .wc-textarea{width:100%;min-height:95px;font:inherit;padding:10px;border-radius:8px;border:1px solid #dfe2e7}
    .wc036 .wc-divider{border:0;border-top:1px solid #e5e7eb;margin:4px 0}
    .wc036 .wc-empty{padding:32px;text-align:center}
    .wc036 .wc-empty p{margin:8px auto 16px;max-width:500px}
    .wc036 .wc-row-icon{width:40px;height:40px;display:grid;place-items:center;border-radius:8px;background:#e9ecf6;color:#162456;flex:none}
    .wc036 .wc-row-icon svg{width:22px;height:22px}
    .wc036 .wc-actions-wrap{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
  `;
  document.head.append(style);

  const filters = new Map();
  const flow = new Map();
  let sequence = Date.now() % 10000;
  let revision = 0;

  const safe = esc;
  const h = (text) => safe(text ?? '');
  const fmt = (n) => Number(n || 0).toLocaleString('en-US');
  const num = (n) => Number(n || 0);
  const currentKey = () => site()?.id || 'personal';
  const statusBadge = (text) =>
    '<span class="badge ' +
    (text === 'Ready' || text === 'Imported · Read-only' ? 'success' : '') +
    '">' +
    h(text) +
    '</span>';
  const btn = (id, label, cls = 'outline', disabled = false) =>
    '<button id="' + id + '" class="' + cls + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>';
  const itemId = (prefix, target) => {
    let id;
    do {
      id = prefix + '-' + (3000 + ++sequence);
    } while (target.some((x) => x.id === id));
    return id;
  };
  const configById = (id) => space().configs.find((c) => c.id === id);
  const eligibleSites = () => state.sites.filter((s) => s.role === 'Owner' || s.role === 'Edit');
  const route = (page, id) => page + (id ? '/' + id : '');
  const block = (heading, detail, back = 'workbench') => {
    app.innerHTML =
      '<section class="wc036"><div class="panel wc-empty"><h1>' +
      h(heading) +
      '</h1><p role="alert">' +
      h(detail) +
      '</p>' +
      btn('wc-back', 'Return to configurations') +
      '</div></section>';
    app.querySelector('#wc-back').onclick = () => go(back);
  };
  function render(title, subtitle, content, actions = '') {
    app.innerHTML =
      '<section class="wc036"><div class="between wc-head"><div><h1>' +
      h(title) +
      '</h1><p class="muted">' +
      h(subtitle) +
      '</p></div><div class="wc-actions-wrap">' +
      actions +
      '</div></div>' +
      content +
      '</section>';
  }
  function bind(id, fn) {
    const element = app.querySelector('#' + id);
    if (element) element.addEventListener('click', fn);
  }
  function binds(attribute, fn) {
    app
      .querySelectorAll('[' + attribute + ']')
      .forEach((el) => el.addEventListener('click', () => fn(el.getAttribute(attribute), el)));
  }
  function backToConfiguration(id) {
    go(route('configuration', id));
  }
  function spaceName() {
    return site()?.name || 'Personal';
  }
  function versions(c) {
    return [...(c.versions || [])].sort((a, b) => b.version - a.version);
  }
  function configStatus(c) {
    return c.archived
      ? 'Archived'
      : c.imported
        ? 'Imported · Read-only'
        : versions(c).some((v) => v.status === 'Draft')
          ? 'Draft'
          : 'Ready';
  }
  function setFilter(data) {
    filters.set(currentKey(), data);
  }
  function useFilter() {
    return filters.get(currentKey()) || { q: '', kind: 'All', sort: 'Recent' };
  }
  function filterRows(c, f) {
    const q = f.q.toLowerCase().trim(),
      status = configStatus(c);
    return (
      (!q || (c.name + ' ' + c.id + ' ' + (c.description || '')).toLowerCase().includes(q)) &&
      (f.kind === 'All' ||
        f.kind === status ||
        (!c.archived && !c.imported && f.kind === 'Ready' && versions(c).some((v) => v.status === 'Ready')))
    );
  }

  function workbench() {
    const s = space(),
      f = useFilter();
    const configs = s.configs
      .filter((c) => filterRows(c, f))
      .sort((a, b) => (f.sort === 'Name' ? a.name.localeCompare(b.name) : num(b.activity) - num(a.activity)));
    const empty = !s.configs.length;
    render(
      'Configurations',
      spaceName() + ' · Saved configurations and versions',
      '<div class="wc-filters"><label>Search configurations<input type="search" id="wc-search" placeholder="Name or configuration ID" value="' +
        h(f.q) +
        '"></label><label>Status<select id="wc-filter">' +
        ['All', 'Draft', 'Ready', 'Archived', 'Imported · Read-only']
          .map((x) => '<option' + (f.kind === x ? ' selected' : '') + '>' + h(x) + '</option>')
          .join('') +
        '</select></label><label>Sort by<select id="wc-sort">' +
        ['Recent', 'Name']
          .map((x) => '<option' + (f.sort === x ? ' selected' : '') + '>' + x + '</option>')
          .join('') +
        '</select></label>' +
        btn('wc-clear', 'Clear filters') +
        '</div><p class="small muted" role="status">' +
        fmt(configs.length) +
        ' configuration' +
        (configs.length === 1 ? '' : 's') +
        '</p>' +
        (configs.length
          ? '<section class="panel wc-panel-table"><table aria-label="Configurations"><thead><tr><th>Configuration</th><th>Versions</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
            configs
              .map(
                (c) =>
                  '<tr><td><div class="row"><span class="wc-row-icon">' +
                  icon('layers') +
                  '</span><div><button class="link wc-name" data-config="' +
                  h(c.id) +
                  '">' +
                  h(c.name) +
                  '</button><p class="wc-table-label">' +
                  h(c.id) +
                  ' · ' +
                  h(c.description || 'Saved configuration') +
                  '</p></div></div></td><td><div class="wc-tags">' +
                  versions(c)
                    .map((v) => '<span class="badge">v' + h(v.version) + ' · ' + h(v.status) + '</span>')
                    .join('') +
                  '</div></td><td>' +
                  statusBadge(configStatus(c)) +
                  '</td><td><div class="wc-actions-wrap"><button data-config="' +
                  h(c.id) +
                  '">View versions</button>' +
                  (!site() && !c.imported
                    ? '<button data-copy="' + h(c.id) + '">Copy to Site</button>'
                    : site() && c.imported && canEdit()
                      ? '<button data-replicate="' + h(c.id) + '">Replicate</button>'
                      : '') +
                  '</div></td></tr>',
              )
              .join('') +
            '</tbody></table></section>'
          : '<div class="panel wc-empty"><h2>' +
            (empty ? 'No configurations yet' : 'No matching configurations') +
            '</h2><p>' +
            (empty
              ? 'Configurations created or copied into this workspace appear here.'
              : 'Try another search or clear your filters.') +
            '</p>' +
            (!empty
              ? btn('wc-empty-clear', 'Clear filters')
              : canEdit()
                ? btn('wc-empty-create', 'New Configuration', 'primary')
                : '') +
            '</div>'),
      btn('wc-history', 'Generation History') +
        (canEdit() ? btn('wc-create', icon('plus') + ' New Configuration', 'primary') : ''),
    );
    const apply = () => {
      setFilter({
        q: app.querySelector('#wc-search').value,
        kind: app.querySelector('#wc-filter').value,
        sort: app.querySelector('#wc-sort').value,
      });
      workbench();
    };
    const search = app.querySelector('#wc-search');
    search.oninput = () => {
      const pos = search.selectionStart;
      apply();
      const next = app.querySelector('#wc-search');
      next.focus();
      next.setSelectionRange(pos, pos);
    };
    app.querySelector('#wc-filter').onchange = apply;
    app.querySelector('#wc-sort').onchange = apply;
    const clear = () => {
      filters.delete(currentKey());
      workbench();
      app.querySelector('#wc-search').focus();
    };
    bind('wc-clear', clear);
    bind('wc-empty-clear', clear);
    binds('data-config', (id) => go(route('configuration', id)));
    binds('data-copy', (id) => go(route('copy', id)));
    binds('data-replicate', (id) => go(route('replicate', id)));
    bind('wc-history', () => go('history'));
    const create = () => newConfiguration();
    bind('wc-create', create);
    bind('wc-empty-create', create);
  }

  function newConfiguration() {
    if (!canEdit()) return;
    if (!site()) {
      window.location.href = 'WF-035.html#start/choose';
      return;
    }
    const s = space(),
      d = modal(
        'New configuration',
        '<p class="muted">Create an editable Draft in ' +
          h(spaceName()) +
          '.</p><label>Configuration name (required)<input id="wc-create-name" required placeholder="e.g. Retail Orders test"></label><label>Description (optional)<textarea class="wc-textarea" id="wc-create-description"></textarea></label><p id="wc-create-error" class="error" role="alert"></p><div class="actions"><button id="wc-create-cancel">Cancel</button><button class="primary" id="wc-create-confirm">Create Draft</button></div>',
      );
    d.querySelector('#wc-create-cancel').onclick = closeModal;
    d.querySelector('#wc-create-confirm').onclick = () => {
      const name = d.querySelector('#wc-create-name').value.trim();
      if (!name) {
        d.querySelector('#wc-create-error').textContent = 'Enter a configuration name.';
        d.querySelector('#wc-create-name').focus();
        return;
      }
      if (space() !== s || !canEdit()) {
        closeModal();
        return block('Access unavailable', 'Your workspace permission changed.');
      }
      const c = {
        id: itemId('CFG', s.configs),
        name,
        description: d.querySelector('#wc-create-description').value.trim(),
        versions: [{ version: 1, status: 'Draft' }],
        archived: false,
        imported: false,
      };
      s.configs.push(c);
      save();
      closeModal();
      toast('Draft created.');
      go(route('configuration', c.id));
    };
    d.querySelector('#wc-create-name').focus();
  }

  function configuration(id, versionId) {
    const c = configById(id);
    if (!c) {
      block('Configuration unavailable', 'This configuration is no longer available in your workspace.');
      return;
    }
    const s = space(),
      v = versions(c),
      selected = versionId ? v.find((x) => String(x.version) === String(versionId)) : null;
    if (versionId && !selected) {
      block('Version unavailable', 'This saved configuration version is no longer available.');
      return;
    }
    const datasets = s.datasets.filter(
        (d) => d.configId === id && (!selected || d.version === selected.version),
      ),
      events = s.events.filter((e) => e.configId === id && (!selected || e.version === selected.version));
    const access = site()?.role || 'Owner';
    render(
      c.name,
      spaceName() +
        ' · ' +
        c.id +
        (selected ? ' · Version ' + selected.version : '') +
        (c.imported ? ' · Imported snapshot' : ' · Configuration'),
      '<div class="row"><button class="link" id="wc-back">' +
        icon('back') +
        ' Back to configurations</button>' +
        statusBadge(configStatus(c)) +
        '</div>' +
        '<div class="wc-grid"><div class="stack"><section class="panel stack"><div class="between"><h2>Versions</h2><span class="small muted">' +
        fmt(v.length) +
        ' saved versions</span></div>' +
        v
          .map(
            (ver) =>
              '<div class="wc-summary"><div><button class="link wc-name" data-config-version="' +
              h(ver.version) +
              '"' +
              (selected?.version === ver.version ? ' aria-current="page"' : '') +
              '>Version ' +
              h(ver.version) +
              '</button><p class="wc-table-label">' +
              h(ver.status) +
              (c.imported
                ? ' · Immutable imported snapshot'
                : ' · ' + (ver.status === 'Draft' ? 'Editable authoring' : 'Approved configuration')) +
              '</p></div><div class="wc-tags">' +
              statusBadge(c.imported ? 'Read-only' : ver.status) +
              (selected?.version === ver.version ? '<span class="badge">Selected</span>' : '') +
              '</div></div>',
          )
          .join('') +
        (c.sourceVersion
          ? '<p class="wc-note">Copied from ' +
            h(c.sourceName || c.name) +
            ' v' +
            h(c.sourceVersion) +
            '.</p>'
          : '') +
        '</section>' +
        '<section class="panel stack"><h2>Retained datasets</h2>' +
        (datasets.length
          ? datasets
              .map(
                (d) =>
                  '<div class="wc-summary"><div><strong>' +
                  h(d.id) +
                  '</strong><p class="wc-table-label">Version ' +
                  h(d.version) +
                  ' · ' +
                  fmt(d.rows) +
                  ' rows · ' +
                  h(d.formats.join(', ')) +
                  '</p></div><button class="outline" data-dataset="' +
                  h(d.id) +
                  '">View details</button></div>',
              )
              .join('')
          : '<p class="muted">No retained datasets for this configuration.</p>') +
        '</section><section class="panel stack"><div class="between"><h2>Generation History</h2>' +
        btn('wc-config-history', 'View history') +
        '</div>' +
        (events.length
          ? events
              .map(
                (e) =>
                  '<div class="wc-summary"><div><strong>' +
                  h(e.id) +
                  '</strong><p class="wc-table-label">v' +
                  h(e.version) +
                  ' · ' +
                  h(e.status) +
                  (e.imported ? ' · Imported' : '') +
                  '</p></div><button data-event="' +
                  h(e.id) +
                  '">View event</button></div>',
              )
              .join('')
          : '<p class="muted">No retained history entries for this configuration.</p>') +
        '</section></div>' +
        '<aside class="stack"><section class="panel stack"><h2>Configuration information</h2><dl class="wc-meta"><dt>Workspace</dt><dd>' +
        h(spaceName()) +
        '</dd><dt>Your access</dt><dd>' +
        h(access) +
        '</dd><dt>Configuration ID</dt><dd>' +
        h(c.id) +
        '</dd><dt>Datasets</dt><dd>' +
        fmt(datasets.length) +
        '</dd><dt>History entries</dt><dd>' +
        fmt(events.length) +
        '</dd></dl><p class="wc-note">' +
        h(c.description || 'No description provided.') +
        '</p>' +
        (c.imported
          ? '<div class="notice">This imported snapshot stays read-only. Authorized editors can create a separate editable Draft with Replicate.</div>'
          : '') +
        '</section>' +
        (site() && canEdit()
          ? '<section class="panel stack"><h2>Configuration actions</h2>' +
            (c.imported
              ? btn('wc-config-replicate', 'Replicate', 'primary')
              : btn('wc-config-author', 'Open authoring', 'primary')) +
            btn('wc-config-delete', 'Delete configuration', 'danger') +
            '</section>'
          : '') +
        '</aside></div>',
      !site() && !c.imported ? btn('wc-copy-action', icon('arrow') + ' Copy to Site', 'primary') : '',
    );
    bind('wc-back', () => go('workbench'));
    binds('data-config-version', (v) => go(route('configuration', c.id) + '/' + v));
    bind('wc-config-history', () => go('history'));
    binds('data-dataset', (id) => go(route('details', id)));
    binds('data-event', (id) => go(route('history', id)));
    bind('wc-copy-action', () => go(route('copy', c.id) + (selected ? '/' + selected.version : '')));
    bind('wc-config-replicate', () => go(route('replicate', c.id)));
    bind('wc-config-author', () =>
      modal(
        'Site configuration authoring',
        '<p>The five-step authoring interface uses the WF-035 pattern in the active Site. This scoped design shows configuration identity and access without transferring private authoring state.</p><div class="actions"><button onclick="closeModal()">Close</button></div>',
      ),
    );
    bind('wc-config-delete', () => deleteConfig(c));
  }

  function deleteConfig(c) {
    const s = space();
    if (!site() || !canEdit())
      return block('Access unavailable', 'Current Site permission does not allow configuration deletion.');
    if (site().active) {
      toast('A generation is active in this Site. Review deletion again after it ends.');
      return;
    }
    const d = modal(
      'Delete configuration ' + c.name + '?',
      '<div class="stack"><p>Workspace ' +
        h(spaceName()) +
        ' · ' +
        h(c.id) +
        ' · ' +
        fmt(c.versions.length) +
        ' versions · ' +
        fmt(s.datasets.filter((x) => x.configId === c.id).length) +
        ' datasets.</p><p>This removes the entire configuration and all associated datasets and ZIPs immediately for everyone in this Site. Retained generation history will be marked Configuration Deleted. Independent copies remain. Deleted material and applicable backups will be purged within 30 calendar days. No restoration.</p><label>Type DELETE<input id="wc-delete-word" autocomplete="off"></label><p class="error" id="wc-delete-error" role="alert"></p><div class="actions"><button id="wc-cancel" autofocus>Cancel</button><button id="wc-delete" class="danger" disabled>Delete configuration</button></div></div>',
    );
    const input = d.querySelector('#wc-delete-word'),
      submit = d.querySelector('#wc-delete');
    input.oninput = () => (submit.disabled = input.value !== 'DELETE');
    d.querySelector('#wc-cancel').onclick = closeModal;
    submit.onclick = () => {
      if (space() !== s || !canEdit() || site().active || !s.configs.includes(c)) {
        d.querySelector('#wc-delete-error').textContent =
          'The workspace changed. Review the intended deletion again.';
        submit.disabled = true;
        return;
      }
      s.configs = s.configs.filter((x) => x !== c);
      s.datasets = s.datasets.filter((x) => x.configId !== c.id);
      s.events
        .filter((x) => x.configId === c.id)
        .forEach((x) => {
          x.status = 'Configuration Deleted';
          x.datasetId = null;
        });
      save();
      closeModal();
      toast('Configuration deleted.');
      go('workbench');
    };
  }

  function selection(c, st) {
    const saved = versions(c);
    if (!saved.some((v) => v.version === st.version))
      st.version = saved.length === 1 ? saved[0].version : null;
    if (!eligibleSites().some((s) => s.id === st.siteId)) st.siteId = '';
    return {
      version: saved.find((v) => v.version === st.version),
      target: eligibleSites().find((s) => s.id === st.siteId),
    };
  }
  function contentFor(c, version) {
    const source = state.personal;
    const datasets = source.datasets.filter((d) => d.configId === c.id && d.version === version);
    const events = source.events.filter((e) => e.configId === c.id && e.version === version);
    return { datasets, events, bytes: datasets.reduce((sum, d) => sum + num(d.storageMB), 0) };
  }
  function snapshotKey(c, v, target, items) {
    return JSON.stringify([
      c.id,
      v.version,
      v.status,
      target.id,
      items.datasets.map((d) => [d.id, d.eventId, d.storageMB]),
      items.events.map((e) => [e.id, e.status, e.datasetId]),
    ]);
  }
  function stateOf(id) {
    let st = flow.get(id) || state.copyPending?.[id];
    if (!st) st = { version: null, siteId: '', phase: 'select', usedScenario: false };
    flow.set(id, st);
    return st;
  }
  function copy(id, versionId) {
    const c = state.personal.configs.find((x) => x.id === id);
    if (site() || !c || c.imported) {
      block('Copy unavailable', 'Open the personal source configuration to choose an eligible destination.');
      return;
    }
    const st = stateOf(id);
    const { version, target } = selection(c, st),
      items = contentFor(c, version?.version),
      phase = st.phase;
    if (phase === 'unknown' || phase === 'success') {
      return copyOutcome(c, st);
    }
    const destinationList = eligibleSites(),
      scenario = state.scenario;
    const copyReady = Boolean(version && target);
    const siteMenu = destinationList
      .map(
        (t) =>
          '<label class="wc-radio"><input type="radio" name="wc-destination" value="' +
          h(t.id) +
          '" ' +
          (target?.id === t.id ? 'checked' : '') +
          '><span><strong>' +
          h(t.name) +
          '</strong><small>' +
          h(t.id) +
          ' · ' +
          h(t.owner) +
          ' · ' +
          h(t.role) +
          ' access</small></span></label>',
      )
      .join('');
    const versionMenu = versions(c)
      .map(
        (v) =>
          '<label class="wc-radio"><input type="radio" name="wc-version" value="' +
          v.version +
          '" ' +
          (version?.version === v.version ? 'checked' : '') +
          '><span><strong>Version ' +
          v.version +
          ' · ' +
          h(v.status) +
          '</strong><small>' +
          fmt(contentFor(c, v.version).datasets.length) +
          ' retained datasets · ' +
          fmt(contentFor(c, v.version).events.length) +
          ' history entries</small></span></label>',
      )
      .join('');
    const storageUsed = target?.datasets.reduce((sum, d) => sum + num(d.storageMB), 0) || 0;
    const left = target ? Math.max(0, num(target.storageLimit) - storageUsed) : 0;
    const capacityBlocked = Boolean(target && items.bytes > left);
    render(
      phase === 'review' ? 'Review copy to Site' : 'Copy to Site',
      c.name + ' · Personal source',
      '<div class="row"><button id="wc-copy-back" class="link">' +
        icon('back') +
        ' Back to ' +
        (phase === 'review' ? 'selection' : 'configuration') +
        '</button></div>' +
        '<div class="wc-grid"><div class="stack">' +
        (phase === 'review'
          ? '<section class="panel stack"><h2>Review snapshot</h2><div class="wc-identity"><span class="small muted">Source</span><strong>' +
            h(c.name) +
            ' v' +
            h(version?.version) +
            '</strong><span class="small muted">Personal · ' +
            h(c.id) +
            '</span></div><div class="wc-identity"><span class="small muted">Destination</span><strong>' +
            h(target?.name) +
            '</strong><span class="small muted">' +
            h(target?.id) +
            ' · ' +
            h(target?.owner) +
            ' · ' +
            h(target?.role) +
            ' access</span></div><p>People who have access to this Site can view the shared material according to their permissions. The snapshot stays unchanged if your personal configuration changes or is deleted.</p></section><section class="panel stack"><h2>Included retained items</h2>' +
            included(items) +
            '</section>'
          : '<section class="panel stack"><h2>Choose one saved version</h2><p class="muted">Only the selected version and its associated retained data and history are shared.</p><div class="wc-selection">' +
            versionMenu +
            '</div></section><section class="panel stack"><h2>Choose one destination</h2><p class="muted">Sites where you have Edit or Owner access.</p><div class="wc-selection">' +
            (siteMenu ||
              '<div class="notice">No eligible destinations. Create a Site or ask its Owner for access.</div>') +
            '</div></section>') +
        '</div><aside class="stack"><section class="panel stack"><h2>Copy summary</h2><dl class="wc-meta"><dt>Versions</dt><dd>' +
        (version ? '1' : '0') +
        '</dd><dt>Datasets</dt><dd>' +
        fmt(items.datasets.length) +
        '</dd><dt>History entries</dt><dd>' +
        fmt(items.events.length) +
        '</dd><dt>Illustrative storage</dt><dd>' +
        items.bytes.toFixed(1) +
        ' MB</dd><dt>Destination available</dt><dd>' +
        (target ? left.toFixed(1) + ' MB' : 'Unavailable') +
        '</dd></dl><p class="wc-note">The destination receives independent copies. No generation occurs, and other saved versions remain in Personal.</p>' +
        (capacityBlocked
          ? '<div class="notice error">Insufficient destination storage. Choose a different eligible Site.</div>'
          : '') +
        '</section>' +
        '<section class="panel stack"><h2>' +
        (phase === 'review' ? 'Confirm copy' : 'Continue') +
        '</h2><p class="muted">' +
        (phase === 'review'
          ? 'Confirm the exact version, included items and destination.'
          : 'Review the items and permissions before sharing.') +
        '</p><div id="wc-copy-error" class="notice error" role="alert" hidden></div>' +
        btn(
          'wc-copy-next',
          phase === 'review' ? 'Copy to Site' : 'Review copy',
          'primary',
          !copyReady || capacityBlocked,
        ) +
        btn('wc-copy-cancel', 'Cancel') +
        '</section></aside></div>',
    );
    bind('wc-copy-cancel', () => {
      flow.delete(c.id);
      backToConfiguration(c.id);
    });
    bind('wc-copy-back', () => {
      if (phase === 'review') {
        st.phase = 'select';
        copy(c.id);
      } else backToConfiguration(c.id);
    });
    app.querySelectorAll('[name=wc-version]').forEach(
      (input) =>
        (input.onchange = () => {
          st.version = Number(input.value);
          copy(id);
        }),
    );
    app.querySelectorAll('[name=wc-destination]').forEach(
      (input) =>
        (input.onchange = () => {
          st.siteId = input.value;
          copy(id);
        }),
    );
    bind('wc-copy-next', () => {
      if (!version || !target) return;
      if (phase !== 'review') {
        st.confirmed = snapshotKey(c, version, target, items);
        st.phase = 'review';
        copy(id);
        return;
      }
      const next = app.querySelector('#wc-copy-next');
      next.disabled = true;
      next.textContent = 'Copying…';
      const actualTarget = eligibleSites().find((x) => x.id === target.id);
      const actualC = state.personal.configs.find((x) => x.id === c.id);
      const actualV = actualC?.versions.find((v) => v.version === version.version);
      const actualItems = contentFor(c, version.version);
      const scenarioOnce = !st.usedScenario;
      const error = (message) => {
        const box = app.querySelector('#wc-copy-error');
        box.hidden = false;
        box.textContent = message;
        next.disabled = false;
        next.textContent = 'Copy to Site';
      };
      if (!actualC || !actualV || !actualTarget || (scenarioOnce && scenario === 'copy-denied')) {
        st.usedScenario = true;
        st.phase = 'select';
        if (scenario === 'copy-denied' && actualTarget) {
          actualTarget.role = 'Read';
          save();
        }
        copy(id);
        toast('Destination access changed. Choose an authorized destination.');
        return;
      }
      if (
        st.confirmed !== snapshotKey(actualC, actualV, actualTarget, actualItems) ||
        (scenarioOnce && scenario === 'copy-changed')
      ) {
        st.usedScenario = true;
        st.phase = 'select';
        copy(id);
        toast('The included items changed. Review this selection again.');
        return;
      }
      if (actualItems.datasets.some((d) => d.missing) || (scenarioOnce && scenario === 'copy-missing')) {
        st.usedScenario = true;
        error(
          'An expected retained file is unavailable. Nothing was copied. Verify availability and try again.',
        );
        return;
      }
      const free = Math.max(
        0,
        num(actualTarget.storageLimit) - actualTarget.datasets.reduce((sum, d) => sum + num(d.storageMB), 0),
      );
      if (actualItems.bytes > free || (scenarioOnce && scenario === 'copy-capacity')) {
        if (scenarioOnce && scenario === 'copy-capacity') {
          actualTarget.storageLimit = actualTarget.datasets.reduce((sum, d) => sum + num(d.storageMB), 0);
          save();
        }
        st.usedScenario = true;
        st.phase = 'select';
        copy(id);
        toast('The destination has insufficient storage. Choose another eligible Site.');
        return;
      }
      if (scenarioOnce && scenario === 'copy-unknown') {
        st.usedScenario = true;
        const snapshot = createSnapshot(actualC, actualV, actualTarget, actualItems);
        st.phase = 'unknown';
        st.result = {
          siteId: actualTarget.id,
          configId: snapshot.id,
          name: snapshot.name,
          version: actualV.version,
        };
        state.copyPending = state.copyPending || {};
        state.copyPending[c.id] = st;
        save();
        copyOutcome(c, st);
        return;
      }
      const snapshot = createSnapshot(actualC, actualV, actualTarget, actualItems);
      st.phase = 'success';
      st.result = {
        siteId: actualTarget.id,
        configId: snapshot.id,
        name: snapshot.name,
        version: actualV.version,
      };
      copyOutcome(c, st);
    });
  }

  function included(items) {
    return (
      '<div class="stack"><h3>Datasets</h3>' +
      (items.datasets.length
        ? items.datasets
            .map(
              (d) =>
                '<div class="wc-summary"><div><strong>' +
                h(d.id) +
                '</strong><p class="wc-table-label">' +
                fmt(d.rows) +
                ' rows · ' +
                h(d.formats.join(', ')) +
                '</p></div><span class="small">' +
                num(d.storageMB).toFixed(1) +
                ' MB</span></div>',
            )
            .join('')
        : '<p class="muted">No retained results for this version.</p>') +
      '<hr class="wc-divider"><h3>Generation History</h3>' +
      (items.events.length
        ? items.events
            .map(
              (e) =>
                '<div class="wc-summary"><div><strong>' +
                h(e.id) +
                '</strong><p class="wc-table-label">' +
                h(e.status) +
                '</p></div><span class="badge">v' +
                h(e.version) +
                '</span></div>',
            )
            .join('')
        : '<p class="muted">No retained history entries for this version.</p>') +
      '<p class="wc-note">A retained dataset whose history was removed is included without recreating its erased history. Existing deletion markers are preserved.</p></div>'
    );
  }

  function createSnapshot(c, v, target, items) {
    const clone = (obj) => JSON.parse(JSON.stringify(obj));
    const snapshot = {
      id: itemId('CFG', target.configs),
      name: c.name,
      description: c.description || '',
      versions: [clone(v)],
      archived: false,
      imported: true,
      sourceName: c.name,
      sourceVersion: v.version,
      sourceAttribution: 'Alex Morgan',
    };
    const datasetMap = new Map(),
      eventMap = new Map();
    for (const d of items.datasets) datasetMap.set(d.id, itemId('DS', target.datasets));
    for (const e of items.events) eventMap.set(e.id, itemId('GEN', target.events));
    const newDatasets = items.datasets.map((d) => ({
      ...clone(d),
      id: datasetMap.get(d.id),
      configId: snapshot.id,
      eventId: eventMap.get(d.eventId) || null,
      imported: true,
    }));
    const newEvents = items.events.map((e) => ({
      ...clone(e),
      id: eventMap.get(e.id),
      configId: snapshot.id,
      datasetId: datasetMap.get(e.datasetId) || null,
      imported: true,
    }));
    target.configs.push(snapshot);
    target.datasets.push(...newDatasets);
    target.events.push(...newEvents);
    save();
    return snapshot;
  }

  function copyOutcome(c, st) {
    const unknown = st.phase === 'unknown';
    const r = st.result;
    render(
      unknown ? 'Copy status unknown' : 'Snapshot copied',
      c.name + ' · Personal source',
      '<section class="panel stack" style="max-width:720px"><div class="row"><span class="wc-row-icon">' +
        icon(unknown ? 'info' : 'check') +
        '</span><div><h2>' +
        (unknown ? 'Check the original request' : 'Copy complete') +
        '</h2><p class="muted">' +
        (unknown
          ? 'The response was interrupted. Check the original submission before retrying.'
          : 'An independent imported snapshot is available in the destination Site.') +
        '</p></div></div>' +
        (unknown
          ? '<p>No second request can be submitted until the status is confirmed. The source remains available.</p>'
          : '<dl class="wc-meta"><dt>Configuration</dt><dd>' +
            h(r.name) +
            '</dd><dt>Version</dt><dd>v' +
            h(r.version) +
            '</dd><dt>Destination</dt><dd>' +
            h(state.sites.find((x) => x.id === r.siteId)?.name || 'Site') +
            '</dd><dt>Status</dt><dd>Imported · Read-only</dd></dl><p class="wc-note">No generation occurred. The personal source and other versions remain intact.</p>') +
        '<div class="actions">' +
        (unknown
          ? btn('wc-copy-check', 'Check status', 'primary')
          : btn('wc-view-copy', 'View copy', 'primary') + btn('wc-copy-another', 'Copy another version')) +
        btn('wc-return-source', 'Return to source') +
        '</div></section>',
    );
    bind('wc-return-source', () => {
      if (unknown) {
        toast('The original submission still needs reconciliation.');
        return;
      }
      flow.delete(c.id);
      backToConfiguration(c.id);
    });
    bind('wc-copy-check', () => {
      const target = state.sites.find((t) => t.id === r.siteId),
        snapshot = target?.configs.find((c) => c.id === r.configId);
      if (state.copyPending) delete state.copyPending[c.id];
      if (!snapshot || !target || !['Owner', 'Edit', 'Read'].includes(target.role)) {
        delete st.result;
        st.phase = 'select';
        save();
        copy(c.id);
        toast('The original request cannot be confirmed. Review current access.');
        return;
      }
      st.phase = 'success';
      save();
      copyOutcome(c, st);
      toast('Original copy confirmed.');
    });
    bind('wc-view-copy', () => {
      const dest = state.sites.find((t) => t.id === r.siteId);
      if (!dest || !dest.configs.some((c) => c.id === r.configId)) {
        toast('The copied configuration is unavailable.');
        flow.delete(c.id);
        backToConfiguration(c.id);
        return;
      }
      flow.delete(c.id);
      enterSite(r.siteId, route('configuration', r.configId));
    });
    bind('wc-copy-another', () => {
      flow.delete(c.id);
      copy(c.id);
    });
  }

  function replicate(id) {
    const s = site(),
      source = configById(id);
    if (!s || !source?.imported || !canEdit()) {
      block(
        'Replication unavailable',
        'Only authorized Site Editors and Owners can create an editable Draft from an imported snapshot.',
      );
      return;
    }
    const sourceVersion = versions(source)[0]?.version;
    render(
      'Replicate configuration',
      s.name + ' · Imported snapshot ' + source.id,
      '<div class="row"><button id="wc-replicate-back" class="link">' +
        icon('back') +
        ' Back to snapshot</button></div><div class="wc-grid"><section class="panel stack"><h2>Create an independent Draft</h2><div class="wc-identity"><span class="small muted">Source snapshot</span><strong>' +
        h(source.name) +
        ' v' +
        h(sourceVersion) +
        '</strong><span class="small muted">Imported · Read-only · ' +
        h(s.name) +
        '</span></div><label>New configuration name (required)<input id="wc-replicate-name" value="' +
        h(source.name + ' draft') +
        '"></label><label>Description (optional)<textarea class="wc-textarea" id="wc-replicate-description">' +
        h(source.description || '') +
        '</textarea></label><p class="wc-note">The new Draft starts without associated datasets, generation history or approval. The existing imported snapshot and its retained results remain unchanged.</p><p id="wc-replicate-error" class="error" role="alert"></p><div class="actions">' +
        btn('wc-replicate-cancel', 'Cancel') +
        btn('wc-replicate-confirm', 'Create Draft', 'primary') +
        '</div></section><aside class="panel stack"><h2>New Draft</h2><dl class="wc-meta"><dt>Workspace</dt><dd>' +
        h(s.name) +
        '</dd><dt>Source version</dt><dd>v' +
        h(sourceVersion) +
        '</dd><dt>New version</dt><dd>v1 · Draft</dd><dt>Datasets</dt><dd>0</dd><dt>History entries</dt><dd>0</dd></dl><div class="notice">Authoring changes are independent of the source. Generation requires later configuration and request approval.</div></aside></div>',
    );
    bind('wc-replicate-back', () => backToConfiguration(id));
    bind('wc-replicate-cancel', () => backToConfiguration(id));
    const input = app.querySelector('#wc-replicate-name'),
      submit = app.querySelector('#wc-replicate-confirm'),
      error = app.querySelector('#wc-replicate-error');
    input.focus();
    let simulated = false;
    submit.onclick = () => {
      const name = input.value.trim();
      if (!name) {
        error.textContent = 'Enter a configuration name.';
        input.focus();
        return;
      }
      if (
        site() !== s ||
        !canEdit() ||
        !s.configs.includes(source) ||
        (!simulated && state.scenario === 'replicate-denied')
      ) {
        simulated = true;
        block('Replication unavailable', 'Your authorization changed. No Draft was created.');
        return;
      }
      submit.disabled = true;
      submit.textContent = 'Creating Draft…';
      if (!simulated && state.scenario === 'replicate-failed') {
        simulated = true;
        error.textContent = 'The Draft could not be created. Your inputs are preserved. Try again.';
        submit.disabled = false;
        submit.textContent = 'Create Draft';
        return;
      }
      const replica = {
        id: itemId('CFG', s.configs),
        name,
        description: app.querySelector('#wc-replicate-description').value.trim(),
        versions: [{ version: 1, status: 'Draft' }],
        archived: false,
        imported: false,
        sourceName: source.name,
        sourceVersion,
        sourceAttribution: source.sourceAttribution || 'Site snapshot',
      };
      s.configs.push(replica);
      save();
      toast('Editable Draft created.');
      go(route('configuration', replica.id));
    };
  }

  window.renderCopy = function (page, id, version) {
    switch (page) {
      case 'configuration':
        return configuration(id, version);
      case 'copy':
        return copy(id, version);
      case 'replicate':
        return replicate(id);
      default:
        return workbench();
    }
  };
})();
