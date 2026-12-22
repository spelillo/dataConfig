(() => {
  const names = [
    'Structure',
    'Relationships',
    'Data Rules',
    'Distributions & Behavior',
    'Generation Preferences',
  ];
  const types = ['Integer', 'Text', 'Decimal', 'Date', 'Boolean', 'Timestamp'];
  const field = (name, type = 'Text', key = false, required = false) => ({
    name,
    type,
    key,
    required: key || required,
    unique: key,
  });
  const fixture = {
    Customers: [
      field('customer_id', 'Integer', true),
      field('first_name', 'Text', false, true),
      field('last_name', 'Text', false, true),
      { ...field('email', 'Text', false, true), unique: true },
      field('phone'),
      field('created_at', 'Timestamp', false, true),
    ],
    Orders: [
      field('order_id', 'Integer', true),
      field('customer_id', 'Integer', false, true),
      field('order_date', 'Date'),
      field('subtotal', 'Decimal'),
      field('discount', 'Decimal'),
    ],
    Items: [
      field('item_id', 'Integer', true),
      field('order_id', 'Integer', false, true),
      field('product_name'),
      field('quantity', 'Integer'),
      field('unit_price', 'Decimal'),
    ],
    Accounts: [
      field('account_id', 'Integer', true),
      field('account_name', 'Text', false, true),
      field('balance', 'Decimal'),
    ],
    Transactions: [
      field('transaction_id', 'Integer', true),
      field('account_id', 'Integer', false, true),
      field('category_id', 'Integer'),
      field('amount', 'Decimal'),
      field('transaction_date', 'Date'),
    ],
    Categories: [field('category_id', 'Integer', true), field('name', 'Text', false, true)],
    Products: [
      field('product_id', 'Integer', true),
      field('sku', 'Text', false, true),
      field('unit_price', 'Decimal'),
    ],
    Warehouses: [field('warehouse_id', 'Integer', true), field('location', 'Text', false, true)],
    StockMovements: [
      field('movement_id', 'Integer', true),
      field('product_id', 'Integer', false, true),
      field('warehouse_id', 'Integer', false, true),
      field('quantity', 'Integer'),
      field('movement_date', 'Date'),
    ],
  };
  const copy = (x) => JSON.parse(JSON.stringify(x)),
    safe = esc;
  const options = (list, value) =>
    list.map((x) => '<option' + (x === value ? ' selected' : '') + '>' + safe(x) + '</option>').join('');
  const inp = (id, label, value, type = 'text') =>
    '<label>' +
    label +
    '<input id="' +
    id +
    '" type="' +
    type +
    '" step="any" value="' +
    safe(value) +
    '"></label>';
  const select = (id, label, list, value) =>
    '<label>' + label + '<select id="' + id + '">' + options(list, value) + '</select></label>';
  const check = (id, label, value) =>
    '<label class="ed-check"><input id="' +
    id +
    '" type="checkbox"' +
    (value ? ' checked' : '') +
    '>' +
    label +
    '</label>';
  const btn = (id, label, cls = '') => '<button id="' + id + '" class="' + cls + '">' + label + '</button>';
  const css = `<style>
 .ed{display:grid;gap:20px}.ed .ed-title p{margin-top:6px}.ed-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px}.ed-steps button{display:grid;text-align:left;justify-content:stretch;gap:4px;padding:12px;min-height:86px;align-content:start}.ed-steps button[aria-current]{border:2px solid var(--navy);background:#f4f6fc}.ed-steps .ed-step-name{font-weight:600;line-height:1.4}.ed-layout{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:18px;align-items:start}.ed .panel{padding:20px}.ed .ed-tabs{display:flex;align-items:center;flex-wrap:wrap;gap:7px;border-bottom:1px solid var(--line);padding-bottom:11px}.ed-tabs [aria-pressed=true]{background:#eaf0f9;border-color:#9eabc6;color:var(--navy)}.ed-table{border:1px solid var(--line);border-radius:9px;overflow:auto}.ed-table th,.ed-table td{padding:9px 10px}.ed-compact{padding:6px 8px;min-height:32px}.ed-check{display:flex;align-items:center;gap:8px}.ed-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.ed-item{border:1px solid var(--line);border-radius:9px;padding:14px;display:grid;gap:12px}.ed-aside textarea{min-height:78px}.ed-aside .ed-dialog{background:#f3f5f9;border-radius:8px;padding:12px}.ed-footer{border-top:1px solid var(--line);padding-top:16px}.ed .ed-cap{font-size:12px;color:#555b65}.ed .ed-key{font-size:12px;color:var(--navy)}.ed .ed-dave{color:var(--navy);display:flex;gap:8px;align-items:center}.ed-questions{display:grid;gap:10px}.ed-questions select{font-size:13px}.ed .ed-line{border-top:1px solid var(--line);padding-top:12px}.ed .ed-icon{display:flex;align-items:center;gap:7px}.ed .ed-muted{color:#555b65}.ed .ed-bottom{align-items:flex-start}.ed .ed-issue{display:block;text-align:left;white-space:normal}.ed .ed-status{min-width:105px;text-align:right}.ed .ed-wrap{flex-wrap:wrap}
 </style>`;
  let n = 1,
    active = 0,
    saveTimer,
    previewTimer,
    revision = 0,
    assistantOpen = true,
    proposal = null,
    reply = '',
    prompt = '',
    questions = false;
  let status = 'Saved',
    readonlyModel = null,
    workspaceKey = '';
  function initialize() {
    if (state.editor) return;
    const list =
      state.initialTables ?? (state.startMode === 'manual' ? [] : ['Customers', 'Orders', 'Items']);
    const tables = list.map((name) => ({ name, fields: copy(fixture[name] || []) }));
    if (state.mappedType && tables[0]?.name === 'Customers') tables[0].fields[2].type = state.mappedType;
    const exists = (name) => list.includes(name);
    const model = {
      tables,
      relationships: [
        ...(exists('Customers') && exists('Orders')
          ? [
              {
                from: 'Customers.customer_id',
                to: 'Orders.customer_id',
                cardinality: 'One to many',
                optional: false,
              },
            ]
          : []),
        ...(exists('Orders') && exists('Items')
          ? [
              {
                from: 'Orders.order_id',
                to: 'Items.order_id',
                cardinality: state.singleItem ? 'One to one' : 'One to many',
                optional: false,
              },
            ]
          : []),
        ...[
          ['Accounts', 'Transactions', 'account_id'],
          ['Categories', 'Transactions', 'category_id'],
          ['Products', 'StockMovements', 'product_id'],
          ['Warehouses', 'StockMovements', 'warehouse_id'],
        ]
          .filter(([a, b]) => exists(a) && exists(b))
          .map(([a, b, k]) => ({
            from: a + '.' + k,
            to: b + '.' + k,
            cardinality: 'One to many',
            optional: false,
          })),
      ],
      rules: exists('Orders')
        ? [
            {
              scope: 'Row',
              target: 'Orders.discount',
              kind: state.threshold ? 'Minimum subtotal' : 'Flat discount',
              value: 10,
              minimum: 100,
            },
          ]
        : [],
      behavior: {
        repeat: '30',
        limit: 'Unlimited',
        correlation: 'Higher subtotals for repeat customers',
        pattern: 'Even throughout year',
        scenario: 'Baseline',
        frequency: '100',
        combination: 'Separate',
      },
      preferences: { language: 'en-US' },
      visited: [],
    };
    if (state.id === 'CFG-1048' && state.version === 2) {
      if (example === 'unsupported') model.tables[0].fields[2].type = 'Unrecognized';
      if (example === 'mismatch') model.tables[1].fields[1].type = 'Text';
      if (example === 'cycle')
        model.relationships.push({
          from: 'Items.item_id',
          to: 'Customers.customer_id',
          cardinality: 'One to one',
          optional: false,
        });
      if (example === 'contradiction')
        model.rules.push({ scope: 'Table', target: 'Orders.discount', kind: 'No discounts', value: 0 });
      if (example === 'behavior-conflict') model.behavior.limit = 'One order per customer';
    }
    if (state.ready || state.archived) readonlyModel = model;
    else state.editor = model;
  }
  const data = () => state.editor || readonlyModel;
  const fieldRefs = () => data().tables.flatMap((t) => t.fields.map((f) => t.name + '.' + f.name));
  const getField = (ref) =>
    data()
      .tables.flatMap((t) => t.fields.map((f) => ({ ref: t.name + '.' + f.name, ...f })))
      .find((f) => f.ref === ref);
  const issues = () => {
    const d = data(),
      out = [];
    const add = (step, message) => out.push({ step, message });
    if (!d.tables.length) add(1, 'Add at least one table.');
    const tableNames = new Set();
    for (const t of d.tables) {
      if (!t.name.trim() || tableNames.has(t.name.toLowerCase()))
        add(1, 'Missing or duplicate table name: ' + t.name);
      tableNames.add(t.name.toLowerCase());
      if (!t.fields.length) add(1, t.name + ' needs at least one field.');
      const seen = new Set();
      for (const f of t.fields) {
        if (!f.name.trim() || seen.has(f.name.toLowerCase()))
          add(1, t.name + ' has a missing or duplicate field: ' + f.name);
        seen.add(f.name.toLowerCase());
        if (!types.includes(f.type)) add(1, 'Unsupported type: ' + f.name);
        if (f.key && (!f.unique || !f.required)) add(1, f.name + ' key must be unique and required.');
      }
    }
    const graph = new Map();
    for (const r of d.relationships) {
      const a = getField(r.from),
        b = getField(r.to);
      if (!a || !b) add(2, 'Missing relationship endpoint: ' + r.from + ' → ' + r.to);
      else {
        if (a.type !== b.type) add(2, 'Field types differ: ' + r.from + ' → ' + r.to);
        if (!a.key && !a.unique) add(2, r.from + ' must be a unique parent key.');
      }
      const x = r.from.split('.')[0],
        y = r.to.split('.')[0];
      graph.set(x, [...(graph.get(x) || []), y]);
    }
    const cycle = (x, path) => path.includes(x) || (graph.get(x) || []).some((y) => cycle(y, [...path, x]));
    if ([...graph.keys()].some((x) => cycle(x, [])))
      add(2, 'Unresolved circular relationship. Review dependency direction.');
    for (const r of d.rules) {
      if (!getField(r.target)) add(3, 'Rule target is missing: ' + r.target);
      if (r.value === '' || !Number.isFinite(+r.value) || +r.value < 0 || +r.value > 100)
        add(3, 'Rule value must be between 0 and 100.');
      if (
        r.kind === 'Minimum subtotal' &&
        (r.minimum === '' || !Number.isFinite(+r.minimum) || +r.minimum < 0)
      )
        add(3, 'Minimum subtotal must be a valid nonnegative amount.');
    }
    if (
      d.rules.some((r) => r.kind === 'No discounts') &&
      d.rules.some((r) => r.kind !== 'No discounts' && r.kind !== 'Required value')
    )
      add(3, 'Discount rules conflict with No discounts. Edit or remove one.');
    const b = d.behavior;
    if (
      b.repeat === '' ||
      +b.repeat < 0 ||
      +b.repeat > 100 ||
      b.frequency === '' ||
      +b.frequency < 0 ||
      +b.frequency > 100
    )
      add(4, 'Repeat purchase and scenario frequencies must be 0–100%.');
    if (b.limit === 'One order per customer' && +b.repeat > 0)
      add(4, 'Repeat purchases conflict with the one-order limit.');
    if (state.seed === '' || !Number.isInteger(+state.seed) || +state.seed < 0)
      add(5, 'Default seed must be a nonnegative integer.');
    return out;
  };
  function sync() {
    if (state.ready || state.archived) return;
    state.editorBlockers = issues();
    state.threshold = data().rules.some((r) => r.kind === 'Minimum subtotal' && +r.minimum === 100);
  }
  function flush() {
    if (state.ready || state.archived) return;
    sync();
    clearTimeout(saveTimer);
    if (state.editorSaveFailure) {
      status = state.editorSaveFailure === 'conflict' ? 'Revision conflict' : 'Save failed';
      updateStatus();
      return;
    }
    status = 'Saved';
    state.lastSavedStep = n;
    state.step = n;
    save();
    updateStatus();
  }
  function updateStatus() {
    const el = app.querySelector('#ed-save-status');
    if (el) el.textContent = status;
  }
  function changed(redraw = true) {
    proposal = null;
    sync();
    revision++;
    if (state.previewEnabled) {
      state.preview = false;
      state.previewStatus = 'stale';
    }
    status = 'Saving…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (state.editor && state.id + ':' + state.version + ':' + state.ready === workspaceKey) flush();
    }, 350);
    if (redraw) render(n, false);
    else updateStatus();
  }
  function changePage(step) {
    proposal = null;
    reply = '';
    flush();
    go('editor/' + step);
  }
  function form(title, html, accept) {
    const dlg = modal(
      title,
      '<form id="ed-form" class="stack">' +
        html +
        '<p class="error" id="ed-form-error" role="alert"></p><div class="actions"><button type="button" id="ed-cancel">Cancel</button><button class="primary" type="submit">Save changes</button></div></form>',
    );
    dlg.querySelector('#ed-cancel').onclick = closeModal;
    dlg.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const read = (id) => dlg.querySelector('#' + id).value,
        tick = (id) => dlg.querySelector('#' + id).checked;
      const error = accept(read, tick);
      if (error) {
        dlg.querySelector('#ed-form-error').textContent = error;
        return;
      }
      closeModal();
      changed();
    };
  }
  function confirmDelete(title, description, fn) {
    const dlg = modal(
      title,
      '<div class="stack"><p>' +
        safe(description) +
        '</p><p>Dependent definitions remain visible for correction.</p><div class="actions">' +
        btn('ed-cancel', 'Cancel') +
        btn('ed-confirm', 'Delete', 'danger') +
        '</div></div>',
    );
    dlg.querySelector('#ed-cancel').onclick = closeModal;
    dlg.querySelector('#ed-confirm').onclick = () => {
      fn();
      closeModal();
      changed();
    };
  }
  function tableEdit(i) {
    const t = data().tables[i];
    form(t ? 'Rename table' : 'Add table', inp('ed-name', 'Table name (required)', t?.name || ''), (read) => {
      const name = read('ed-name').trim();
      if (!name) return 'Enter a table name.';
      if (name.includes('.')) return 'Table names may not contain periods.';
      if (data().tables.some((v, j) => j !== i && v.name.toLowerCase() === name.toLowerCase()))
        return 'A table with this name already exists.';
      if (t) {
        for (const r of data().relationships)
          for (const k of ['from', 'to'])
            if (r[k].startsWith(t.name + '.')) r[k] = name + r[k].slice(t.name.length);
        for (const r of data().rules)
          if (r.target.startsWith(t.name + '.')) r.target = name + r.target.slice(t.name.length);
        t.name = name;
      } else {
        data().tables.push({ name, fields: [] });
        active = data().tables.length - 1;
      }
    });
  }
  function fieldEdit(i) {
    const t = data().tables[active],
      f = t.fields[i];
    form(
      f ? 'Edit field' : 'Add field',
      inp('ed-name', 'Field name (required)', f?.name || '') +
        select(
          'ed-type',
          'Data type',
          f && !types.includes(f.type) ? [f.type, ...types] : types,
          f?.type || 'Text',
        ) +
        check('ed-required', 'Required', f?.required) +
        check('ed-unique', 'Unique', f?.unique) +
        check('ed-key', 'Primary key', f?.key),
      (read, tick) => {
        const name = read('ed-name').trim(),
          key = tick('ed-key');
        if (!name || name.includes('.')) return 'Enter a field name without periods.';
        if (t.fields.some((v, j) => j !== i && v.name.toLowerCase() === name.toLowerCase()))
          return 'A field with this name already exists.';
        if (key && t.fields.some((other, j) => j !== i && other.key))
          return 'A primary key already exists. Review it before changing keys.';
        const value = {
          name,
          type: read('ed-type'),
          key,
          required: tick('ed-required') || key,
          unique: tick('ed-unique') || key,
        };
        if (f) {
          const before = t.name + '.' + f.name,
            after = t.name + '.' + name;
          for (const r of data().relationships)
            for (const k of ['from', 'to']) if (r[k] === before) r[k] = after;
          for (const r of data().rules) if (r.target === before) r.target = after;
          t.fields[i] = value;
        } else t.fields.push(value);
      },
    );
  }
  function relationshipEdit(i) {
    const r = data().relationships[i] || {
        from: fieldRefs()[0],
        to: fieldRefs()[1],
        cardinality: 'One to many',
        optional: false,
      },
      refs = [...new Set([r.from, r.to, ...fieldRefs()].filter(Boolean))];
    form(
      data().relationships[i] ? 'Edit relationship' : 'Add relationship',
      select('ed-from', 'Parent / source field', refs, r.from) +
        select('ed-to', 'Child / target field', refs, r.to) +
        select(
          'ed-cardinality',
          'Cardinality',
          ['One to many', 'One to one', 'Many to many'],
          r.cardinality,
        ) +
        check('ed-optional', 'Optional relationship', r.optional),
      (read, tick) => {
        if (!read('ed-from') || !read('ed-to')) return 'Define fields in Structure first.';
        if (read('ed-from') === read('ed-to')) return 'Choose two different fields.';
        const v = {
          from: read('ed-from'),
          to: read('ed-to'),
          cardinality: read('ed-cardinality'),
          optional: tick('ed-optional'),
        };
        if (data().relationships[i]) data().relationships[i] = v;
        else data().relationships.push(v);
      },
    );
  }
  function ruleEdit(i) {
    const r = data().rules[i] || {
      scope: 'Row',
      target: fieldRefs()[0],
      kind: 'Flat discount',
      value: 10,
      minimum: 100,
    };
    form(
      data().rules[i] ? 'Edit rule' : 'Add data rule',
      select('ed-scope', 'Scope', ['Field', 'Row', 'Table', 'Cross-table'], r.scope) +
        select(
          'ed-target',
          'Target field',
          [...new Set([r.target, ...fieldRefs()].filter(Boolean))],
          r.target,
        ) +
        select(
          'ed-kind',
          'Rule',
          ['Flat discount', 'Minimum subtotal', 'No discounts', 'Required value'],
          r.kind,
        ) +
        inp('ed-value', 'Discount percent', r.value, 'number') +
        inp('ed-min', 'Minimum subtotal (inclusive)', r.minimum, 'number'),
      (read) => {
        if (!read('ed-target')) return 'Define a target field in Structure first.';
        const v = {
          scope: read('ed-scope'),
          target: read('ed-target'),
          kind: read('ed-kind'),
          value: read('ed-value'),
          minimum: read('ed-min'),
        };
        if (
          data().rules.some(
            (other, index) =>
              index !== i &&
              other.target === v.target &&
              ['Flat discount', 'Minimum subtotal'].includes(other.kind) &&
              ['Flat discount', 'Minimum subtotal'].includes(v.kind),
          )
        )
          return 'This field has a discount rule. Edit the existing rule to change its threshold.';
        if (data().rules[i]) data().rules[i] = v;
        else data().rules.push(v);
      },
    );
  }
  function structure() {
    const t = data().tables[active];
    return (
      '<div class="between"><div><h2>Tables & fields</h2><p>Define the structure of your dataset.</p></div>' +
      btn('ed-add-table', icon('plus') + ' Add table') +
      '</div><div class="ed-tabs">' +
      data()
        .tables.map(
          (v, i) =>
            '<button data-tab="' +
            i +
            '" aria-pressed="' +
            (i === active) +
            '">' +
            icon('table') +
            safe(v.name) +
            '</button>',
        )
        .join('') +
      '</div>' +
      (t
        ? '<div class="between"><div><h3>' +
          safe(t.name) +
          '</h3><p class="small">' +
          t.fields.length +
          ' fields</p></div><div class="actions">' +
          btn('ed-rename-table', 'Rename') +
          btn('ed-delete-table', 'Delete table') +
          '</div></div><div class="ed-table"><table><thead><tr><th>Field name</th><th>Data type</th><th>Required</th><th>Unique</th><th>Actions</th></tr></thead><tbody>' +
          t.fields
            .map(
              (f, i) =>
                '<tr><td><strong>' +
                safe(f.name) +
                '</strong> ' +
                (f.key ? '<span class="ed-key">' + icon('key') + ' Key</span>' : '') +
                '</td><td>' +
                safe(f.type) +
                '</td><td>' +
                (f.required ? 'Yes' : 'No') +
                '</td><td>' +
                (f.unique ? 'Yes' : 'No') +
                '</td><td><div class="row"><button class="ed-compact" aria-label="Edit ' +
                safe(f.name) +
                '" data-field="' +
                i +
                '">' +
                icon('edit') +
                '</button><button class="ed-compact" aria-label="Delete ' +
                safe(f.name) +
                '" data-delete-field="' +
                i +
                '">' +
                icon('trash') +
                '</button></div></td></tr>',
            )
            .join('') +
          '</tbody></table></div><div class="row">' +
          btn('ed-add-field', icon('plus') + ' Add field') +
          btn('ed-suggest', icon('spark') + ' Suggest fields', 'outline') +
          '</div>'
        : '<div class="notice">No tables yet. Add a table manually or ask dave for a proposal.</div>')
    );
  }
  function relationships() {
    return (
      '<div class="between"><div><h2>Relationships</h2><p>Connect records through parent and child keys.</p></div>' +
      btn('ed-add-rel', icon('plus') + ' Add relationship') +
      '</div>' +
      data()
        .relationships.map(
          (r, i) =>
            '<div class="ed-item"><div class="between"><strong>' +
            safe(r.from) +
            ' → ' +
            safe(r.to) +
            '</strong><div class="row"><button data-rel="' +
            i +
            '">Edit</button><button data-delete-rel="' +
            i +
            '">Remove</button></div></div><div class="row"><span class="badge">' +
            safe(r.cardinality) +
            '</span><span class="small">' +
            (r.optional ? 'Optional' : 'Required') +
            '</span></div></div>',
        )
        .join('') +
      (data().relationships.length
        ? ''
        : '<div class="notice">No relationships. Add one if your tables depend on one another.</div>')
    );
  }
  function rules() {
    const threshold = data().rules.find((r) => r.kind === 'Minimum subtotal'),
      flat = data().rules.find((r) => r.kind === 'Flat discount');
    return (
      '<div class="between"><div><h2>Data rules</h2><p>Define how values and records must behave.</p></div>' +
      btn('ed-add-rule', icon('plus') + ' Add rule') +
      '</div>' +
      data()
        .rules.map(
          (r, i) =>
            '<div class="ed-item"><div class="between"><strong>' +
            safe(r.kind) +
            '</strong><div class="row"><button data-rule="' +
            i +
            '">Edit</button><button data-delete-rule="' +
            i +
            '">Remove</button></div></div><p>' +
            safe(r.scope) +
            ' · ' +
            safe(r.target) +
            ' · ' +
            (['Flat discount', 'Minimum subtotal'].includes(r.kind) ? safe(r.value) + '%' : safe(r.kind)) +
            (r.kind === 'Minimum subtotal' ? ' on subtotals ≥ $' + safe(Number(r.minimum).toFixed(2)) : '') +
            '</p></div>',
        )
        .join('') +
      (flat || threshold
        ? '<div class="ed-item"><div class="between"><h3>Discount boundary check</h3><span class="badge">Rule evaluation</span></div><table><thead><tr><th>Subtotal</th><th>Eligible</th><th>Discount</th><th>Total</th></tr></thead><tbody>' +
          [9999, 10000, 10001, 10005]
            .map((c) => {
              let r = threshold || flat,
                eligible = !threshold || c >= Math.round(+r.minimum * 100);
              const discount = eligible ? Math.round((c * +r.value) / 100) : 0;
              return (
                '<tr><td>$' +
                (c / 100).toFixed(2) +
                '</td><td>' +
                (eligible ? 'Yes' : 'No') +
                '</td><td>$' +
                (discount / 100).toFixed(2) +
                '</td><td>$' +
                ((c - discount) / 100).toFixed(2) +
                '</td></tr>'
              );
            })
            .join('') +
          '</tbody></table></div>'
        : '')
    );
  }
  function behavior() {
    const b = data().behavior;
    return (
      '<div><h2>Distributions & behavior</h2><p>Describe frequencies and patterns across your sample population.</p></div><div class="ed-grid">' +
      inp('ed-repeat', 'Repeat purchase frequency (%)', b.repeat, 'number') +
      select('ed-limit', 'Order limit', ['Unlimited', 'One order per customer'], b.limit) +
      select(
        'ed-correlation',
        'Correlation',
        ['None', 'Higher subtotals for repeat customers', 'Higher item counts for repeat customers'],
        b.correlation,
      ) +
      select(
        'ed-pattern',
        'Time pattern',
        ['Even throughout year', 'Holiday peak', 'Weekday peak'],
        b.pattern,
      ) +
      select('ed-scenario', 'Scenario', ['Baseline', 'Holiday demand', 'Returns spike'], b.scenario) +
      inp('ed-frequency', 'Scenario frequency (%)', b.frequency, 'number') +
      select('ed-combination', 'Scenario relationship', ['Separate', 'Combined'], b.combination) +
      '</div><div class="ed-item"><div class="between"><h3>Historical calibration</h3><span class="badge">' +
      (state.profile ? 'Profile v' + safe(state.profile.version) + ' approved' : 'Off') +
      '</span></div><p>' +
      safe(
        state.profile
          ? 'New evidence available for comparison. ' + state.profile.summary
          : 'Use optional historical evidence. Your rules take priority.',
      ) +
      '</p>' +
      btn('ed-calibrate', state.profile ? 'Compare or recalibrate' : 'Add historical calibration') +
      '</div>'
    );
  }
  function preferences() {
    return (
      '<div><h2>Generation preferences</h2><p>Set reusable defaults for this configuration version.</p></div><div class="ed-grid">' +
      select('ed-format', 'Preferred format', ['CSV', 'SQL', 'Excel', 'JSON'], state.format) +
      inp('ed-seed', 'Default seed', state.seed, 'number') +
      select('ed-language', 'Locale', ['en-US', 'en-GB', 'fr-FR', 'de-DE'], data().preferences.language) +
      '</div><div class="notice">Output can vary across engine versions. Run-specific tables, counts, periods, scenarios, formats and seed can be set during Review & Generate.</div>'
    );
  }
  function queuePreview() {
    if (
      !state.previewEnabled ||
      state.previewStatus === 'failed' ||
      state.previewStatus === 'current' ||
      state.ready ||
      state.archived
    )
      return;
    clearTimeout(previewTimer);
    const token = revision,
      key = state.id,
      version = state.version;
    previewTimer = setTimeout(() => {
      if (
        state.ready ||
        state.archived ||
        token !== revision ||
        key !== state.id ||
        version !== state.version ||
        !state.previewEnabled
      )
        return;
      state.preview = true;
      state.previewStatus = 'current';
      save();
      if (location.hash === '#editor/4' || location.hash === '#editor/5') render(n, false);
    }, 500);
  }
  function preview() {
    if (!state.previewEnabled)
      return n === 4
        ? '<div class="panel stack"><h3>Illustrative preview</h3><p>Enable an illustrative sample once you are ready. It creates no dataset or generation history.</p>' +
            btn('ed-enable-preview', 'Enable preview', 'primary') +
            '</div>'
        : '';
    const current = state.previewStatus === 'current' && state.preview;
    return (
      '<div class="panel stack"><div class="between"><h3>Illustrative preview</h3><span class="badge ' +
      (current ? 'success' : 'warning') +
      '">' +
      (current
        ? 'Current revision'
        : state.previewStatus === 'failed'
          ? 'Preview failed'
          : 'Stale · updating') +
      '</span></div>' +
      (current
        ? '<div class="ed-table"><table><thead><tr><th>Table</th><th>Illustrative value</th></tr></thead><tbody>' +
          data()
            .tables.map(
              (t) =>
                '<tr><td>' +
                safe(t.name) +
                '</td><td>' +
                safe(t.fields[0]?.name || 'No fields') +
                ': ' +
                (t.fields[0]?.type === 'Integer' ? '1042' : 'Example value') +
                '</td></tr>',
            )
            .join('') +
          '</tbody></table></div>'
        : '<p>' +
          (state.previewStatus === 'failed'
            ? 'The sample could not refresh. Retry to view the current revision.'
            : 'Previous sample is stale. Waiting for the current revision.') +
          '</p>') +
      '<div class="row ed-wrap">' +
      (state.previewStatus === 'failed' ? btn('ed-preview-retry', 'Retry', 'primary') : '') +
      btn('ed-preview-fail', 'Simulate failure') +
      btn('ed-preview-disable', 'Disable preview') +
      '</div><p class="small">Illustrative only · no accepted dataset or history entry.</p></div>'
    );
  }
  function dave() {
    const q = [
      'Should repeat customers place multiple orders?',
      'Should scenarios overlap?',
      'Should time patterns remain even?',
      'Should the saved output format be used?',
    ];
    return (
      '<aside class="panel stack ed-aside"><div class="between"><h3 class="ed-dave">' +
      icon('spark') +
      ' dave <span class="badge">AI</span></h3>' +
      btn('ed-dave-toggle', assistantOpen ? 'Hide' : 'Show') +
      '</div>' +
      (assistantOpen
        ? '<p>Ask about this step or review a proposed change before applying it.</p>' +
          (reply ? '<div class="ed-dialog">' + safe(reply) + '</div>' : '') +
          (proposal
            ? '<div class="ed-item"><strong>Proposed change</strong><p>Current: ' +
              safe(proposal.before) +
              '</p><p>Proposed: ' +
              safe(proposal.after) +
              '</p><div class="row ed-wrap">' +
              btn('ed-apply', 'Apply', 'primary') +
              btn('ed-revise', 'Revise') +
              btn('ed-reject', 'Reject') +
              '</div></div>'
            : '') +
          (questions && n >= 4
            ? '<div class="ed-questions">' +
              q
                .map((v, i) =>
                  select(
                    'ed-q' + i,
                    v,
                    ['Choose answer', 'Yes', 'No', 'Use existing preference'],
                    data().answers?.[i] || 'Choose answer',
                  ),
                )
                .join('') +
              '<p class="small">These four questions are shared across Steps 4–5.</p></div>'
            : '') +
          '<label>Ask dave<textarea id="ed-prompt" placeholder="Describe the change you need">' +
          safe(prompt) +
          '</textarea></label>' +
          btn('ed-ask', 'Ask dave', 'primary')
        : '') +
      '</aside>'
    );
  }
  function propose() {
    const d = data();
    if (n === 1) {
      if (!d.tables.length)
        proposal = {
          before: 'No tables',
          after: 'Add Customers, Orders and Items',
          apply: () => {
            d.tables = ['Customers', 'Orders', 'Items'].map((name) => ({
              name,
              fields: copy(fixture[name]),
            }));
            active = 0;
          },
        };
      else {
        const t = d.tables[active];
        const f = 'external_reference';
        proposal = {
          before: t.name + ' · ' + t.fields.length + ' fields',
          after: 'Add optional ' + f + ' (Text)',
          apply: () => {
            if (!t.fields.some((v) => v.name === f)) t.fields.push(field(f));
          },
        };
      }
    } else if (n === 2)
      proposal = {
        before: d.relationships[0]?.cardinality || 'No relationship',
        after: 'Parent relationship is required',
        apply: () => {
          if (d.relationships[0]) d.relationships[0].optional = false;
        },
      };
    else if (n === 3)
      proposal = {
        before: d.rules[0]?.kind || 'No discount rule',
        after: '10% off subtotal ≥ $100.00',
        apply: () => {
          const r = {
            scope: 'Row',
            target: 'Orders.discount',
            kind: 'Minimum subtotal',
            value: 10,
            minimum: 100,
          };
          if (d.rules.length) d.rules[0] = r;
          else d.rules.push(r);
        },
      };
    else if (n === 4)
      proposal = {
        before: d.behavior.repeat + '% repeat purchases',
        after: '30% repeat purchases, unlimited orders',
        apply: () => {
          d.behavior.repeat = '30';
          d.behavior.limit = 'Unlimited';
        },
      };
    else
      proposal = {
        before: state.format + ' · seed ' + state.seed,
        after: 'CSV · seed 42',
        apply: () => {
          state.format = 'CSV';
          state.seed = 42;
        },
      };
  }
  function bind(id, fn) {
    const el = app.querySelector('#' + id);
    if (el) el.onclick = fn;
  }
  function bindChange(id, fn) {
    const el = app.querySelector('#' + id);
    if (el)
      el.onchange = () => {
        fn(el.value);
        changed();
      };
  }
  function many(selector, fn) {
    app.querySelectorAll(selector).forEach((b) => (b.onclick = () => fn(b)));
  }
  function render(step, enter = true) {
    const key = state.id + ':' + state.version + ':' + state.ready;
    if (workspaceKey !== key) {
      workspaceKey = key;
      readonlyModel = null;
      proposal = null;
      reply = '';
      prompt = '';
      questions = false;
      active = 0;
      clearTimeout(saveTimer);
      clearTimeout(previewTimer);
      revision++;
      status =
        state.editorSaveFailure === 'conflict'
          ? 'Revision conflict'
          : state.editorSaveFailure
            ? 'Save failed'
            : 'Saved';
    }
    initialize();
    n = Math.min(5, Math.max(1, Number(step) || 1));
    active = Math.max(0, Math.min(active, data().tables.length - 1));
    sync();
    if (enter && !state.ready && !state.archived) {
      if (!data().visited.includes(n)) data().visited.push(n);
      flush();
    }
    const blockers = issues(),
      readOnly = state.ready || state.archived;
    app.innerHTML =
      css +
      '<section class="ed"><div class="between ed-title"><div><button class="link" id="ed-versions">' +
      icon('back') +
      ' Configurations / Versions</button><h1>' +
      safe(state.name) +
      '</h1><p>Personal workspace · <span class="badge ' +
      (state.ready ? 'success' : '') +
      '">' +
      (state.ready ? 'Ready' : 'Draft') +
      ' v' +
      safe(state.version) +
      '</span> ' +
      data().tables.length +
      ' tables</p></div><div class="actions"><span id="ed-save-status" class="small ed-status" role="status">' +
      (readOnly ? 'Read-only' : status) +
      '</span>' +
      btn('ed-save-exit', 'Save and exit') +
      '</div></div><nav class="ed-steps" aria-label="Configuration steps">' +
      names
        .map(
          (name, i) =>
            '<button data-step="' +
            (i + 1) +
            '" ' +
            (n === i + 1 ? 'aria-current="step"' : '') +
            '><span class="ed-icon">' +
            icon(['table', 'link', 'hash', 'layout', 'settings'][i]) +
            ' Step ' +
            (i + 1) +
            '</span><span class="ed-step-name">' +
            name +
            '</span><span class="small ' +
            (blockers.some((x) => x.step === i + 1) ? 'error' : 'muted') +
            '">' +
            (blockers.some((x) => x.step === i + 1)
              ? 'Needs attention'
              : readOnly || data().visited.includes(i + 1)
                ? 'Complete'
                : 'Not started') +
            '</span></button>',
        )
        .join('') +
      '</nav>' +
      (status === 'Save failed' || status === 'Revision conflict'
        ? '<div class="notice error" role="alert"><strong>' +
          status +
          '</strong> · Local changes retained. ' +
          btn('ed-save-retry', status === 'Revision conflict' ? 'Compare saved revision' : 'Retry save') +
          '</div>'
        : '') +
      '<div class="ed-layout"><div class="stack"><section class="panel stack" id="ed-content">' +
      [structure, relationships, rules, behavior, preferences][n - 1]() +
      blockers
        .filter((x) => x.step === n)
        .map((x) => '<div class="notice error" role="alert">' + safe(x.message) + '</div>')
        .join('') +
      '</section>' +
      (n >= 4 ? preview() : '') +
      '<div class="between ed-footer"><div class="row">' +
      btn('ed-back', 'Back') +
      (n > 1 ? btn('ed-review-return', 'Return to review', 'link') : '') +
      '</div>' +
      btn(
        'ed-next',
        n === 5
          ? 'Continue to Review & Generate Data ' + icon('arrow')
          : 'Next: ' + names[n] + ' ' + icon('arrow'),
        'primary',
      ) +
      '</div></div><div class="stack">' +
      dave() +
      '<section class="panel stack"><h3>Configuration checks</h3>' +
      (blockers.length
        ? blockers
            .map(
              (x) =>
                '<button class="link error ed-issue" data-step="' +
                x.step +
                '">' +
                safe(x.message) +
                '</button>',
            )
            .join('')
        : '<p class="success">' + icon('check') + ' No current blockers</p>') +
      '<p class="small">You can navigate freely and resolve issues before approval.</p>' +
      (state.intendedUses?.length
        ? '<div class="ed-line"><strong>Intended uses</strong><p>' +
          safe(state.intendedUses.join(', ')) +
          '</p></div>'
        : '') +
      '<details class="ed-line"><summary>Recovery examples</summary><div class="stack">' +
      btn('ed-save-fail', 'Simulate save failure') +
      btn('ed-save-conflict', 'Simulate revision conflict') +
      '</div></details></section></div></div></section>';
    many('[data-step]', (b) => changePage(b.dataset.step));
    bind('ed-versions', () => {
      flush();
      go('versions');
    });
    bind('ed-save-exit', () => {
      flush();
      if (state.editorSaveFailure) {
        toast('Resolve the save issue before exiting.');
        return;
      }
      go('list');
    });
    bind('ed-back', () => (n === 1 ? go('versions') : changePage(n - 1)));
    bind('ed-next', () => {
      flush();
      if (n === 5) go('run/review');
      else changePage(n + 1);
    });
    bind('ed-review-return', () => {
      flush();
      go('run/review');
    });
    many('[data-tab]', (b) => {
      active = +b.dataset.tab;
      render(n, false);
    });
    if (readOnly) {
      app
        .querySelectorAll(
          '#ed-content button:not([data-tab]),#ed-content input,#ed-content select,.ed-aside button,.ed-aside textarea,#ed-save-fail,#ed-save-conflict,#ed-enable-preview,#ed-preview-disable,#ed-preview-fail,#ed-preview-retry',
        )
        .forEach((b) => (b.disabled = true));
      app.querySelector('#ed-save-exit').textContent = 'Exit';
      return;
    }
    many('[data-tab]', (b) => {
      active = +b.dataset.tab;
      render(n, false);
    });
    bind('ed-add-table', () => tableEdit(-1));
    bind('ed-rename-table', () => tableEdit(active));
    bind('ed-delete-table', () => {
      const t = data().tables[active],
        affected = data().relationships.filter(
          (r) => r.from.startsWith(t.name + '.') || r.to.startsWith(t.name + '.'),
        );
      confirmDelete(
        'Delete ' + t.name,
        'Affected relationships: ' + (affected.map((r) => r.from + ' → ' + r.to).join(', ') || 'None'),
        () => data().tables.splice(active, 1),
      );
    });
    bind('ed-add-field', () => fieldEdit(-1));
    many('[data-field]', (b) => fieldEdit(+b.dataset.field));
    many('[data-delete-field]', (b) => {
      const t = data().tables[active],
        i = +b.dataset.deleteField,
        f = t.fields[i],
        ref = t.name + '.' + f.name;
      const affected = data().relationships.filter((r) => r.from === ref || r.to === ref);
      confirmDelete(
        'Delete ' + f.name,
        'Affected relationships: ' + (affected.map((r) => r.from + ' → ' + r.to).join(', ') || 'None'),
        () => t.fields.splice(i, 1),
      );
    });
    bind('ed-add-rel', () => relationshipEdit(-1));
    many('[data-rel]', (b) => relationshipEdit(+b.dataset.rel));
    many('[data-delete-rel]', (b) =>
      confirmDelete('Remove relationship', 'This removes the selected dependency.', () =>
        data().relationships.splice(+b.dataset.deleteRel, 1),
      ),
    );
    bind('ed-add-rule', () => ruleEdit(-1));
    many('[data-rule]', (b) => ruleEdit(+b.dataset.rule));
    many('[data-delete-rule]', (b) =>
      confirmDelete('Remove rule', 'This removes the selected data rule.', () =>
        data().rules.splice(+b.dataset.deleteRule, 1),
      ),
    );
    for (const k of ['repeat', 'limit', 'correlation', 'pattern', 'scenario', 'frequency', 'combination'])
      bindChange('ed-' + k, (v) => (data().behavior[k] = v));
    bindChange('ed-format', (v) => (state.format = v));
    bindChange('ed-seed', (v) => (state.seed = v));
    bindChange('ed-language', (v) => (data().preferences.language = v));
    bind('ed-calibrate', () => {
      flush();
      go('start/calibrate');
    });
    bind('ed-enable-preview', () => {
      state.previewEnabled = true;
      state.previewStatus = 'stale';
      state.preview = false;
      save();
      render(n, false);
    });
    bind('ed-preview-disable', () => {
      revision++;
      state.previewEnabled = false;
      state.preview = false;
      state.previewStatus = 'off';
      save();
      render(n, false);
    });
    bind('ed-preview-fail', () => {
      revision++;
      state.previewStatus = 'failed';
      state.preview = false;
      save();
      render(n, false);
    });
    bind('ed-preview-retry', () => {
      state.previewStatus = 'stale';
      render(n, false);
    });
    bind('ed-save-fail', () => {
      state.editorSaveFailure = 'failure';
      status = 'Save failed';
      render(n, false);
    });
    bind('ed-save-conflict', () => {
      state.editorSaveFailure = 'conflict';
      status = 'Revision conflict';
      render(n, false);
    });
    bind('ed-save-retry', () => {
      if (state.editorSaveFailure === 'conflict') {
        const dlg = modal(
          'Compare saved revision',
          '<div class="stack"><p>Another revision has been saved in this example. Review the local draft and choose to retain it in a new local revision.</p><p>Local revision: ' +
            safe(state.version) +
            ' · ' +
            data().tables.length +
            ' tables. Saved revision: prior confirmed step ' +
            safe(state.lastSavedStep || 1) +
            '.</p><div class="actions">' +
            btn('ed-cancel', 'Cancel') +
            btn('ed-keep', 'Keep local after review', 'primary') +
            '</div></div>',
        );
        dlg.querySelector('#ed-cancel').onclick = closeModal;
        dlg.querySelector('#ed-keep').onclick = () => {
          delete state.editorSaveFailure;
          closeModal();
          flush();
          render(n, false);
        };
      } else {
        delete state.editorSaveFailure;
        flush();
        render(n, false);
      }
    });
    bind('ed-suggest', () => {
      assistantOpen = true;
      propose();
      render(n, false);
    });
    bind('ed-dave-toggle', () => {
      assistantOpen = !assistantOpen;
      render(n, false);
      app.querySelector('#ed-dave-toggle').focus();
    });
    const p = app.querySelector('#ed-prompt');
    if (p) p.oninput = () => (prompt = p.value);
    bind('ed-ask', () => {
      if (!prompt.trim()) {
        toast('Enter a question or change request.');
        return;
      }
      reply = /why|explain|what is/i.test(prompt)
        ? 'A primary key uniquely identifies each record. Required and unique key values allow related records to link consistently.'
        : 'Review this illustrative proposal before applying it.';
      if (!/why|explain|what is/i.test(prompt)) propose();
      if (n >= 4) questions = true;
      prompt = '';
      render(n, false);
    });
    bind('ed-apply', () => {
      proposal.apply();
      proposal = null;
      reply = 'Proposal applied to this draft.';
      changed();
    });
    bind('ed-reject', () => {
      proposal = null;
      reply = 'Proposal rejected.';
      render(n, false);
    });
    bind('ed-revise', () => {
      proposal = null;
      prompt = 'Revise the proposed change: ';
      render(n, false);
      app.querySelector('#ed-prompt').focus();
    });
    for (let i = 0; i < 4; i++)
      bindChange('ed-q' + i, (v) => {
        data().answers = data().answers || {};
        data().answers[i] = v;
      });
    if (n >= 4) queuePreview();
  }
  window.renderEditor = render;
})();
