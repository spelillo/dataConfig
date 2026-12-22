(() => {
  const filters = new Map();
  const recovered = new Set();
  const listReturn = new Map();
  let retrievalToken = 0;
  let previewToken = 0;
  const key = () => site()?.id || 'personal';
  const scenario = () => state.scenario || '';
  const active = (name) => scenario() === name && !recovered.has(name);
  const number = (n) => Number(n).toLocaleString('en-US');
  const date = (v) =>
    new Date(v).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  const context = () =>
    site() ? `${site().name} · ${site().id} · Owner ${site().owner}` : 'Personal workspace';
  const dataset = (id) => space().datasets.find((d) => d.id === id);
  const canDownload = (d) =>
    !!d &&
    site()?.downloadAllowed !== false &&
    d.downloadAllowed !== false &&
    !['retrieval-denied', 'download-denied'].includes(scenario());
  const event = (id) => space().events.find((e) => e.id === id);
  const btn = (label, action, style = '') => `<button class="${style}" onclick="${action}">${label}</button>`;
  const route = (label, path, style = 'link') => btn(label, `data036.navigate('${path}')`, style);
  const action = (label, method, id, style = '') => btn(label, `data036.${method}('${esc(id)}')`, style);
  const selection = (values, value) =>
    values.map((v) => `<option ${value === v ? 'selected' : ''}>${esc(v)}</option>`).join('');
  const imported = (d) => (d.imported ? '<span class="badge">Imported</span>' : '');
  const formats = (d) => esc((d.formats || []).join(', '));
  const source = (d) => `${esc(d.name)} <span class="muted">v${d.version}</span>`;
  const summary = (d) => `${source(d)} · ${esc(date(d.date))} · ${number(d.rows)} rows · ${formats(d)}`;
  const scope = () => `<span class="badge">${site() ? esc(site().role) + ' access' : 'Private'}</span>`;
  const menu = (d, kind) =>
    `<details class="data-menu"><summary aria-label="${kind === 'dataset' ? 'Dataset' : 'History'} actions for ${esc(d.id)}">···</summary><div class="data-menu-body">${kind === 'dataset' ? route('View details', 'details/' + d.id) : ''}${space().configs.some((c) => c.id === d.configId) ? route('View configuration', 'configuration/' + d.configId + '/' + d.version) : ''}${kind === 'dataset' && d.eventId && event(d.eventId) ? route('View history', 'history/' + d.eventId) : ''}${canEdit() ? action(kind === 'dataset' ? 'Delete dataset' : 'Delete history entry', 'remove', kind + ':' + d.id, 'link error') : ''}</div></details>`;
  const css = document.createElement('style');
  css.textContent = `
    .data036{max-width:1060px;margin:0 auto;display:grid;gap:22px}
    .data036 .intro p{margin-top:7px}
    .data036 .data-filters{display:grid;grid-template-columns:2fr repeat(3,1fr) auto;gap:12px;align-items:end}
    .data036 .data-filters:has(#data-origin){grid-template-columns:1.6fr repeat(4,1fr) auto}
    .data036 .data-list{padding:0;overflow:visible}
    .data036 .data-list th:first-child{border-radius:11px 0 0 0}
    .data036 .data-list th:last-child{border-radius:0 11px 0 0}
    .data036 td,.data036 th{padding:16px 12px;vertical-align:middle}
    .data036 .tile{background:#edf0f9;color:var(--navy);border-radius:10px;display:grid;place-items:center;width:38px;height:38px;flex:none}
    .data036 .data-name{font-size:15px;color:#111;text-align:left}
    .data036 .data-id{font-size:12px;color:#555b65;display:block}
    .data036 .data-menu{position:relative;display:inline-block}
    .data036 .data-menu summary{list-style:none;cursor:pointer;display:grid;place-items:center;width:38px;height:39px;border:1px solid var(--line);border-radius:8px;font-size:20px;font-weight:700}
    .data036 .data-menu summary::-webkit-details-marker{display:none}
    .data036 .data-menu-body{position:absolute;right:0;top:43px;width:180px;background:white;border:1px solid var(--line);border-radius:9px;padding:8px;box-shadow:0 7px 20px #16245618;z-index:10;display:grid}
    .data036 .data-menu-body button{justify-content:flex-start;padding:9px}
    .data036 .data-menu-body .error{color:#a12626}
    .data036 .meta-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
    .data036 .meta-grid dt{font-size:12px;color:var(--secondary)}
    .data036 .meta-grid dd{font-size:18px;margin:5px 0 0;font-weight:550}
    .data036 .data-empty{text-align:center;padding:64px 20px;display:grid;justify-items:center;gap:12px}
    .data036 .data-empty svg{width:40px;height:40px;color:var(--navy)}
    .data036 .data-preview{max-width:100%;overflow:auto;max-height:355px;border:1px solid var(--line);border-radius:8px}
    .data036 .data-preview th{position:sticky;top:0;white-space:nowrap}
    .data036 .data-preview td{white-space:nowrap;padding:8px 12px}
    .data036 .data-history-card{display:grid;gap:14px}
    .data036 .data-history-card details summary{cursor:pointer;font-weight:550}
    .data036 .data-history-card .meta-grid{margin:14px 0}
    .data036 .data-loading{height:66px;background:#f4f5f7;border-radius:8px;margin:10px}
    @media(max-width:1320px){.data036 td,.data036 th{padding:12px 8px}}
  `;
  document.head.append(css);
  function inventory(kind, id) {
    const history = kind === 'history';
    const fk = key() + kind;
    if (!filters.has(fk))
      filters.set(fk, {
        q: id || '',
        period: 'Any date',
        format: 'All formats',
        origin: 'All origins',
        sort: 'Newest first',
        outcome: 'All outcomes',
      });
    const f = filters.get(fk);
    if (id) {
      Object.assign(f, {
        q: id,
        period: 'Any date',
        origin: 'All origins',
        outcome: 'All outcomes',
        deep: true,
      });
    } else if (f.deep) {
      f.q = '';
      delete f.deep;
    }
    app.innerHTML = `<section class="data036">
    <div class="between intro"><div>${history ? route('← Back to configurations', 'workbench') : ''}<h1 tabindex="-1">${history ? 'Generation History' : 'Datasets'}</h1><p>${history ? 'Review previous generation requests and retrieve retained results.' : 'Find, inspect and download your accepted datasets.'}</p></div>${scope()}</div>
    <div class="data-filters">
      <label>Search<input id="data-q" type="search" placeholder="${history ? 'Configuration, event or dataset ID' : 'Configuration name or dataset ID'}" value="${esc(f.q)}"></label>
      <label>Generation date<select id="data-period">${selection(['Any date', 'Dec 21, 2026', 'Before Dec 21, 2026'], f.period)}</select></label>
      ${history ? `<label>Outcome<select id="data-outcome">${selection(['All outcomes', 'Completed', 'Failed', 'Cancelled', 'Dataset Deleted', 'Configuration Deleted'], f.outcome)}</select></label>` : `<label>Format<select id="data-format">${selection(['All formats', 'CSV', 'JSON', 'SQL', 'Excel'], f.format)}</select></label>`}
      ${site() ? `<label>Origin<select id="data-origin">${selection(['All origins', 'Generated here', 'Imported'], f.origin)}</select></label>` : ''}
      <label>Sort by<select id="data-sort">${selection(history ? ['Newest first', 'Oldest first'] : ['Newest first', 'Oldest first', 'Most rows', 'Largest ZIP'], f.sort)}</select></label>
      ${btn('Clear filters', 'data036.clear()')}
    </div>
    <div id="data-results"></div>
    </section>`;
    function update() {
      delete f.deep;
      for (const name of ['q', 'period', 'format', 'outcome', 'origin', 'sort']) {
        const field = document.querySelector('#data-' + name);
        if (field) f[name] = field.value;
      }
      renderResults(kind, f);
    }
    app
      .querySelectorAll('.data-filters input,.data-filters select')
      .forEach((field) => field.addEventListener(field.tagName === 'INPUT' ? 'input' : 'change', update));
    renderResults(kind, f);
    const remembered = listReturn.get(fk);
    if (remembered) {
      listReturn.delete(fk);
      requestAnimationFrame(() => {
        const control = [...app.querySelectorAll('button')].find(
          (b) => b.getAttribute('onclick') === remembered.action,
        );
        (control || app.querySelector('h1') || app).focus({ preventScroll: true });
        window.scrollTo(0, remembered.y);
      });
    }
  }
  function renderResults(kind, f) {
    const box = document.querySelector('#data-results');
    const history = kind === 'history';
    const type = history ? 'history' : 'dataset';
    const all = history ? space().events : space().datasets;
    if (active(type + '-loading')) {
      box.innerHTML =
        '<div role="status" class="panel">Loading ' +
        (history ? 'history' : 'datasets') +
        '…<div class="data-loading"></div><div class="data-loading"></div></div>';
      setTimeout(() => {
        recovered.add(type + '-loading');
        if (document.contains(box)) renderResults(kind, f);
      }, 900);
      return;
    }
    if (active(type + '-retry')) {
      box.innerHTML = `<div class="panel data-empty"><h2>We couldn’t load your ${history ? 'history' : 'datasets'}</h2><p>Try again to check the current workspace.</p>${btn('Retry', `data036.retry('${type}-retry')`, 'primary')}</div>`;
      return;
    }
    const visible = (active(type + '-empty') ? [] : all)
      .filter((d) => {
        const q = f.q.trim().toLowerCase();
        const match = [d.name, d.id, history ? d.datasetId : null].some((v) =>
          String(v || '')
            .toLowerCase()
            .includes(q),
        );
        return (
          match &&
          (f.period === 'Any date' ||
            (f.period === 'Dec 21, 2026'
              ? String(d.date).startsWith('2026-12-21')
              : String(d.date) < '2026-12-21')) &&
          (history
            ? f.outcome === 'All outcomes' || d.status === f.outcome
            : f.format === 'All formats' || d.formats.includes(f.format)) &&
          (f.origin === 'All origins' || (f.origin === 'Imported') === !!d.imported)
        );
      })
      .sort(
        (a, b) =>
          (f.sort === 'Oldest first'
            ? new Date(a.date) - new Date(b.date)
            : f.sort === 'Most rows'
              ? b.rows - a.rows
              : f.sort === 'Largest ZIP'
                ? b.size - a.size
                : new Date(b.date) - new Date(a.date)) || a.id.localeCompare(b.id),
      );
    box.innerHTML =
      `<div class="between" role="status" style="margin-bottom:10px"><span class="muted">${visible.length} ${history ? (visible.length === 1 ? 'event' : 'events') : visible.length === 1 ? 'dataset' : 'datasets'}</span><span class="small"> ${history ? 'Activity in this workspace' : (active('dataset-empty') ? 0 : all.reduce((sum, d) => sum + d.storageMB, 0)).toFixed(1) + ' MB stored · ZIP sizes describe downloads'}</span></div>` +
      (visible.length
        ? history
          ? visible.map(historyCard).join('')
          : `<div class="panel data-list"><table><thead><tr><th>Dataset</th><th>Generated</th><th>Rows</th><th>Formats</th><th>ZIP size</th><th>Actions</th></tr></thead><tbody>${visible.map((d) => `<tr><td><div class="row"><span class="tile">${icon('layers')}</span><div>${route(esc(d.name), 'details/' + d.id, 'link data-name')} <span class="badge">v${d.version}</span> ${imported(d)}<span class="data-id">${route(esc(d.id), 'details/' + d.id)} ${space().configs.find((c) => c.id === d.configId)?.archived ? '· Archived source' : ''}</span></div></div></td><td>${esc(date(d.date))}</td><td>${number(d.rows)}</td><td>${formats(d)}</td><td>${esc(d.size)} MB</td><td><div class="row">${action('Download ZIP', 'download', d.id)}${menu(d, 'dataset')}</div></td></tr>`).join('')}</tbody></table></div>`
        : `<div class="panel data-empty">${icon('layers')}<h2>${all.length && !active(type + '-empty') ? 'No matching results' : history ? 'No generation history yet' : 'No datasets yet'}</h2><p>${all.length && !active(type + '-empty') ? 'Try a shorter search or clear your filters.' : history ? 'Run activity will appear here when you generate data.' : 'Complete, accepted results will appear here after generation.'}</p>${all.length && !active(type + '-empty') ? btn('Clear filters', 'data036.clear()', 'primary') : route('Go to Workbench', 'workbench', 'primary')}</div>`);
    if (site()?.downloadAllowed === false) {
      box.querySelectorAll('[onclick*="data036.download"]').forEach((b) => (b.disabled = true));
      box.insertAdjacentHTML(
        'afterbegin',
        '<p class="notice">Download and preview permission required. Contact the Site Owner.</p>',
      );
    }
  }
  function historyCard(e) {
    const complete = e.status === 'Completed';
    const d = e.datasetId && dataset(e.datasetId);
    return `<article class="panel data-history-card" style="margin-bottom:14px"><div class="between"><div class="stack" style="gap:4px"><h2>${source(e)}</h2><span class="muted">${esc(e.id)} · ${esc(date(e.date))}${d ? ' · ' + esc(d.id) : ''} ${imported(e)}</span></div><div class="row"><span class="${complete ? 'success' : 'warning'}">${esc(e.status)}</span>${menu(e, 'history')}</div></div>
      <details ${filters.get(key() + 'history')?.q === e.id ? 'open' : ''}><summary>Original run details</summary><dl class="meta-grid"><div><dt>Rows</dt><dd>${number(e.rows || 0)}</dd></div><div><dt>Formats</dt><dd>${formats(e) || 'Unavailable'}</dd></div><div><dt>Check-All</dt><dd>${e.checkAll ? 'Passed' : 'Unavailable'}</dd></div><div><dt>Engine version</dt><dd>Unavailable</dd></div></dl><p>Original resolved settings are retained with this event where available.</p></details>
      <div class="actions" style="justify-content:flex-start">${d ? route('View dataset details', 'details/' + d.id, 'outline') + action('Download again', 'download', d.id, 'primary') : ''}${space().configs.some((c) => c.id === e.configId) ? route('View configuration', 'configuration/' + e.configId + '/' + e.version, 'outline') : ''}</div></article>`;
  }
  function details(id) {
    let d = dataset(id);
    if (!d) {
      app.innerHTML = `<section class="data036"><div class="panel data-empty"><h1>Dataset unavailable</h1><p>This result is no longer accessible in this workspace.</p>${route('Back to datasets', 'datasets', 'primary')}</div></section>`;
      return;
    }
    let tables =
      d.tables ||
      (d.name === 'Retail Orders'
        ? [
            { name: 'Customers', rows: Math.round(d.rows * 0.1) },
            { name: 'Orders', rows: Math.round(d.rows * 0.3) },
            { name: 'Items', rows: d.rows - Math.round(d.rows * 0.1) - Math.round(d.rows * 0.3) },
          ]
        : []);
    const fixtureCount = { 'preview-empty': 0, 'preview-eight': 8, 'preview-25': 25, 'preview-26': 26 }[
      scenario()
    ];
    if (fixtureCount !== undefined && tables.length) {
      tables = tables.map((t) => ({ ...t, rows: fixtureCount }));
      d = { ...d, rows: tables.reduce((sum, t) => sum + t.rows, 0) };
    }
    app.innerHTML = `<section class="data036">
      <div>${route('← Back to datasets', 'datasets')}</div>
      <header class="between"><div><div class="row"><h1>${source(d)}</h1>${imported(d)}</div><p>${esc(d.id)} · ${esc(context())}</p></div><div class="actions">${action('Download ZIP', 'download', id, 'primary')}${menu(d, 'dataset')}</div></header>
      <section class="panel stack"><div class="between"><h2>Dataset summary</h2><span class="success">✓ Check-All passed</span></div><dl class="meta-grid"><div><dt>Generated</dt><dd style="font-size:15px">${esc(date(d.date))}</dd></div><div><dt>Total rows</dt><dd>${number(d.rows)}</dd></div><div><dt>Export formats</dt><dd>${formats(d)}</dd></div><div><dt>ZIP size</dt><dd>${esc(d.size)} MB</dd></div></dl><p>File integrity is checked when you retrieve or preview the saved result.</p><div class="row">${space().configs.some((c) => c.id === d.configId) ? route('View configuration', 'configuration/' + d.configId + '/' + d.version) : ''}${d.eventId && event(d.eventId) ? route('View history', 'history/' + d.eventId) : ''}</div></section>
      <section class="panel stack"><h2>Dataset Contents</h2><p>Inspect the retained tables or preview their first saved rows.</p>
        ${tables.length ? `<table><thead><tr><th>Table</th><th>Rows</th><th>Formats</th><th></th></tr></thead><tbody>${tables.map((t, i) => `<tr><td><strong>${esc(t.name)}</strong></td><td>${number(t.rows)}</td><td>${formats(d)}</td><td>${btn('Preview rows', `data036.preview('${esc(id)}',${i})`)}</td></tr>`).join('')}</tbody></table>` : '<p>Verified table counts are unavailable.</p>'}
        <div id="data-preview"></div>
      </section></section>`;
    if (site()?.downloadAllowed === false) {
      app
        .querySelectorAll('[onclick*="data036.download"],[onclick*="data036.preview"]')
        .forEach((b) => (b.disabled = true));
      app
        .querySelector('header')
        .insertAdjacentHTML(
          'afterend',
          '<p class="notice">You can view the dataset summary. Ask the Site Owner for permission to preview or download files.</p>',
        );
    }
    app.dataset.tables = JSON.stringify(tables);
  }
  function blockRetrieval(id) {
    ++previewToken;
    ++retrievalToken;
    const n = document.querySelector('#data-preview');
    if (n) n.replaceChildren();
    modal(
      'Access restricted',
      '<div class="stack"><p role="alert" class="notice error">You do not have permission to retrieve this dataset. Ask a Site Owner to review your access.</p><div class="actions">' +
        btn('Close', 'closeModal()', 'primary') +
        '</div></div>',
    );
  }
  function previewRows(table, d) {
    if (d.name !== 'Retail Orders') {
      const fields = {
        'Product Catalog': ['product_id', 'unit_price'],
        'Store Returns': ['return_id', 'refund'],
        'Regional Sales': ['sale_id', 'total'],
        'Bank Transactions': ['transaction_id', 'amount'],
        'Checking Accounts': ['account_id', 'balance'],
        Appointments: ['appointment_id', 'duration_minutes'],
        'Clinic Locations': ['location_id', 'room_count'],
      };
      const [key, value] = fields[table] || ['record_id', 'value'];
      return Array.from({ length: 25 }, (_, i) => ({
        [key]: d.sample * 100 + i,
        [value]: d.sample >= 2200 ? 5 + i : (14.5 + i * 2.25).toFixed(2),
      }));
    }
    if (table === 'Customers') {
      const names = [
        'Ari Bell',
        'Maya Chen',
        'Noah Reed',
        'Nina Ortiz',
        'Owen Park',
        'Zoe Rivera',
        'Eli Patel',
        'Iris Brooks',
        'Jon Kim',
        'Sam Okafor',
        'Lena Ross',
        'Max Singh',
        'June Nguyen',
        'Theo Cruz',
        'Liv Wilson',
        'Rio James',
        'Sara Khan',
        'Ben Tan',
        'Ava Martin',
        'Kai Davis',
        'Cleo Green',
        'Ravi Roy',
        'Amy Lane',
        'Luca Diaz',
        'Tess Evans',
      ];
      return names.map((name, index) => {
        const [first_name, last_name] = name.split(' ');
        return {
          customer_id: 1042 + index,
          first_name,
          last_name,
          email: first_name.toLowerCase() + '@example.com',
        };
      });
    }
    // Customer ID, quantity and unit price in cents for each single-line order.
    const lines = [
      [1042, 2, 6000],
      [1043, 1, 8450],
      [1042, 5, 4900],
      [1045, 2, 1250],
      [1044, 1, 3200],
      [1048, 3, 1490],
      [1047, 1, 7500],
      [1046, 4, 800],
      [1050, 2, 2250],
      [1049, 1, 14000],
      [1052, 3, 2500],
      [1051, 2, 650],
      [1053, 4, 1950],
      [1054, 2, 4450],
      [1055, 3, 1800],
      [1057, 1, 9950],
      [1056, 5, 1150],
      [1058, 2, 3700],
      [1059, 1, 2600],
      [1060, 4, 1250],
      [1061, 1, 4800],
      [1062, 3, 2200],
      [1063, 2, 1650],
      [1064, 1, 5400],
      [1065, 2, 3290],
    ];
    const dollars = (cents) => '$' + (cents / 100).toFixed(2);
    return lines.map(([customer_id, quantity, cents], index) => {
      const order_id = 5001 + index + (d.sample - 1048) * 1000;
      if (d.version === 2 && index < 3) {
        quantity = 1;
        cents = 9999 + index;
      }
      if (table === 'Items') return { item_id: 7001 + index, order_id, quantity, unit_price: dollars(cents) };
      const amount = quantity * cents,
        discount = d.version === 2 && amount < 10000 ? 0 : Math.round(amount / 10);
      return {
        order_id,
        customer_id,
        subtotal: dollars(amount),
        discount: dollars(discount),
        total: dollars(amount - discount),
      };
    });
  }

  function preview(id, i) {
    const d = dataset(id),
      tables = JSON.parse(app.dataset.tables || '[]'),
      t = tables[i];
    const node = document.querySelector('#data-preview');
    if (!node || !d || !t) return;
    if (!canDownload(d)) return blockRetrieval(id);
    const token = ++previewToken;
    const focus = document.activeElement;
    const ws = key();
    node.innerHTML = '<p class="notice" role="status">Checking access and loading saved rows…</p>';
    setTimeout(() => {
      if (token !== previewToken || !document.contains(node) || key() !== ws || !dataset(id)) return;
      if (!canDownload(dataset(id))) return blockRetrieval(id);
      if (active('preview-revoked') || active('retrieval-revoked')) {
        recovered.add(scenario());
        if (site()) revokeAccess();
        else go('datasets');
        toast('Access has expired. Dataset preview cleared.');
        return;
      }
      const close = btn('Close preview', 'data036.closePreview()');
      if (active('preview-failed') || active('retrieval-integrity') || active('preview-unsupported')) {
        const unsupported = active('preview-unsupported');
        node.innerHTML = `<div class="notice ${unsupported ? '' : 'error'}" role="status">${unsupported ? 'Preview is unavailable for this format. You can retrieve the retained ZIP.' : 'We couldn’t verify the saved rows. Preview is blocked.'}</div><div class="actions" style="margin-top:10px">${close}${unsupported ? action('Download ZIP', 'download', id) : btn('Retry', `data036.previewRetry('${id}',${i})`, 'primary')}</div>`;
      } else {
        const count = t.rows;
        const rows = Math.min(25, count);
        const saved = previewRows(t.name, d);
        const base = Object.keys(saved[0]);
        const wide = active('preview-wide');
        const headers = wide
          ? [
              ...base,
              'shipping_address',
              'billing_address',
              'customer_notes',
              'fulfillment_reference',
              'source_reference',
            ]
          : base;
        const line = (r, j) => {
          const values = Object.values(saved[r]);
          return (
            values[j] ??
            (j === base.length
              ? 'NULL'
              : j === base.length + 1
                ? '""'
                : j === base.length + 2
                  ? 'Illustrative retained order note with detailed delivery preferences'
                  : 'REF-' + (5000 + r))
          );
        };
        node.innerHTML = `<div class="panel stack"><div class="between"><div><h3>${esc(t.name)} preview</h3><p>${esc(id)} · ${count === 0 ? 'Verified empty table' : count <= 25 ? 'Showing all ' + count + ' rows' : 'Showing the first 25 of ' + number(count) + ' rows'}</p></div>${close}</div>${
          rows
            ? `<div class="data-preview" tabindex="0" role="region" aria-label="${esc(t.name)} saved row preview"><table><thead><tr>${headers.map((h) => '<th>' + esc(h) + '</th>').join('')}</tr></thead><tbody>${Array.from(
                { length: rows },
                (_, r) =>
                  '<tr>' +
                  headers
                    .map((_, j) => {
                      const v = line(r, j);
                      return (
                        '<td>' +
                        (String(v).length > 30
                          ? `<details><summary>Expand value</summary>${esc(v)}</details>`
                          : esc(v)) +
                        '</td>'
                      );
                    })
                    .join('') +
                  '</tr>',
              ).join(
                '',
              )}</tbody></table></div><p class="small">The first rows may not represent the full dataset. Null values show as NULL, and empty strings as "".</p>`
            : '<p>No saved rows in this table.</p>'
        }</div>`;
      }
      node._focus = focus;
      node.setAttribute('role', 'region');
      node.setAttribute('aria-label', 'Table preview');
      node.tabIndex = -1;
      node.focus({ preventScroll: true });
      node.scrollIntoView({ block: 'nearest' });
    }, 250);
  }
  function download(id) {
    const d = dataset(id);
    if (!d) return toast('Dataset is unavailable.');
    if (!canDownload(d)) return blockRetrieval(id);
    const ws = key();
    const token = ++retrievalToken;
    modal(
      'Retrieve saved ZIP',
      `<div class="stack"><p>${summary(d)}</p><div role="status" class="notice">Checking current access and file integrity…</div></div>`,
    );
    const request = sheet.firstElementChild;
    setTimeout(() => {
      if (
        !request.isConnected ||
        token !== retrievalToken ||
        key() !== ws ||
        !dataset(id) ||
        !document.querySelector('dialog[open]')
      )
        return;
      if (!canDownload(dataset(id))) return blockRetrieval(id);
      if (active('retrieval-revoked')) {
        recovered.add(scenario());
        closeModal();
        if (site()) revokeAccess();
        else go('datasets');
        return toast('Access has been revoked.');
      }
      if (active('retrieval-expired') || active('retrieval-integrity')) {
        modal(
          'ZIP retrieval interrupted',
          `<div class="stack"><p role="alert" class="notice error">${active('retrieval-expired') ? 'This temporary download link expired. Request a new link.' : 'File integrity couldn’t be verified. Delivery is blocked.'}</p><div class="actions">${btn('Close', 'closeModal()')}${btn('Retry', `data036.downloadRetry('${id}')`, 'primary')}</div></div>`,
        );
        return;
      }
      modal(
        'Download ready',
        `<div class="stack"><div class="notice success" role="status">✓ Access and file integrity verified in this fixture.</div><strong>${esc(d.name.toLowerCase().replaceAll(' ', '-'))}-v${d.version}-${esc(id)}.zip</strong><p>${esc(d.size)} MB ZIP · ${formats(d)}. Browser handoff is simulated. No new run or generation credits are required.</p><div class="actions">${btn('Done', 'closeModal()', 'primary')}</div></div>`,
      );
    }, 300);
  }
  function remove(target) {
    const [kind, id] = target.split(':');
    const d = kind === 'dataset' ? dataset(id) : event(id);
    if (!canEdit() || !d) return toast('This action is no longer available.');
    const ws = key();
    const cancel = btn('Cancel', 'closeModal()');
    const label = kind === 'dataset' ? 'Delete dataset' : 'Delete history entry';
    modal(
      label + ' ' + id + '?',
      `<div class="stack"><p class="muted">${esc(context())}</p><div class="panel stack"><strong>${summary(d)}</strong><span>${esc(id)}${kind === 'dataset' ? ' · ' + esc(d.size) + ' MB ZIP' : ''}</span></div>
      <p>${kind === 'dataset' ? `Everyone with access will immediately lose this dataset, all its tables and formats, and its ZIP. Existing download links stop working. The configuration, other runs and independent copies remain.${d.eventId && event(d.eventId) ? ' The retained history entry will be marked Dataset Deleted.' : ''}` : 'The selected history entry and its run metadata will be permanently removed. The configuration and independently retained datasets remain accessible.'}</p>
      <p>Deletion cannot be undone. Applicable backups and replicas will be purged within 30 calendar days. Lifetime activity totals remain.</p>
      <div class="actions">${cancel}${btn(label, `data036.confirm('${target}','${ws}')`, 'danger')}</div></div>`,
    );
    document.querySelector('dialog[open] .actions button')?.focus();
  }
  function commit(target, ws) {
    const [kind, id] = target.split(':');
    if (key() !== ws || !canEdit()) return closeModal();
    const s = space();
    const d = kind === 'dataset' ? dataset(id) : event(id);
    if (!d) {
      closeModal();
      go(kind === 'dataset' ? 'datasets' : 'history');
      return toast('The selected resource is unavailable.');
    }
    ++previewToken;
    if (kind === 'dataset') {
      s.datasets = s.datasets.filter((x) => x.id !== id);
      const e = event(d.eventId);
      if (e) {
        e.status = 'Dataset Deleted';
        e.datasetId = null;
      }
    } else {
      s.events = s.events.filter((x) => x.id !== id);
      s.datasets.forEach((x) => {
        if (x.eventId === id) x.eventId = null;
      });
    }
    save();
    closeModal();
    go(kind === 'dataset' ? 'datasets' : 'history');
    toast((kind === 'dataset' ? 'Dataset ' : 'History entry ') + id + ' deleted.');
  }
  function confirm(target, ws) {
    const [kind, id] = target.split(':');
    if (key() !== ws || !canEdit()) return closeModal();
    if (active(kind + '-delete-revoked')) {
      recovered.add(scenario());
      closeModal();
      if (site()) revokeAccess();
      else go(kind === 'dataset' ? 'datasets' : 'history');
      return toast('Permission changed. Deletion stopped.');
    }
    if (active(kind + '-delete-failed')) {
      modal(
        'Deletion unsuccessful',
        `<div class="stack"><p role="alert" class="notice error">${kind === 'dataset' ? 'Dataset' : 'History entry'} wasn’t deleted. The selected resource remains available.</p><div class="actions">${btn('Close', 'closeModal()')}${btn('Retry', `data036.deleteRetry('${target}')`, 'primary')}</div></div>`,
      );
      return;
    }
    if (active(kind + '-delete-unknown')) {
      modal(
        'Check deletion status',
        `<div class="stack"><p role="alert" class="notice">We couldn’t confirm deletion of ${esc(id)}. Verify the original target before another attempt.</p><div class="actions">${btn('Check status', `data036.check('${target}','${ws}')`, 'primary')}</div></div>`,
      );
      return;
    }
    commit(target, ws);
  }
  window.data036 = {
    navigate(path) {
      if (path.startsWith('details/') && app.querySelector('#data-results')) {
        listReturn.set(key() + 'datasets', {
          action: document.activeElement?.getAttribute('onclick'),
          y: window.scrollY,
        });
      }
      go(path);
    },
    clear() {
      const kind = app.querySelector('#data-outcome') ? 'history' : 'datasets';
      filters.delete(key() + kind);
      go(kind);
    },
    retry(name) {
      recovered.add(name);
      refresh();
    },
    preview,
    closePreview() {
      ++previewToken;
      const n = document.querySelector('#data-preview');
      const f = n?._focus;
      if (n) n.innerHTML = '';
      f?.focus();
    },
    previewRetry(id, i) {
      recovered.add(scenario());
      preview(id, i);
    },
    download,
    downloadRetry(id) {
      recovered.add(scenario());
      download(id);
    },
    remove,
    confirm,
    deleteRetry(target) {
      recovered.add(scenario());
      remove(target);
    },
    check(target, ws) {
      recovered.add(scenario());
      if (key() !== ws || !canEdit()) return closeModal();
      modal(
        'Deletion status verified',
        `<div class="stack"><p role="status">The resource is still retained. You may request a fresh deletion review.</p><div class="actions">${btn('Close', 'closeModal()')}${btn('Review again', `data036.remove('${target}')`, 'primary')}</div></div>`,
      );
    },
  };
  window.renderData = (page, id) => {
    ++previewToken;
    ++retrievalToken;
    if (page === 'datasets') inventory('datasets');
    else if (page === 'history') inventory('history', id);
    else if (page === 'details') details(id);
  };
})();
