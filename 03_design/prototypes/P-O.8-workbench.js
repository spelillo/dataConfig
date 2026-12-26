(() => {
  const stores = new Map();
  const steps = [
    'Structure',
    'Relationships',
    'Data Rules',
    'Distributions & Behavior',
    'Generation Preferences',
  ];
  const $ = (id) => document.getElementById(id);
  const btn = (label, route, cls = '') =>
    `<button class="${cls}" data-destination="${route}">${esc(label)}</button>`;
  const action = (id, label, cls = '', enabled = true) =>
    `<button id="${id}" class="${cls}" ${enabled ? '' : 'disabled'}>${esc(label)}</button>`;
  const on = (id, callback) => {
    if ($(id)) $(id).onclick = callback;
  };
  const tag = (value) => `<span class="badge">${esc(value)}</span>`;
  const siteName = () => currentSite()?.name || '';
  // Keep Ready values independent of the editable buffer, including nested fields.
  function revision(s) {
    return Object.freeze({
      name: s.name, updated: s.updated, threshold: s.threshold,
      cardinality: s.cardinality, distribution: s.distribution, behavior: s.behavior,
      count: s.count, format: s.format, seed: s.seed, profile: s.profile,
      fields: Object.freeze([...s.fields]),
      tableFields: Object.freeze({
        Customers: Object.freeze([...s.tableFields.Customers]),
        Items: Object.freeze([...s.tableFields.Items]),
      }),
    });
  }
  const store = (siteId = state.activeSite) => {
    const key = siteId;
    const site = state.sites.find((item) => item.id === siteId);
    const directResult = scenario === 'accepted-result';
    if (!stores.has(key)) {
      const initial = {
        name: site?.name === 'Inventory Testing' ? 'Stock Movements' : 'Retail Orders',
        ready: site?.empty ? 0 : directResult ? 2 : 1,
        deletedConfig: !!site?.empty,
        draft:
          scenario === 'draft-review' ||
          scenario === 'draft-editor' ||
          scenario === 'stale-save' ||
          scenario === 'stale-approval',
        archived: false,
        threshold: 100,
        versions: {},
        selected: 1,
        table: 'Orders',
        tableFields: {
          Customers: ['customer_id', 'first_name', 'last_name', 'email', 'phone', 'created_at'],
          Items: ['item_id', 'order_id', 'product_name', 'quantity', 'unit_price'],
        },
        author: 'Marina Patel',
        runNumber: directResult ? 1050 : 1049,
        updated: directResult || scenario.startsWith('draft-') ? 'Alex Morgan' : 'Marina Patel',
        schemaOnly: true,
        profile: false,
        fields: ['order_id', 'customer_id', 'order_date', 'subtotal', 'discount'],
        rows: site?.empty
          ? []
          : [
              { id: 'DS-1048', event: 'GEN-1048', version: 1, author: 'Marina Patel', formats: 'CSV · SQL' },
              ...(directResult
                ? [
                    {
                      id: 'DS-1049',
                      event: 'GEN-1049',
                      version: 2,
                      author: 'Alex Morgan',
                      formats: 'CSV · SQL',
                    },
                  ]
                : []),
            ],
        deleted: [],
        removedEvents: [],
        snapshots: [],
        replicas: [],
        count: 30000,
        format: 'CSV',
        seed: 42,
        selectedDataset: directResult ? 'DS-1049' : 'DS-1048',
         phase: 'Generating',
         checked: false,
         terminatedRun: null,
         terminatedStatus: null,
         completedRun: null,
         completedStatus: null,
      };
      if (initial.ready) {
        initial.versions[1] = revision({ ...initial, threshold: null, updated: initial.author });
        if (directResult) initial.versions[2] = revision(initial);
      }
      stores.set(key, initial);
    }
    return stores.get(key);
  };
  const scope = () => `${org} / ${siteName()} · ${currentSite()?.access || ''} access`;
  const render = (title, body, description = scope()) => {
    if (!currentSite()) {
      go('access-lost');
      return false;
    }
    app.innerHTML = `<section class="workspace040 wb040">${heading(title, description)}${!canEdit() ? '<div class="notice">Read access · You can inspect authorized saved work. Editing and generation are unavailable.</div>' : ''}${body}</section>`;
    return true;
  };
  const guard =
    (fn, download = false) =>
    () => {
      if (!currentSite()) {
        closeModal();
        go('access-lost');
        return;
      }
      if (download ? !canDownload() : !canEdit()) {
        toast('Your current Site access does not allow this action.');
        return;
      }
      fn();
    };
  const grid = (main, aside) =>
    `<div class="wb-grid"><div class="stack">${main}</div><aside class="stack">${aside}</aside></div>`;
  const panel = (title, content) => `<section class="panel stack"><h2>${title}</h2>${content}</section>`;
  const table = (headers, rows) =>
    `<div class="table-wrapper"><table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function config(page) {
    const s = store();
    const rows = [];
    s.snapshots.forEach((snap) =>
      rows.push([
        esc(snap.name),
        `v${snap.version}`,
        tag('Imported · Read-only'),
        esc(snap.author),
        btn('View snapshot', 'snapshot'),
      ]),
    );
    s.replicas.forEach((rep, i) =>
      rows.push([esc(rep.name), 'v1', tag('Draft'), esc(rep.author), action(`wb-replica-${i}`, 'Resume')]),
    );
    if (!s.deletedConfig) {
      if (s.ready)
        rows.push([
          `<strong>${esc(s.versions[s.ready].name)}</strong><br><span class="muted">CFG-1048 · Retail & commerce</span>`,
          `v${s.ready}`,
          tag(s.archived ? 'Archived' : 'Ready'),
          esc(s.author),
          btn('View versions', 'versions'),
        ]);
      if (s.draft)
        rows.push([
          esc(s.name),
          `v${s.ready + 1}`,
          tag('Draft'),
          esc(s.updated),
          btn(canEdit() ? 'Resume' : 'View draft', 'editor-3'),
        ]);
    }
    if (page === 'configs') {
      render(
        'Configurations',
        `<div class="between"><p>Configuration inventory for this Site</p>${btn('New configuration', 'create-config', 'primary')}</div>${panel('Saved configurations', `<label>Find configuration<input id="wb-search" placeholder="Search name or ID"></label>${table(['Configuration', 'Version', 'Status', 'Contributor', ''], rows)}<p id="wb-no-results" hidden>No matching configurations. Try a different search.</p>`)}${panel('Recent generation', `<p>See retained datasets and generation history for this Site.</p><div class="actions">${btn('Datasets', 'datasets')}${btn('Generation history', 'history')}</div>`)}`,
      );
      if (!canEdit()) document.querySelector('.wb040 [data-destination="create-config"]').disabled = true;
      s.replicas.forEach((rep, i) =>
        on(`wb-replica-${i}`, () => {
          s.activeReplica = i;
          go('replica-draft');
        }),
      );
      if ($('wb-search'))
        $('wb-search').oninput = (e) => {
          const rows = [...document.querySelectorAll('.wb040 tbody tr')];
          rows.forEach(
            (r) => (r.hidden = !r.textContent.toLowerCase().includes(e.target.value.toLowerCase())),
          );
          $('wb-no-results').hidden = rows.some((r) => !r.hidden);
        };
      return;
    }
    if (s.deletedConfig) {
      render(
        'Configuration unavailable',
        panel('Configuration deleted', btn('Return to configurations', 'configs')),
      );
      return;
    }
    const versions = Object.keys(s.versions).reverse().map((key) => {
      const version = Number(key);
      const saved = s.versions[version];
      return [
        `v${version}`,
        tag(s.archived ? 'Archived' : 'Ready'),
        esc(saved.updated),
        ruleText(saved.threshold),
        action(version === s.ready ? 'wb-view-current' : 'wb-view-v' + version,
          'View saved version', !canEdit() && version === s.ready ? 'primary' : ''),
      ];
    });
    if (s.draft)
      versions.push([
        `v${s.ready + 1}`,
        tag('Draft'),
        esc(s.updated),
        ruleText(s.threshold),
        btn('Resume', 'editor-3'),
      ]);
    render(
      s.versions[s.ready]?.name || s.name,
      `${panel('Version history', `${table(['Version', 'Status', 'Contributor', 'Rule', ''], versions)}<p class="muted">Organization-owned configuration · Created by ${esc(s.author)} · Ready versions are immutable.</p>`)}<div class="panel stack"><h2>Configuration actions</h2><div class="actions">${action('wb-new', s.draft ? 'Resume Draft' : 'Edit as new Draft', canEdit() && !s.archived ? 'primary' : '', canEdit() && !s.archived)}${btn('Copy to Site', 'copy')}${action('wb-run-saved', 'Run saved version v' + (s.reviewVersion || s.ready), '', !!s.ready && canEdit())}${action('wb-archive', s.archived ? 'Restore' : 'Archive', s.archived && canEdit() ? 'primary' : '', canEdit())}${action('wb-delete-config', 'Delete configuration', 'danger', canEdit())}</div></div>${panel(
        'Saved results',
        table(
          ['Dataset', 'Generation', 'Version', 'Generated by'],
          s.rows.map((r, i) => [
            action(`wb-version-row-${i}`, r.id),
            esc(r.event),
            `v${r.version}`,
            esc(r.author),
          ]),
        ),
      )}`,
    );
    if (!canEdit()) document.querySelector('.wb040 [data-destination="copy"]').disabled = true;
    for (const key of Object.keys(s.versions)) {
      const version = Number(key);
      on(version === s.ready ? 'wb-view-current' : 'wb-view-v' + version, () => {
        s.reviewVersion = version;
        go('review');
      });
    }
    on('wb-run-saved', () => {
      s.reviewVersion = s.reviewVersion || s.ready;
      go('run-review');
    });
    s.rows.forEach((r, i) =>
      on(`wb-version-row-${i}`, () => {
        s.selectedDataset = r.id;
        go('dataset-details');
      }),
    );
    on(
      'wb-new',
      guard(() => {
        if (!s.draft) {
          const base = s.versions[s.reviewVersion || s.ready];
          if (!base) return;
          Object.assign(s, base, {
            fields: [...base.fields],
            tableFields: { Customers: [...base.tableFields.Customers], Items: [...base.tableFields.Items] },
          });
          s.lastMinimum = base.threshold;
          s.previewEnabled = false;
          s.draft = true;
        }
        s.reviewVersion = null;
        s.updated = 'Alex Morgan';
        go('editor-3');
      }),
    );
    on(
      'wb-archive',
      guard(() => {
        s.archived = !s.archived;
        toast(s.archived ? 'Configuration archived' : 'Configuration restored');
        config(page);
      }),
    );
    on(
      'wb-delete-config',
      guard(() =>
        deletion(
          'configuration',
          `${s.name} · CFG-1048`,
          `${s.ready}${s.draft ? ' + Draft' : ''} saved versions and ${s.rows.length} retained datasets. History retains deletion markers. Independent copies survive.`,
          () => {
            s.deletedConfig = true;
            s.deleted.push(...s.rows.filter((r) => !r.sourceDataset));
            s.rows = s.rows.filter((r) => r.sourceDataset);
            go('configs');
          },
        ),
      ),
    );
  }
  function creation(page) {
    const s = store();
    if (!canEdit()) {
      render(
        'Creating configurations',
        panel('Edit access required', btn('Return to configurations', 'configs')),
      );
      return;
    }
    if (page === 'create-config') {
      render(
        'New configuration',
        `<div class="wb-cards">${[
          ['Template', 'Choose a starting model for your use case.', 'template'],
          ['Import schema', 'Map a local file with schema-only defaults.', 'schema-import'],
          ['Start from scratch', 'Create tables manually or with dave.', 'scratch'],
        ]
          .map(([title, description, url]) =>
            panel(title, `<p>${description}</p>${btn('Continue', url, 'primary')}`),
          )
          .join('')}</div>${btn('Cancel', 'configs')}`,
      );
      return;
    }
    if (page === 'calibration' || page === 'sample-review' || page === 'profile') {
      calibration(page);
      return;
    }
    if (page === 'schema-import') {
      s.importName ??= 'Retail Orders';
      s.schemaOnly = true;
      s.sampleGate = null;
    }
    const inner =
      page === 'template'
        ? `<label>Industry<select><option>Retail & commerce</option><option>Finance</option><option>Operations</option></select></label><label>Template<select><option>Retail Orders</option><option>Personal Budget</option><option>Warehouse Stock</option></select></label><div class="notice">Customers → Orders → Items · 3 tables · 16 fields</div>`
        : page === 'schema-import'
          ? `<label>Schema source<input type="file" id="wb-file" accept=".csv,.json,.sql,.xlsx"></label><div class="notice">Schema only · 0 source rows transmitted · Local illustrative mapping</div>${table(
              ['Detected field', 'Proposed type'],
              [
                ['order_id', 'Integer'],
                ['subtotal', 'Decimal'],
                ['order_date', 'Date'],
              ],
            )}${btn('Optional historical calibration', 'calibration')}`
          : `<label>Starting method<select id="wb-method"><option>Manual structure</option><option>dave-assisted proposal</option></select></label><label>Describe your use case (optional)<textarea placeholder="Orders and items for QA testing"></textarea></label><p class="muted">dave proposals require a separate review before applying to the Draft.</p>`;
    render(
      page === 'template'
        ? 'Choose a template'
        : page === 'schema-import'
          ? 'Import schema'
          : 'Start from scratch',
      grid(
        panel(
          'Create a Draft',
          `${inner}<label>Configuration name (required)<input id="wb-name" value="${page === 'schema-import' ? esc(s.importName) : 'Retail Orders'}"></label><p id="wb-error" role="alert"></p><div class="actions">${btn('Back', 'create-config')}${action('wb-create', 'Create Draft', 'primary')}</div>`,
        ),
        panel(
          'Destination',
          `<strong>${esc(siteName())}</strong><p>Owned by ${esc(org)} · Created by Alex Morgan</p>`,
        ),
      ),
    );
    if (page === 'schema-import') {
      $('wb-name').oninput = $('wb-name').onchange = () => {
        s.importName = $('wb-name').value.trim();
      };
    }
    on(
      'wb-create',
      guard(() => {
        if (!$('wb-name').value.trim()) {
          $('wb-error').textContent = 'Enter a configuration name.';
          return;
        }
        if (s.draft) {
          toast('Resume your current Draft before starting another.');
          go('editor-1');
          return;
        }
        if (page === 'schema-import') {
          s.importName = $('wb-name').value.trim();
          return applyImport(s, false);
        }
        s.name = $('wb-name').value.trim();
        s.deletedConfig = false;
        s.previewEnabled = false;
        s.draft = true;
        s.updated = 'Alex Morgan';
        go('editor-1');
      }),
    );
  }
  function applyImport(s, approvedProfile) {
    if (s.importName === '') {
      toast('Enter a configuration name before applying the schema.');
      go('schema-import');
      return;
    }
    if (s.draft) {
      render('Import schema', panel('Draft in progress',
        `<p>Finish ${esc(s.name)} before applying the imported fields. Your current Draft is still saved.</p>${btn('Resume Draft', 'editor-1', 'primary')}${btn('Review mapping', 'schema-import')}`));
      return;
    }
    s.name = s.importName || 'Retail Orders';
    s.fields = ['order_id', 'subtotal', 'order_date'];
    s.draft = true;
    s.deletedConfig = false;
    s.previewEnabled = false;
    s.reviewVersion = null;
    s.updated = 'Alex Morgan';
    s.table = 'Orders';
    s.schemaOnly = !approvedProfile;
    s.profile = approvedProfile;
    if (!approvedProfile) s.sampleGate = null;
    s.importName = null;
    go('editor-1');
  }
  function calibration(page) {
    const s = store();
    if (page === 'calibration') {
      s.sampleGate = null;
      const schemaOnly = !!s.schemaOnly;
      render(
        'Historical calibration',
        panel(
          'Synthetic Replacement',
          `<label class="wb-check"><input id="wb-replace" type="checkbox" ${schemaOnly ? '' : 'checked'}> Synthetic Replacement</label><p>Default OFF: schema only. ON replaces values locally with consistent fictional values. No raw records are sent. Approved transformed samples can be checked and contribute only after governed review.</p><div class="actions">${action('wb-schema-only', 'Continue schema-only', schemaOnly ? 'primary' : '')}${action('wb-samples', 'Review transformed sample', schemaOnly ? '' : 'primary', !schemaOnly)}</div>`,
        ),
      );
      on('wb-schema-only', guard(() => applyImport(s, false)));
      $('wb-replace').onchange = (e) => {
        s.schemaOnly = !e.target.checked;
        $('wb-samples').disabled = s.schemaOnly;
        $('wb-schema-only').className = s.schemaOnly ? 'primary' : '';
        $('wb-samples').className = s.schemaOnly ? '' : 'primary';
      };
      on('wb-samples', guard(() => go('sample-review')));
      return;
    }
    if (page === 'sample-review') {
      s.sampleGate = null;
      const fail = scenario === 'gate-fail',
        flagged = scenario === 'gate-flag';
      render(
        'Review transformed sample',
        `${panel(
          'Locally transformed sample',
          `${table(
            ['order_id', 'customer', 'subtotal'],
            [
              ['1001', 'Jamie Example', '$99.99'],
              ['1002', 'Avery Example', '$100.00'],
            ],
          )}<p>Approve this transformed sample and privacy gate. Raw records stay local.</p><label class="wb-check"><input id="wb-sample-approve" type="checkbox" ${fail ? 'disabled' : ''}> I approve this transformed sample for the gate.</label>`,
        )}${panel('Privacy gate', `<div class="notice">${fail ? 'Fail · Transmission and contribution blocked. Correct the local replacement or use schema only.' : flagged ? 'Flagged pass · Review flagged patterns before proceeding.' : 'Awaiting explicit sample approval.'}</div><div class="actions">${fail ? btn('Back to calibration', 'calibration') : ''}${action('wb-use-schema-only', 'Use schema only', fail ? 'primary' : '')}${action('wb-check-sample', 'Check approved sample', fail ? '' : 'primary', false)}</div>`)}`,
      );
      on('wb-use-schema-only', guard(() => applyImport(s, false)));
      if (!$('wb-sample-approve').disabled)
        $('wb-sample-approve').onchange = (e) => ($('wb-check-sample').disabled = !e.target.checked);
      on(
        'wb-check-sample',
        guard(() => {
          if (fail || !$('wb-sample-approve').checked) return;
          s.sampleGate = flagged ? 'Flagged pass' : 'Pass';
          go('profile');
        }),
      );
      return;
    }
    render(
      'Calibration profile',
      panel(
        'Profile evidence',
        `<p>Profile v1 · ${esc(s.sampleGate ?? 'Pass')} · proposed transformed-sample evidence</p>${table(
          ['Field', 'Observed pattern'],
          [
            ['subtotal', 'Right-skewed distribution'],
            ['order_date', 'Seasonal distribution'],
          ],
        )}<p>Business rules take precedence over calibration.</p><div class="actions">${btn('Recalibrate', 'calibration')}${btn('Keep prior profile', 'editor-1')}${action('wb-accept-profile', 'Accept profile', 'primary')}</div>`,
      ),
    );
    on(
      'wb-accept-profile',
      guard(() => {
        if (scenario === 'gate-fail' || !s.sampleGate) {
          go('sample-review');
          return;
        }
        toast('Profile accepted');
        applyImport(s, true);
      }),
    );
  }
  function editor(page) {
    const s = store(),
      step = Number(page.slice(-1)),
      isRead = !canEdit();
    const activeFields = s.table === 'Orders' ? s.fields : s.tableFields[s.table];
    if (!s.draft && !isRead) {
      render(
        'Saved configuration',
        panel(
          'Start an independent Draft',
          `<p>Ready versions are immutable. Create a new Draft from Versions before editing.</p>${btn('View versions', 'versions')}`,
        ),
      );
      return;
    }
    if (!isRead) s.reviewVersion = null;
    const threshold = isRead ? s.versions[s.reviewVersion || s.ready]?.threshold : s.threshold;
    const disabled = isRead ? 'disabled' : '';
    const tabs = `<nav class="wb-steps" aria-label="Configuration steps">${steps.map((title, i) => `<a href="#site/${state.activeSite}/editor-${i + 1}" data-destination="editor-${i + 1}" ${i === step - 1 ? 'aria-current="step"' : ''}><small>Step ${i + 1}</small><strong>${title}</strong></a>`).join('')}</nav>`;
    const content = [
      `<div class="wb-tabs">${['Customers', 'Orders', 'Items'].map((t) => `<button id="wb-table-${t}" aria-pressed="${s.table === t}">${t}</button>`).join('')}</div>${table(
        ['Field', 'Type', 'Required'],
        activeFields.map((field, i) => [
          esc(field),
          field.endsWith('_id')
            ? 'Integer'
            : field.includes('date')
              ? 'Date'
              : /subtotal|discount|price/.test(field)
                ? 'Decimal'
                : 'Text',
          i === 0 ? 'Yes' : 'No',
        ]),
      )}<div class="row"><label>New field<input id="wb-field" ${disabled} placeholder="shipping_cost"></label>${action('wb-add', 'Add field', '', !isRead)}</div>`,
      `${table(
        ['Parent', 'Child', 'Cardinality'],
        [
          ['Customers.customer_id', 'Orders.customer_id', 'One to many'],
          ['Orders.order_id', 'Items.order_id', 'One to many'],
        ],
      )}<label>Relationship cardinality<select id="wb-cardinality" ${disabled}><option>One to many</option><option>One to one</option></select></label><p class="notice">Dependency check · Orders and Items have valid parents.</p>`,
      `${table(['Rule', 'Current definition', 'Status'], [['Flat discount', `<span id="wb-rule-current">${esc(ruleText(threshold))}</span>`, tag('Valid')]])}<label>Discount style<select id="wb-discount" ${disabled}><option ${threshold !== null ? 'selected' : ''}>Minimum subtotal</option><option ${threshold === null ? 'selected' : ''}>Every order</option></select></label><label>Minimum subtotal (USD)<input type="number" id="wb-threshold" value="${threshold ?? s.lastMinimum ?? 100}" min="0" step="0.01" ${isRead || threshold === null ? 'disabled' : ''}></label><h3>Boundary check</h3><div id="wb-boundary">${boundary(threshold)}</div>`,
      `<label>Order subtotal distribution<select id="wb-distribution" ${disabled}><option>Right skewed</option><option>Uniform</option></select></label><label>Scenario<select id="wb-behavior" ${disabled}><option>Baseline</option><option>Peak season</option><option>Edge cases</option></select></label><label class="wb-check"><input type="checkbox" id="wb-preview" ${s.previewEnabled && !isRead ? 'checked' : ''} ${disabled}> Enable illustrative preview</label><div id="wb-preview-data"></div><p class="muted">Preview creates no run or history.</p>`,
      `<label>Default row count (Orders)<input id="wb-count" type="number" min="1" value="${s.count}" ${disabled}></label><label>Preferred format<select id="wb-format" ${disabled}>${['CSV', 'SQL', 'Excel', 'JSON'].map((f) => `<option ${s.format === f ? 'selected' : ''}>${f}</option>`).join('')}</select></label><label>Seed<input id="wb-seed" type="number" value="${s.seed}" ${disabled}></label><p>Run entitlement and resolved request are checked separately before generation.</p><div id="wb-preview-data"></div>`,
    ][step - 1];
    render(
      `${s.name} · ${isRead ? 'Saved version' : `v${s.ready + 1} Draft`}`,
      `${tabs}${grid(panel(steps[step - 1], `${content}<div class="between"><span id="wb-save-state" role="status">${isRead ? 'Read only' : 'Saved · Alex Morgan'}</span>${action('wb-save', 'Save Draft', '', !isRead)}</div><div class="actions">${step > 1 ? btn('Back', `editor-${step - 1}`) : btn('Configurations', 'configs')}${btn(step === 5 ? 'Review configuration' : 'Continue', step === 5 ? 'review' : `editor-${step + 1}`, 'primary')}</div>`), panel('dave · AI assistant', `${isRead ? '<p>Assistant changes require Edit access.</p>' : '<label>Ask dave<textarea id="wb-ask" placeholder="Suggest a realistic order rule"></textarea></label>' + action('wb-propose', 'Review suggestion') + '<div id="wb-proposal"></div>'}<p class="muted">Changes require your explicit approval.</p>`) + panel('Attribution', `<p>Created by ${esc(s.author)}</p><p>Latest contributor: ${esc(s.updated)}</p><p>${esc(org)} owns this configuration.</p>`))}`,
    );
    for (const key of ['cardinality', 'distribution', 'behavior', 'count', 'format', 'seed']) {
      const field = $('wb-' + key);
      if (!field || isRead) continue;
      if (s[key] !== undefined) field.value = s[key];
      field.onchange = () => {
        if (!field.value || !field.checkValidity()) {
          field.value = s[key];
          toast('Enter a valid value before continuing.');
          return;
        }
        s[key] = field.type === 'number' ? Number(field.value) : field.value;
        if (step >= 4 && s.previewEnabled) $('wb-preview-data').innerHTML = draftPreview(s);
        s.updated = 'Alex Morgan';
      };
    }
    ['Customers', 'Orders', 'Items'].forEach((t) =>
      on(`wb-table-${t}`, () => {
        s.table = t;
        editor(page);
      }),
    );
    on(
      'wb-add',
      guard(() => {
        const field = $('wb-field');
        const value = field.value.trim();
        if (!value) {
          showWbFieldError(field, 'Enter a field name.', 'wb-field-error');
          field.focus({ preventScroll: true });
          return;
        }
        if (activeFields.includes(value)) {
          showWbFieldError(field, 'That field name already exists.', 'wb-field-error');
          field.focus({ preventScroll: true });
          return;
        }
        clearWbFieldError(field);
        activeFields.push(value);
        editor(page);
      }),
    );
    const refreshRule = () => {
      if ($('wb-rule-current')) $('wb-rule-current').textContent = ruleText(s.threshold);
      if ($('wb-boundary')) $('wb-boundary').innerHTML = boundary(s.threshold);
    };
    const minimum = $('wb-threshold');
    if (minimum && !isRead) {
      const updateMinimum = () => {
        if (!canEdit() || minimum.disabled || s.threshold === null) return;
        if (minimum.value === '' || !minimum.checkValidity()) return;
        s.threshold = minimum.valueAsNumber;
        refreshRule();
      };
      minimum.oninput = minimum.onchange = updateMinimum;
      $('wb-discount').onchange = (e) => {
        if (!canEdit()) return;
        if (s.threshold !== null) s.lastMinimum = s.threshold;
        s.threshold = e.target.value === 'Every order' ? null : (s.lastMinimum ?? 100);
        minimum.disabled = s.threshold === null;
        minimum.value = s.lastMinimum ?? 100;
        clearWbFieldError(minimum);
        refreshRule();
      };
    }
    if (!isRead && step >= 4) {
      const updatePreview = () => { $('wb-preview-data').innerHTML = s.previewEnabled ? draftPreview(s) : ''; };
      updatePreview();
      if ($('wb-preview')) $('wb-preview').onchange = e => {
        s.previewEnabled = e.target.checked;
        updatePreview();
      };
    }
    on(
      'wb-save',
      guard(() => {
        if ($('wb-count')) {
          s.count = Math.max(1, Number($('wb-count').value));
          s.format = $('wb-format').value;
          s.seed = Number($('wb-seed').value);
        }
        if (scenario === 'stale-save') {
          $('wb-save-state').textContent =
            'A newer revision exists. Review current saved changes before retrying.';
          return;
        }
        s.updated = 'Alex Morgan';
        $('wb-save-state').textContent = 'Saved · Alex Morgan';
        toast('Draft saved');
      }),
    );
    on(
      'wb-propose',
      guard(() => {
        $('wb-proposal').innerHTML =
          '<div class="notice">Proposal · use a $100 minimum subtotal to test eligibility boundary.</div>' +
          action('wb-accept-proposal', 'Apply proposal');
        on(
          'wb-accept-proposal',
          guard(() => {
            s.threshold = 100;
            go('editor-3');
            toast('Proposal applied to Draft');
          }),
        );
      }),
    );
  }
  function ruleText(value) {
    return value === null || value === undefined
      ? '10% discount on every order'
      : `10% discount on subtotals of at least $${Number(value).toFixed(2)}`;
  }
  function boundary(value) {
    if (value === null)
      return table(
        ['Subtotal', 'Discount', 'Eligible'],
        [
          ['$99.99', '$10.00', 'Yes'],
          ['$100.00', '$10.00', 'Yes'],
          ['$100.01', '$10.00', 'Yes'],
        ],
      );
    return table(
      ['Subtotal', 'Discount', 'Eligible'],
      [value - 0.01, value, value + 0.01].map((n) => [
        `$${n.toFixed(2)}`,
        `$${(n >= value ? n * 0.1 : 0).toFixed(2)}`,
        n >= value ? 'Yes' : 'No',
      ]),
    );
  }
  function review() {
    const s = store();
    const editable = canEdit() && s.draft && !s.reviewVersion;
    const version = s.reviewVersion || s.ready + (editable ? 1 : 0);
    const settings = editable ? revision(s) : s.versions[version];
    if (!settings || s.deletedConfig) {
      render('Configuration unavailable', btn('Return to configurations', 'configs'));
      return;
    }
    render(
      'Review configuration',
      grid(
        panel(
          `${esc(settings.name)} · v${version}`,
          `<p>${editable ? 'Review the exact saved Draft before approval. Approved Ready versions are immutable.' : 'Saved version · Ready'}</p>${table(
            ['Scope', 'Definition'],
            [
              ['Structure', 'Customers, Orders, Items'],
              ['Relationships', esc(settings.cardinality || 'One to many')],
              ['Distribution', esc(settings.distribution || 'Right skewed')],
              ['Scenario', esc(settings.behavior || 'Baseline')],
              ['Orders', settings.count.toLocaleString()],
              ['Preferred format', esc(settings.format)],
              ['Seed', String(settings.seed)],
              ['Rule', esc(ruleText(settings.threshold))],
              ['Calibration', settings.profile ? 'Approved profile' : 'Schema only'],
              ['Contributor', esc(settings.updated)],
            ],
          )}${editable && s.previewEnabled ? draftPreview(s) : ''}${editable ? `<label class="wb-check"><input id="wb-confirm-version" type="checkbox"> I approve this exact saved configuration version.</label>${action('wb-approve', 'Approve configuration', 'primary', false)}` : btn('View versions', 'versions')}`,
        ),
        panel(
          'Next step',
          `<p>Configuration approval freezes the version. Generation requires a separate approved request with current entitlement.</p>${btn('Run settings', 'run-review')}`,
        ),
      ),
    );
    if ($('wb-confirm-version'))
      $('wb-confirm-version').onchange = (e) => ($('wb-approve').disabled = !e.target.checked);
    on(
      'wb-approve',
      guard(() => {
        if (!editable || !$('wb-confirm-version').checked || s.archived || !s.draft || s.ready + 1 !== version) return;
        if (scenario === 'stale-approval') {
          toast('Saved revision changed. Review the new version.');
          go('editor-3');
          return;
        }
        s.reviewVersion = null;
        s.ready++;
        s.versions[version] = settings;
        s.draft = false;
        s.updated = 'Alex Morgan';
        toast('Configuration is Ready');
        go('run-review');
      }),
    );
  }
  function runReview() {
    const s = store();
    const version = s.reviewVersion || (s.draft ? null : s.ready);
    const saved = s.versions[version];
    const settings = saved || s;
    const blocked =
      !canEdit() ||
      ['no-entitlement', 'credits-blocked', 'storage-blocked', 'preflight-blocked'].includes(scenario) ||
      s.archived || s.deletedConfig || !saved;
    const why = !canEdit()
      ? 'Edit access required.'
      : s.archived
        ? 'Archived version must be restored.'
        : !saved || s.deletedConfig
          ? 'Approve the configuration version first.'
          : scenario === 'preflight-blocked'
            ? 'Preflight check failed. Return to versions and review the request.'
            : scenario === 'storage-blocked'
              ? 'Storage capacity reached.'
              : scenario === 'credits-blocked'
                ? 'Insufficient eligible credits.'
                : 'Generation entitlement unavailable.';
    render(
      'Review generation request',
      grid(
        panel(
          `${esc(settings.name)} · ${saved ? 'Ready v' + version : 'Draft v' + (s.ready + 1)}`,
          `${table(
            ['Requested', 'Resolved', 'Rows'],
            [
              ['Customers', 'Included', '10,000'],
              ['Orders', 'Included', settings.count.toLocaleString()],
              ['Items', 'Included', '60,000'],
            ],
          )}<p>${esc(ruleText(settings.threshold))} · ${esc(settings.distribution || 'Right skewed')} · ${esc(settings.behavior || 'Baseline')}</p><label>Output format<select id="wb-run-format" ${blocked ? 'disabled' : ''}><option>CSV · SQL</option><option>CSV</option><option>SQL</option><option>JSON</option><option>Excel</option></select></label><label>Seed<input id="wb-run-seed" type="number" value="${settings.seed}" ${blocked ? 'disabled' : ''}></label><p>All requested formats include the same accepted rows in one ZIP.</p><div class="notice">${blocked ? esc(why) : 'Preflight passed · workspace, version, dependencies, generation entitlement, illustrative credits and storage checked.'}</div><label class="wb-check"><input id="wb-run-approve" type="checkbox" ${blocked ? 'disabled' : ''}> I approve this resolved request and its scope.</label>${action('wb-start-run', 'Generate Data', blocked ? '' : 'primary', false)}`,
        ),
        panel(
          'Scope and eligibility',
          `<strong>${esc(siteName())}</strong><p>${esc(org)} · Contributor Alex Morgan</p><p class="muted">Illustrative entitlement check. Organization administration alone grants no generation or spending privilege.</p>${btn('Return to versions', 'versions', blocked ? 'primary' : '')}`,
        ),
      ),
    );
    $('wb-run-format').value = settings.format;
    // Any change to the resolved request requires renewed approval.
    for (const id of ['wb-run-format', 'wb-run-seed']) {
      $(id).oninput = $(id).onchange = () => {
        $('wb-run-approve').checked = false;
        $('wb-start-run').disabled = true;
      };
    }
    if ($('wb-run-approve'))
      $('wb-run-approve').onchange = (e) => ($('wb-start-run').disabled = !e.target.checked || blocked);
    on(
      'wb-start-run',
      guard(() => {
        if (blocked || !$('wb-run-approve').checked || state.runActive || s.archived ||
            s.deletedConfig || s.versions[version] !== saved) return;
        // A new generation always needs a distinct identity. The first run of a
        // fresh store keeps its initial number; every subsequent run increments.
        if (s.request || s.completedRun || s.terminatedRun) s.runNumber++;
        s.request = Object.freeze({
          ...saved, version, rows: saved.count + 70000,
          seed: Number($('wb-run-seed').value), format: $('wb-run-format').value,
        });
         s.phase = 'Queued';
         s.checked = false;
         s.terminatedRun = null;
         s.terminatedStatus = null;
         s.completedRun = null;
         s.completedStatus = null;
        state.runActive = true;
        state.runSite = state.activeSite;
        state.runStatus = 'Queued';
        go('run-progress');
      }),
    );
  }
  function retainResult(s) {
    const id = 'DS-' + s.runNumber;
    s.selectedDataset = id;
    if (s.rows.some((row) => row.id === id)) return;
    const request = s.request || s.versions[s.ready];
    if (!request) return;
    s.rows.push({
      ...request, id, event: 'GEN-' + s.runNumber,
      version: request.version ?? s.ready, rows: request.rows ?? request.count + 70000,
      author: 'Alex Morgan', formats: request.format,
    });
  }
  function progress() {
    const s = store();
    if (!canEdit() && !state.runActive) {
      render(
        'Generation unavailable',
        panel('Site access required', btn('Return to configurations', 'configs')),
      );
      return;
    }
    const phases = {
      'run-clarify': 'Clarification required',
      'run-unknown': 'Status unknown',
      'run-check-failed': 'Check-All failed',
      'run-packaging-failed': 'Packaging failed',
      'run-cancelled': 'Cancelled',
      'run-repair': 'Repairing',
      'run-queued': 'Queued',
    };
    if (s.checked && !state.runActive) {
      go('results');
      return;
    }
    if (!s.phaseSet && phases[scenario]) {
      s.phase = phases[scenario];
      s.phaseSet = true;
    }
    if (state.runStatus === 'Cancelled' && !state.runActive) s.phase = 'Cancelled';
    const terminal = ['Cancelled', 'Check-All failed', 'Packaging failed'];
    state.runActive = !terminal.includes(s.phase);
    state.runSite = state.activeSite;
    state.runStatus = s.phase;
    const status = s.phase,
      finished = ['Check-All passed', 'Packaging'].includes(status),
      active = !terminal.includes(status);
    render(
      'Generation progress',
      grid(
        panel(
          `GEN-${s.runNumber} · ${esc(s.request?.name ?? s.name)} v${s.request?.version ?? s.ready}`,
          `<div class="between"><strong>${esc(status)}</strong>${tag(terminal.includes(status) ? 'Attention needed' : 'In progress')}</div><div class="wb-progress" role="progressbar" aria-label="Generation progress" ${status === 'Status unknown' ? '' : `aria-valuenow="${finished ? 100 : 62}" aria-valuemin="0" aria-valuemax="100"`}><span style="width:${finished ? '100%' : status === 'Queued' ? '10%' : '62%'}"></span></div>${table(
            ['Table', 'Progress'],
            [
              ['Customers', 'Complete'],
              ['Orders', finished ? 'Complete' : '62%'],
              ['Items', finished ? 'Complete' : 'Waiting'],
            ],
          )}<div class="notice">${status === 'Clarification required' ? 'Resolve the ambiguous discount condition, then approve a revised request.' : status === 'Status unknown' ? 'Check current run status before starting another request.' : status === 'Check-All failed' ? 'Validation failed. No package is available. Repair and recheck.' : status === 'Packaging failed' ? 'Accepted rows are retained locally. Retry package verification.' : status === 'Cancelled' ? 'Cancellation confirmed. No partial delivery.' : finished ? 'All rows passed Check-All. ZIP verification is required before delivery.' : 'The run remains in this Site. Stay here, finish, or explicitly cancel before switching.'}</div><div class="actions">${action('wb-next', status === 'Clarification required' ? 'Review revised request' : status === 'Status unknown' ? 'Check status' : status === 'Cancelled' ? 'Return to run settings' : status === 'Check-All failed' ? 'Repair and recheck' : status === 'Packaging failed' ? 'Retry packaging' : status === 'Packaging' ? 'Accept verified ZIP' : status === 'Check-All passed' ? 'Verify packaging' : 'Complete Check-All', 'primary', canEdit())}${action('wb-cancel', 'Cancel run', 'danger', active && canEdit())}</div>`,
        ),
        `<details class="panel review-controls"><summary>Prototype-only simulation</summary><p class="muted">Not part of the customer workflow. Simulate a service outcome for this run.</p><div class="wb-actions">${['Clarification required', 'Status unknown', 'Check-All failed', 'Packaging failed'].map((phase, i) => action(`wb-phase-${i}`, phase, '', canEdit())).join('')}</div></details>`,
      ),
    );
    const phasesList = ['Clarification required', 'Status unknown', 'Check-All failed', 'Packaging failed'];
    phasesList.forEach((phase, i) =>
      on(
        `wb-phase-${i}`,
        guard(() => {
          s.phase = phase;
          progress();
        }),
      ),
    );
    on(
      'wb-cancel',
      guard(() => {
        modal(
          'Cancel generation?',
          `<p>Cancel GEN-${s.runNumber} for ${esc(siteName())}. Saved configuration stays available. Wait for confirmed cancellation before switching.</p><div class="actions">${action('wb-keep', 'Return to run')}${action('wb-stop', 'Confirm cancellation', 'danger')}</div>`,
        );
        on('wb-keep', closeModal);
        on(
          'wb-stop',
          guard(() => {
            closeModal();
            s.phase = 'Cancelled';
            state.runActive = false;
            state.runStatus = 'Cancelled';
            progress();
          }),
        );
        $('wb-keep').focus();
      }),
    );
    on(
      'wb-next',
      guard(() => {
        switch (status) {
          case 'Clarification required':
          case 'Cancelled':
            state.runActive = false;
            go('run-review');
            return;
          case 'Status unknown':
            s.phase = 'Generating';
            break;
          case 'Check-All failed':
            s.phase = 'Repairing';
            break;
          case 'Packaging failed':
            s.phase = 'Packaging';
            break;
          case 'Check-All passed':
            s.phase = 'Packaging';
            break;
          case 'Packaging':
            s.checked = true;
            state.runActive = false;
            state.runStatus = 'Complete';
            retainResult(s);
            s.completedRun = s.runNumber;
            s.completedStatus = 'Completed';
            s.terminatedRun = s.runNumber;
            s.terminatedStatus = 'Completed';
            go('results');
            return;
          default:
            s.phase = 'Check-All passed';
        }
        progress();
      }),
    );
  }
  function deletion(kind, identity, description, commit) {
    if (state.runActive) {
      const active = modal(
        'Generation in progress',
        '<p>An active generation run blocks deletion. Finish the run or confirm cancellation before deleting. Your saved configuration and data remain available.</p><div class="actions"><button id="wb-del-keep">Keep working</button><button class="primary" id="wb-del-run">Return to run</button></div>',
      );
      active.querySelector('#wb-del-keep').onclick = closeModal;
      active.querySelector('#wb-del-keep').focus();
      active.querySelector('#wb-del-run').onclick = () => {
        closeModal();
        go('run-progress');
      };
      return;
    }
    modal(
      `Delete ${kind}?`,
      `<p><strong>${esc(identity)}</strong></p><p>${esc(scope())}</p><p>${esc(description)}</p><p>Previous links will lose access. Applicable retained content is purged within 30 days.</p>${kind === 'configuration' ? '<label>Type DELETE to confirm<input id="wb-delete-word" autocomplete="off"></label>' : ''}<p id="wb-delete-status" role="status"></p><div class="actions">${action('wb-delete-cancel', 'Cancel')}${action('wb-delete-confirm', 'Delete', 'danger', kind !== 'configuration')}</div>${scenario === 'delete-unknown' ? '<p class="small muted">Prototype behavior: this prototype has no deletion backend. The uncertain outcome is simulated; production requires server-side verification before any retry.</p>' : ''}`,
    );
    $('wb-delete-cancel').focus();
    on('wb-delete-cancel', closeModal);
    if ($('wb-delete-word'))
      $('wb-delete-word').oninput = (e) => ($('wb-delete-confirm').disabled = e.target.value !== 'DELETE');
    on(
      'wb-delete-confirm',
      guard(() => {
        if (state.runActive) {
          const active = modal(
            'Generation in progress',
            '<p>An active generation run blocks deletion. Finish the run or confirm cancellation before deleting.</p><div class="actions"><button id="wb-del-keep">Keep working</button><button class="primary" id="wb-del-run">Return to run</button></div>',
          );
          active.querySelector('#wb-del-keep').onclick = closeModal;
          active.querySelector('#wb-del-keep').focus();
          active.querySelector('#wb-del-run').onclick = () => {
            closeModal();
            go('run-progress');
          };
          return;
        }
        if (scenario === 'delete-unknown') {
          const status = $('wb-delete-status');
          status.textContent = 'Outcome unknown. Check original request before a retry.';
          $('wb-delete-confirm').disabled = true;
          const check = document.createElement('button');
          check.type = 'button';
          check.id = 'wb-delete-check';
          check.className = 'primary';
          check.textContent = 'Check status';
          check.setAttribute('aria-describedby', 'wb-delete-status');
          $('wb-delete-confirm').after(check);
          const retry = document.createElement('button');
          retry.type = 'button';
          retry.id = 'wb-delete-retry';
          retry.className = 'outline';
          retry.disabled = true;
          retry.textContent = 'Retry deletion (unavailable)';
          retry.setAttribute('aria-describedby', 'wb-delete-status');
          check.after(retry);
          check.focus();
          check.onclick = () => {
            check.disabled = true;
            status.textContent =
              'Prototype verification in progress… This prototype has no deletion backend; verification is simulated.';
            setTimeout(() => {
              status.textContent =
                'Prototype verification: outcome remains unknown. No backend is available to confirm whether deletion occurred. Keep Delete disabled until production verifies the outcome.';
              check.textContent = 'Re-check status';
              check.disabled = false;
              retry.disabled = true;
            }, 900);
          };
          return;
        }
        closeModal();
        commit();
        toast(`${kind} deleted`);
      }),
    );
  }
  function details(page) {
    const s = store();
    const record = s.rows.find((r) => r.id === s.selectedDataset);
    if (!record) {
      render(
        'Dataset unavailable',
        panel(
          'Dataset unavailable',
          `<p>This retained dataset does not exist in the current inventory.</p>${btn('Return to datasets', 'datasets')}`,
        ),
      );
      return;
    }
    const integrity = scenario === 'integrity-failed';
    const entitlement = canDownload() && !integrity;
    render(
      page === 'results' ? 'Generation results' : 'Dataset details',
      grid(
        panel(
          `${esc(record.id)} · ${esc(record.name || s.versions[record.version]?.name || s.name)} v${record.version}`,
          `<div class="row">${tag(integrity ? 'Integrity check failed' : 'Accepted complete ZIP')}${tag('Organization owned')}</div>${table(
            ['Property', 'Value'],
            [
              ['Generation', esc(record.event)],
              ['Version', `v${record.version}`],
              ['Contributor', esc(record.author)],
              [
                'Rule',
                esc(
                  ruleText(
                    Object.hasOwn(record, 'threshold') ? record.threshold : s.versions[record.version]?.threshold,
                  ),
                ),
              ],
              ['Rows', (record.rows ?? 100000).toLocaleString()],
              ['Formats', esc(record.formats)],
              ['Seed', String(record.seed ?? s.versions[record.version]?.seed ?? 42)],
              ['Manifest', 'Customers · Orders · Items'],
            ],
          )}<div class="notice">${integrity ? 'Integrity failed. Download and preview unavailable. Review the source configuration or remove this dataset.' : !canDownload() ? 'Current download entitlement unavailable.' : 'Check-All passed · Package verified · All requested formats contain the same rows.'}</div><div class="actions">${action('wb-download', 'Download ZIP', entitlement ? 'primary' : '', entitlement)}${action('wb-preview-rows', 'Preview rows', '', entitlement)}${action('wb-delete-dataset', 'Delete dataset', 'danger', canEdit())}</div><div id="wb-preview-result"></div>`,
        ),
        panel(
          'Lineage',
          `<p>${esc(siteName())} · ${esc(org)}</p><p>Created by ${esc(record.author)}</p><div class="actions">${btn('View configuration', 'versions', integrity ? 'primary' : '')}${btn('Generation history', 'history')}${btn('All datasets', 'datasets')}</div><p class="muted">Retrieval does not create a generation or credit event.</p>`,
        ),
      ) +
        `<details class="panel review-controls"><summary>Prototype-only simulation</summary><p class="muted">Not part of the customer workflow. Preview access loss for this dataset.</p><div class="actions">${action('wb-revoke', 'Simulate access loss')}</div></details>`,
    );
    on('wb-revoke', () => lost());
    on(
      'wb-download',
      guard(() => {
        if (integrity) return;
        toast(`Retrieved ${record.id} ZIP · illustrative handoff`);
      }, true),
    );
    on(
      'wb-preview-rows',
      guard(() => {
        if (integrity) return;
        const values =
          scenario === 'preview-empty'
            ? []
            : Array.from({ length: Math.min(25, scenario === 'preview-eight' ? 8 : 25) }, (_, i) =>
                (() => {
                  const threshold = Object.hasOwn(record, 'threshold')
                    ? record.threshold
                    : s.versions[record.version]?.threshold;
                  const base = threshold ?? 100;
                  const subtotal = i === 0 ? base - 0.01 : i === 1 ? base : i === 2 ? base + 0.01 : 120 + i;
                  return [
                    String(10001 + i),
                    String(1001 + i),
                    subtotal.toFixed(2),
                    (threshold == null || subtotal >= threshold ? subtotal * 0.1 : 0).toFixed(2),
                  ];
                })(),
              );
        $('wb-preview-result').innerHTML =
          `<div class="panel stack"><div class="between"><h3>Orders · Preview</h3>${action('wb-close-preview', 'Close preview')}</div><p>${scenario === 'preview-unsupported' ? 'Preview unavailable for this retained format.' : values.length ? `Showing ${values.length} rows (maximum 25).` : 'No rows in this table.'}</p>${scenario === 'preview-unsupported' ? '' : table(['order_id', 'customer_id', 'subtotal', 'discount'], values)}</div>`;
        on('wb-close-preview', () => $('wb-preview-result').replaceChildren());
      }, true),
    );
    on(
      'wb-delete-dataset',
      guard(() =>
        deletion(
          'dataset',
          record.id,
          'Remove its ZIP only. Configuration and other results remain; retained generation history marks Dataset Deleted.',
          () => {
            s.deleted.push(record);
            s.rows = s.rows.filter((r) => r !== record);
            go('datasets');
          },
        ),
      ),
    );
  }
  function inventory(page) {
    const s = store();
    const isHistory = page === 'history';
    const items = isHistory
      ? [...s.rows, ...s.deleted].filter((r) => !s.removedEvents.includes(r.event))
      : [...s.rows];
    items.sort((a, b) => b.event.localeCompare(a.event, 'en', { numeric: true }));
    const rows = items.map((r, i) => [
      action(`wb-row-${i}`, isHistory ? r.event : r.id),
      `${esc(r.name || s.versions[r.version]?.name || s.name)} · v${r.version}`,
      esc(r.author),
      isHistory ? tag(s.deleted.includes(r) ? 'Dataset Deleted' : 'Complete') : esc(r.formats),
      isHistory ? action(`wb-del-${i}`, 'Delete history', 'danger', canEdit()) : tag('Available'),
    ]);
    render(
      isHistory ? 'Generation history' : 'Datasets',
      panel(
        isHistory ? 'Generation events' : 'Retained datasets',
        `<div class="wb-filter"><label>Search<input id="wb-inventory-search" placeholder="Name or ID"></label><label>Sort<select id="wb-sort"><option>Newest first</option><option>Oldest first</option></select></label></div>${items.length ? table([isHistory ? 'Generation' : 'Dataset', 'Configuration version', 'Contributor', isHistory ? 'Status' : 'Formats', 'Actions'], rows) : '<p>No retained ' + (isHistory ? 'generation events' : 'datasets') + ' in this Site.</p>'}<p class="muted">Repeat download does not create a new generation event.</p>`,
      ),
    );
    $('wb-sort').onchange = () => {
      const body = app.querySelector('tbody');
      if (body) body.append(...Array.from(body.rows).reverse());
    };
    if ($('wb-inventory-search'))
      $('wb-inventory-search').oninput = (e) =>
        [...document.querySelectorAll('.wb040 tbody tr')].forEach(
          (r) => (r.hidden = !r.textContent.toLowerCase().includes(e.target.value.toLowerCase())),
        );
    items.forEach((r, i) => {
      on(`wb-row-${i}`, () => {
        if (!currentSite()) {
          go('access-lost');
          return;
        }
        if (s.deleted.includes(r)) {
          toast('Dataset was deleted. Event remains in history.');
          return;
        }
        s.selectedDataset = r.id;
        go('dataset-details');
      });
      on(
        `wb-del-${i}`,
        guard(() =>
          deletion(
            'history event',
            r.event,
            'Remove this event only. Its independently retained dataset and exact configuration remain. History will not be reconstructed.',
            () => {
              s.removedEvents.push(r.event);
              inventory(page);
            },
          ),
        ),
      );
    });
  }
  function replicaDraft() {
    const s = store(),
      rep = s.replicas[s.activeReplica ?? 0];
    if (!rep) {
      render('Draft unavailable', panel('No replicated draft', btn('Configurations', 'configs')));
      return;
    }
    render(
      `${rep.name} · v1 Draft`,
      grid(
        panel(
          'Edit replicated configuration',
          `<label>Configuration name<input id="wb-replica-name" value="${esc(rep.name)}" ${canEdit() ? '' : 'disabled'}></label><label>Minimum subtotal (USD)<input id="wb-replica-threshold" type="number" min="0" value="${rep.threshold ?? 100}" ${canEdit() ? '' : 'disabled'}></label><p>Fields copied from exact snapshot: ${esc(rep.fields.join(', '))}</p><div class="actions">${btn('Back to configurations', 'configs')}${action('wb-replica-save', 'Save Draft', 'primary', canEdit())}</div>`,
        ),
        panel(
          'Independent Draft',
          `<p>Source v${rep.sourceVersion} · Created by ${esc(rep.author)}</p><p>No inherited approvals, datasets or generation history.</p>`,
        ),
      ),
    );
    on(
      'wb-replica-save',
      guard(() => {
        const field = $('wb-replica-name');
        const name = field.value.trim();
        if (!name) {
          showWbFieldError(field, 'Enter a configuration name.', 'wb-replica-name-error');
          field.focus({ preventScroll: true });
          return;
        }
        clearWbFieldError(field);
        rep.name = name;
        rep.threshold = Number($('wb-replica-threshold').value);
        toast('Draft saved');
      }),
    );
  }
  const dispatcher = (page) => {
    if (!currentSite()) {
      go('access-lost');
      return;
    }
    if (['configs', 'configuration', 'versions'].includes(page)) config(page);
    else if (
      [
        'create-config',
        'template',
        'schema-import',
        'scratch',
        'calibration',
        'sample-review',
        'profile',
      ].includes(page)
    )
      creation(page);
    else if (page === 'replica-draft') replicaDraft();
    else if (page.startsWith('editor-')) editor(page);
    else if (page === 'review') review();
    else if (page === 'run-review') runReview();
    else if (page === 'run-progress') progress();
    else if (['results', 'dataset-details'].includes(page)) details(page);
    else inventory(page);
  };
  window.wb040Store = store;
  window.wb040Copy = (sourceId, destinationId, version) => {
    const source = store(sourceId),
      destination = store(destinationId),
      v = Number(version);
    if (source.deletedConfig || v > source.ready || v < 1) return false;
    const serial = destination.snapshots.length + 1;
    const originals = source.rows.filter((row) => row.version === v);
    const copied = originals.map((row, index) => ({
      ...row,
      id: `DS-C${destinationId.slice(-3)}-${serial}-${index + 1}`,
      event: `GEN-C${destinationId.slice(-3)}-${serial}-${index + 1}`,
      sourceDataset: row.id,
      sourceEvent: row.event,
      threshold: source.versions[v].threshold,
    }));
    destination.rows.push(...copied);
    copied.forEach((row, index) => {
      if (source.removedEvents.includes(originals[index].event)) destination.removedEvents.push(row.event);
    });
    destination.snapshots.push({
      name: source.versions[v].name,
      version: v,
      author: source.author,
      threshold: source.versions[v].threshold,
      fields: [...source.versions[v].fields],
      datasets: copied.map((row) => row.id),
    });
    if (copied.length) destination.selectedDataset = copied[0].id;
    return true;
  };
  window.wb040Replicate = (siteId, name, version) => {
    const destination = store(siteId),
      snapshot = destination.snapshots.at(-1);
    destination.replicas.push({
      name,
      sourceVersion: Number(version),
      author: 'Alex Morgan',
      threshold: snapshot ? snapshot.threshold : 100,
      fields: [...(snapshot?.fields ?? destination.fields)],
      datasets: [],
      history: [],
      approval: null,
    });
  };
  /* V6 Workbench interaction layer: validation, save/start blocking, decoration and focus.
     Moved here from the earlier inline A.3 layer to keep Workbench behavior in the
     P-O.7 module and avoid duplicate listeners against the shared module. */
  const showWbFieldError = (field, message, id) => {
    if (!field) return;
    let error = document.getElementById(id);
    if (!error) {
      error = document.createElement('p');
      error.id = id;
      error.className = 'inline-error';
      error.setAttribute('role', 'alert');
      const label = field.closest('label');
      if (label) label.insertAdjacentElement('afterend', error);
      else field.insertAdjacentElement('afterend', error);
    }
    error.hidden = false;
    error.textContent = message;
    error.tabIndex = -1;
    field.setAttribute('aria-invalid', 'true');
    const ids = new Set((field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
    ids.add(id);
    field.setAttribute('aria-describedby', Array.from(ids).join(' '));
    if (document.activeElement !== field) field.focus();
  };
  const clearWbFieldError = (field) => {
    if (!field) return;
    const ids = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    const active = ids
      .map((id) => document.getElementById(id))
      .filter(
        (el) =>
          el &&
          (el.classList.contains('inline-error') || el.id === 'wb-error') &&
          (el.textContent.trim() || !el.hidden),
      );
    if (!active.length && field.getAttribute('aria-invalid') !== 'true') return;
    active.forEach((el) => {
      el.textContent = '';
      if (el.classList.contains('inline-error')) el.hidden = true;
    });
    field.removeAttribute('aria-invalid');
    const rest = ids.filter((id) => !active.some((el) => el.id === id));
    if (rest.length) field.setAttribute('aria-describedby', rest.join(' '));
    else field.removeAttribute('aria-describedby');
  };
  const wbFieldRules = {
    'wb-threshold': (value) => (value !== '' && Number(value) >= 0 ? '' : 'Enter a subtotal of 0 or more.'),
    'wb-replica-threshold': (value) =>
      value !== '' && Number(value) >= 0 ? '' : 'Enter a subtotal of 0 or more.',
    'wb-count': (value) =>
      value !== '' && Number.isInteger(Number(value)) && Number(value) >= 1
        ? ''
        : 'Enter a whole row count of 1 or more.',
    'wb-seed': (value) => (value !== '' && Number.isFinite(Number(value)) ? '' : 'Enter a numeric seed.'),
    'wb-run-seed': (value) =>
      value !== '' && Number.isFinite(Number(value)) ? '' : 'Enter a numeric seed.',
  };
  const validateWbField = (event) => {
    const field = event.target;
    if (!field || !field.id || !wbFieldRules[field.id]) return;
    const message = wbFieldRules[field.id](field.value.trim());
    if (message) showWbFieldError(field, message, field.id + '-error');
    else clearWbFieldError(field);
  };
  const bindWbEnter = (inputId, targetId) => {
    const input = document.getElementById(inputId);
    if (!input || input.dataset.a3Enter) return;
    input.dataset.a3Enter = '1';
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const target = document.getElementById(targetId);
      if (target && !target.disabled) {
        e.preventDefault();
        target.click();
      }
    });
  };
  const decorateWb = () => {
    const wbError = document.getElementById('wb-error');
    const wbName = document.getElementById('wb-name');
    if (wbError && wbName && wbError.textContent.trim() && !wbError.dataset.a3Linked) {
      wbError.dataset.a3Linked = '1';
      wbError.hidden = false;
      wbError.tabIndex = -1;
      wbName.setAttribute('aria-invalid', 'true');
      wbName.setAttribute(
        'aria-describedby',
        [...new Set((wbName.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean).concat('wb-error'))].join(' '),
      );
      wbName.focus({ preventScroll: true });
    }
    const search = document.getElementById('wb-inventory-search');
    if (search && !search.dataset.a3Bound) {
      search.dataset.a3Bound = '1';
      let message = document.getElementById('wb-inventory-no-results');
      if (!message) {
        message = document.createElement('p');
        message.id = 'wb-inventory-no-results';
        message.setAttribute('role', 'status');
        message.hidden = true;
        message.textContent = 'No matching items. Clear or change your search.';
        const host = search.closest('.wb-filter') || search;
        host.insertAdjacentElement('afterend', message);
      }
      search.addEventListener('input', () => {
        const visible = [...document.querySelectorAll('.wb040 tbody tr')].some((row) => !row.hidden);
        message.hidden = visible;
      });
    }
    bindWbEnter('wb-name', 'wb-create');
    bindWbEnter('wb-replica-name', 'wb-replica-save');
    bindWbEnter('wb-field', 'wb-add');
    bindWbEnter('wb-delete-word', 'wb-delete-confirm');
  };
  document.addEventListener(
    'input',
    (event) => {
      const field = event.target;
      if (field && field.id && wbFieldRules[field.id]) validateWbField(event);
      else if (field && field.id && field.id.startsWith('wb-')) clearWbFieldError(field);
    },
    true,
  );
  document.addEventListener('change', (event) => {
    const field = event.target;
    if (field && field.id && wbFieldRules[field.id]) validateWbField(event);
    else if (field && field.id && field.id.startsWith('wb-')) clearWbFieldError(field);
  }, true);
  document.addEventListener(
    'click',
    (event) => {
      const trigger = event.target.closest('#wb-save, #wb-replica-save, #wb-start-run');
      if (!trigger) return;
      const ids =
        trigger.id === 'wb-save'
          ? ['wb-threshold', 'wb-count', 'wb-seed']
          : trigger.id === 'wb-replica-save'
            ? ['wb-replica-threshold']
            : ['wb-run-seed'];
      for (const id of ids) {
        const field = document.getElementById(id);
        if (!field || field.disabled || !wbFieldRules[id]) continue;
        const message = wbFieldRules[id](field.value.trim());
        if (message) {
          event.preventDefault();
          event.stopImmediatePropagation();
          showWbFieldError(field, message, id + '-error');
          return;
        }
      }
    },
    true,
  );
  document.addEventListener(
    'click',
    (event) => {
      const tableTab = event.target.closest('[id^="wb-table-"]');
      if (tableTab) {
        setTimeout(() => document.getElementById(tableTab.id)?.focus({ preventScroll: true }), 0);
        return;
      }
      if (event.target.closest('#wb-preview-rows')) {
        setTimeout(() => {
          const previewHeading = document.querySelector('#wb-preview-result h3');
          if (previewHeading) {
            previewHeading.tabIndex = -1;
            previewHeading.focus({ preventScroll: true });
          }
        }, 0);
        return;
      }
      if (event.target.closest('#wb-close-preview')) {
        setTimeout(() => document.getElementById('wb-preview-rows')?.focus({ preventScroll: true }), 0);
        return;
      }
      if (event.target.closest('#wb-add')) {
        setTimeout(() => document.getElementById('wb-field')?.focus({ preventScroll: true }), 0);
        return;
      }
      if (event.target.closest('#wb-archive, #wb-delete-confirm, #wb-next, [id^="wb-phase-"], #wb-stop')) {
        setTimeout(() => {
          const heading = document.querySelector('h1');
          if (!heading) return;
          if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }, 0);
      }
    },
    false,
  );
  new MutationObserver(decorateWb).observe(document.body, { childList: true, subtree: true });
  decorateWb();

  window.wb040Terminate = (status) => {
    const allowed = ['Completed', 'Cancelled'];
    if (!allowed.includes(status)) return null;
    const siteId = state.runSite || state.activeSite;
    const s = store(siteId);
    const run = s.runNumber;
    // Idempotent for the current run; repeated calls never duplicate a dataset.
    if (s.terminatedRun === run && s.terminatedStatus) return s.terminatedStatus;
    // Reconcile normal completion (Packaging) with a termination call. A normal
    // completion is terminal for this run and cannot be cancelled afterwards.
    if (s.completedRun === run && s.completedStatus === 'Completed') {
      // A normal completion is terminal for this run and cannot be cancelled.
      return 'Completed';
    }
    if (status === 'Completed') {
      s.phase = 'Check-All passed';
      s.checked = false;
      if (s.request) retainResult(s);
      s.completedRun = run;
      s.completedStatus = 'Completed';
    } else {
      // Cancellation must not leave a partial dataset or partial delivery.
      const datasetId = 'DS-' + run;
      if (s.completedRun !== run) {
        s.rows = s.rows.filter((r) => r.id !== datasetId && r.event !== 'GEN-' + run);
        if (s.selectedDataset === datasetId) s.selectedDataset = null;
      }
      s.phase = 'Cancelled';
      s.checked = false;
      s.completedRun = null;
      s.completedStatus = null;
    }
    s.terminatedRun = run;
    s.terminatedStatus = status;
    state.runActive = false;
    state.runStatus = status;
    state.runSite = siteId;
    return status;
  };
  // Recompute from current draft values only. No request, history or dataset.
  function draftPreview(s) {
    const settings = [s.distribution || 'Right skewed', s.behavior || 'Baseline',
      s.count.toLocaleString() + ' orders', s.format, 'Seed ' + s.seed];
    return `<section aria-label="Illustrative preview"><h3>Illustrative discount examples</h3>
      <p>${esc(settings.join(' · '))}</p>
      <p>These examples test the discount rule only. No data is generated.</p>
      ${boundary(s.threshold)}</section>`;
  }

  register(
    'Configurations and authoring',
    [
      ['Configurations', 'configs'],
      ['Versions and lineage', 'versions'],
      ['Configuration details', 'configuration'],
      ['Read-only configuration', 'configuration', 'automatic-read'],
      ['Choose configuration start', 'create-config'],
      ['Start from template', 'template'],
      ['Import schema', 'schema-import'],
      ['Start from scratch', 'scratch'],
      ['Synthetic Replacement', 'calibration'],
      ['Transformed sample approval', 'sample-review'],
      ['Privacy gate failed', 'sample-review', 'gate-fail'],
      ['Flagged privacy pass', 'sample-review', 'gate-flag'],
      ['Calibration profile', 'profile'],
      ...steps.map((step, i) => [step, `editor-${i + 1}`, 'draft-editor']),
      ['Stale save', 'editor-3', 'stale-save'],
      ['Review configuration', 'review', 'draft-review'],
      ['Stale approval', 'review', 'stale-approval'],
      ['Independent replica Draft', 'replica-draft'],
    ],
    dispatcher,
  );
  register(
    'Generation and retained data',
    [
      ['Resolved run preflight', 'run-review'],
      ['Preflight blocked', 'run-review', 'preflight-blocked'],
      ['Generation entitlement blocked', 'run-review', 'no-entitlement'],
      ['Storage blocked', 'run-review', 'storage-blocked'],
      ['Credits blocked', 'run-review', 'credits-blocked'],
      ['Progress', 'run-progress'],
      ['Clarification', 'run-progress', 'run-clarify'],
      ['Unknown status', 'run-progress', 'run-unknown'],
      ['Check-All failed', 'run-progress', 'run-check-failed'],
      ['Package failure', 'run-progress', 'run-packaging-failed'],
      ['Cancelled run', 'run-progress', 'run-cancelled'],
      ['Accepted results', 'results', 'accepted-result'],
      ['Datasets', 'datasets'],
      ['Dataset details', 'dataset-details'],
      ['Preview empty', 'dataset-details', 'preview-empty'],
      ['Preview eight rows', 'dataset-details', 'preview-eight'],
      ['Unsupported preview', 'dataset-details', 'preview-unsupported'],
      ['Integrity failure', 'dataset-details', 'integrity-failed'],
      ['History', 'history'],
    ],
    dispatcher,
  );
})();
