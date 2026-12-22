(function () {
  'use strict';

  const styles = document.createElement('style');
  styles.textContent = `
    .start-wrap{max-width:1050px;margin:auto}
    .start-head{margin:0 0 25px}
    .start-head p{max-width:720px;margin:7px 0 0}
    .start-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
    .start-choice{text-align:left;display:block;min-height:183px;cursor:pointer}
    .start-choice:hover,.start-selected{border-color:#8290b5;background:#f7f8fc}
    .start-choice h2{font-size:22px;margin:16px 0 7px}
    .start-choice p{line-height:1.6}
    .start-icon{width:43px;height:43px;background:#e9ecf6;color:#162456;border-radius:9px;display:grid;place-items:center}
    .start-icon svg{width:23px;height:23px}
    .start-columns{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:18px;align-items:start}
    .start-list{display:grid;gap:10px;margin:15px 0}
    .start-option{border:1px solid #e2e4e8;border-radius:8px;padding:13px;display:flex;align-items:flex-start;gap:11px;cursor:pointer}
    .start-option input{width:auto;margin:3px 0 0;flex:none}
    .start-option p{font-size:13px;margin:4px 0 0}
    .start-option strong{font-weight:600}
    .start-field{margin-bottom:16px}
    .start-actions{border-top:1px solid #e5e7eb;padding-top:17px;margin-top:18px}
    .start-scope{font-size:13px;color:#555b65;margin:12px 0 0}
    .start-stepper{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px;font-size:13px;color:#555b65}
    .start-stepper strong{color:#162456}
    .start-stepper span+span:before,.start-stepper strong:before{content:'›';margin-right:12px;color:#a0a4ae}
    .start-table{overflow:auto}
    .start-table table{width:100%}
    .start-table th,.start-table td{white-space:nowrap;text-align:left}
    .start-toggle{display:flex;align-items:flex-start;gap:10px;cursor:pointer}
    .start-toggle input{width:auto;margin-top:4px}
    .start-toggle b{display:block}
    .start-private{border:1px solid #dbe1ed;background:#f7f8fb;padding:14px;border-radius:9px;margin:15px 0}
    .start-private p{margin:7px 0;font-size:13px;line-height:1.6}
    .start-private .row{align-items:flex-start}
    .start-private .row svg{flex:none}
    .start-inline-list{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}
    .start-inline-list label{display:flex;align-items:center;gap:7px;border:1px solid #e2e4e8;padding:8px 11px;border-radius:7px;font-size:13px;cursor:pointer}
    .start-inline-list input{width:auto;margin:0}
    .start-progress{display:flex;gap:10px;align-items:center;font-weight:550}
    .start-textarea{width:100%;min-height:104px;resize:vertical;font:inherit;border:1px solid #d8dce4;border-radius:8px;padding:13px}
    .start-notice{margin:12px 0;font-size:13px}
    .start-profile-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:15px 0}
    .start-profile-grid section{border:1px solid #e2e4e8;border-radius:9px;padding:14px}
    .start-profile-grid p{line-height:1.5;font-size:13px}
    .start-profile-grid h3{font-size:17px;margin:0 0 10px}
    .start-card-text{line-height:1.65;color:#555b65}
  `;
  document.head.append(styles);

  const templates = [
    {
      title: 'Retail Orders',
      industry: 'Retail and E-commerce',
      tables: ['Customers', 'Orders', 'Items'],
      description:
        'Linked customers, order headers and line items. Review the discount and order-frequency assumptions.',
    },
    {
      title: 'Personal Budget',
      industry: 'Personal Finance',
      tables: ['Accounts', 'Transactions', 'Categories'],
      description: 'Accounts, categorized transactions and recurring expenses.',
    },
    {
      title: 'Inventory Management',
      industry: 'Manufacturing',
      tables: ['Products', 'Warehouses', 'StockMovements'],
      description: 'Product inventory and stock movements across warehouses.',
    },
  ];
  const uses = [
    'Software testing',
    'Product demonstrations',
    'AI model training and evaluation',
    'Analytics and reporting',
  ];
  let draftInput = { name: '', description: '', uses: [] };
  let selectedTemplate = 0;
  let scratchMode = 'manual';
  let proposed = false;
  let acceptedProposal = false;
  let promptText = 'A retail testing dataset with customers, orders and line items.';
  let pendingProfile;
  let sampleMode = false;
  let invalidFile = false;
  let calibration = false;
  let gateResult = 'pass';
  let gateApproved = false;
  const sensitivity = ['Customer name', 'Email', 'Customer ID'];
  const rows = [
    ['customer_id', 'integer', 'Required · Primary key'],
    ['first_name', 'text', 'Required'],
    ['last_name', 'text', 'Required'],
    ['email', 'text', 'Unique'],
  ];
  const title = (heading, sub, back = 'list') => `
    <div class="start-head">
      <button class="link" data-start-go="${back}">${icon('back')} Back</button>
      <h1>${heading}</h1><p class="muted">${sub}</p>
    </div>`;
  const bind = () => {
    app
      .querySelectorAll('[data-start-go]')
      .forEach((button) => button.addEventListener('click', () => go(button.dataset.startGo)));
  };
  const heading = (titleText, subtitle, back) =>
    '<div class="start-wrap">' + title(titleText, subtitle, back);
  function mount(html) {
    app.innerHTML = html + '</div>';
    bind();
  }
  const nameFields = () => `
     <label class="start-field">Configuration name (required)<input id="start-name" required maxlength="100" value="${esc(draftInput.name)}" placeholder="e.g. Retail Orders"></label>
     <label class="start-field">Description (optional)<textarea class="start-textarea" id="start-description" placeholder="What are you building?">${esc(draftInput.description)}</textarea></label>
     <div class="small">Intended uses (optional)</div>
     <div class="start-inline-list">${uses.map((use) => `<label><input type="checkbox" name="start-use" value="${esc(use)}"${draftInput.uses.includes(use) ? ' checked' : ''}>${esc(use)}</label>`).join('')}</div>
     <p class="muted small">Select any that apply. You can change these later.</p>`;
  function syncFields() {
    const name = app.querySelector('#start-name');
    if (name) {
      draftInput.name = name.value;
      draftInput.description = app.querySelector('#start-description').value;
      draftInput.uses = [...app.querySelectorAll('[name=start-use]:checked')].map((input) => input.value);
    }
  }
  function finish(mode, tables) {
    syncFields();
    const name = draftInput.name.trim();
    if (!name) {
      const input = app.querySelector('#start-name');
      input.setCustomValidity('Enter a configuration name.');
      input.reportValidity();
      input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
      input.focus();
      return;
    }
    const info = {
      mappedType: mode === 'import' ? draftInput.mappedType : undefined,
      syntheticReplacement: mode === 'import' && sampleMode,
      singleItem: mode === 'dave' && draftInput.singleItem,
      startMode: mode,
      initialTables: tables,
      description: draftInput.description,
      intendedUses: [...draftInput.uses],
    };
    const approvedProfile = pendingProfile;
    startDraft(name, draftInput.description);
    Object.assign(state, info);
    if (mode === 'import' && sampleMode && approvedProfile) {
      state.profile = approvedProfile;
    }
    pendingProfile = undefined;
    save();
  }
  function choose() {
    draftInput = { name: '', description: '', uses: [] };
    sampleMode = false;
    calibration = false;
    gateApproved = false;
    invalidFile = false;
    pendingProfile = undefined;
    scratchMode = 'manual';
    proposed = false;
    acceptedProposal = false;
    mount(
      heading('New Configuration', 'Choose how to create a Draft in your Personal workspace.') +
        '<div class="start-grid">' +
        [
          [
            'template',
            'layers',
            'Use a template',
            'Choose an industry template and review its included tables and assumptions.',
          ],
          [
            'import',
            'upload',
            'Import a schema',
            'Inspect a file’s structure, map fields and review possible relationships.',
          ],
          ['scratch', 'plus', 'Start from scratch', 'Build manually or ask dave to propose the structure.'],
        ]
          .map(
            ([route, ic, label, description]) =>
              `<button class="panel start-choice" data-start-go="start/${route}"><span class="start-icon">${icon(ic)}</span><h2>${label}</h2><p class="muted">${description}</p></button>`,
          )
          .join('') +
        '</div><p class="start-scope">Each path creates an independent editable Draft after you confirm its name and save.</p>',
    );
  }
  function template() {
    mount(
      heading(
        'Choose a template',
        'Browse available templates and review the starting structure.',
        'start/choose',
      ) +
        `<div class="start-columns"><section class="panel"><h2>Templates</h2><label class="start-field">Search by industry or template<input id="start-template-search" type="search" placeholder="Search templates"></label><div class="start-list" id="start-template-list"></div><button class="link" data-start-go="start/scratch">Start without a template ${icon('arrow')}</button></section><section class="panel"><div id="start-template-review"></div><h3>Save your Draft</h3>${nameFields()}<div class="actions start-actions"><button class="primary" id="start-template-create">Create Draft</button></div></section></div>`,
    );
    const list = app.querySelector('#start-template-list');
    const review = app.querySelector('#start-template-review');
    function showReview() {
      const t = templates[selectedTemplate];
      review.innerHTML = `<h2>${t.title}</h2><p class="muted start-card-text">${t.description}</p><p class="small">Included tables</p><div class="start-inline-list">${t.tables.map((table) => `<span class="badge">${table}</span>`).join('')}</div><hr style="border:0;border-top:1px solid #e5e7eb;margin:20px 0">`;
    }
    function showList() {
      const q = app.querySelector('#start-template-search').value.toLowerCase().trim();
      const matches = templates
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => (t.title + ' ' + t.industry).toLowerCase().includes(q));
      app.querySelector('#start-template-create').disabled = !matches.length;
      review.hidden = !matches.length;
      if (matches.length && !matches.some(({ i }) => i === selectedTemplate)) {
        selectedTemplate = matches[0].i;
        showReview();
      }
      list.innerHTML = matches.length
        ? matches
            .map(
              ({ t, i }) =>
                `<button class="start-option ${i === selectedTemplate ? 'start-selected' : ''}" data-template="${i}" aria-pressed="${i === selectedTemplate}"><span><strong>${t.title}</strong><p class="muted">${t.industry} · ${t.tables.length} tables</p></span></button>`,
            )
            .join('')
        : '<p class="muted">No matching templates. Try a different industry or <a href="#start/scratch">start from scratch</a>.</p>';
      list.querySelectorAll('[data-template]').forEach((button) =>
        button.addEventListener('click', () => {
          syncFields();
          selectedTemplate = Number(button.dataset.template);
          showList();
          showReview();
        }),
      );
    }
    showList();
    showReview();
    app.querySelector('#start-template-search').addEventListener('input', showList);
    app
      .querySelector('#start-template-create')
      .addEventListener('click', () => finish('template', templates[selectedTemplate].tables));
  }
  function scratch() {
    mount(
      heading(
        'Start from scratch',
        'Enter a name and choose manual authoring or an AI-assisted proposal.',
        'start/choose',
      ) +
        `<div class="start-columns"><section class="panel"><h2>Draft details</h2>${nameFields()}<h3>Start method</h3><div class="start-list"><label class="start-option"><input type="radio" name="scratch-mode" value="manual"${scratchMode === 'manual' ? ' checked' : ''}><span><strong>Build manually</strong><p class="muted">Start with your own first table.</p></span></label><label class="start-option"><input type="radio" name="scratch-mode" value="dave"${scratchMode === 'dave' ? ' checked' : ''}><span><strong>Describe it to dave</strong><p class="muted">Review a proposed starting structure.</p></span></label></div><div class="actions start-actions"><button class="primary" id="start-scratch-create">${scratchMode === 'manual' ? 'Create Draft' : 'Create from proposal'}</button></div></section><section class="panel" id="start-dave"></section></div>`,
    );
    const dave = app.querySelector('#start-dave');
    function renderDave() {
      dave.innerHTML =
        scratchMode === 'manual'
          ? '<h2>Manual setup</h2><p class="muted start-card-text">Your new Draft opens at Structure. Add tables and fields, then review relationships and rules.</p>'
          : `<div class="between"><h2>dave</h2><span class="badge">AI assistant</span></div><label class="start-field">Describe the dataset<textarea class="start-textarea" id="start-prompt" placeholder="e.g. Test an order system with customers and items">${esc(promptText)}</textarea></label><button class="outline" id="start-propose">Propose structure</button>${proposed ? '<div class="start-private"><h3>Proposed starting tables</h3><p>Customers, Orders, Items. Proposed links: customer → orders → items. Review types, keys and business rules before approval.</p><p>Default: one customer can have multiple orders. Discounts are confirmed during Data Rules.</p><label>Can an order have multiple items?<select id="start-cardinality"><option value="">Choose a relationship</option><option>Yes, one or more items</option><option>No, exactly one item</option></select></label><div class="actions" style="margin-top:12px"><button class="primary" disabled id="start-accept-proposal">Accept proposal</button><button class="outline" id="start-revise-proposal">Revise</button><button class="outline" id="start-reject-proposal">Reject</button></div></div>' : ''}`;
      if (scratchMode === 'dave') {
        dave.querySelector('#start-propose').addEventListener('click', () => {
          promptText = dave.querySelector('#start-prompt').value.trim();
          if (!promptText) {
            dave.querySelector('#start-prompt').focus();
            return;
          }
          proposed = true;
          acceptedProposal = false;
          app.querySelector('#start-scratch-create').disabled = true;
          renderDave();
        });
        dave.querySelector('#start-cardinality')?.addEventListener('change', (e) => {
          acceptedProposal = false;
          draftInput.singleItem = e.target.selectedIndex === 2;
          dave.querySelector('#start-accept-proposal').disabled = !e.target.value;
          dave.querySelector('#start-accept-proposal').textContent = 'Accept proposal';
          app.querySelector('#start-scratch-create').disabled = true;
        });
        dave.querySelector('#start-prompt').addEventListener('input', () => {
          if (proposed) {
            acceptedProposal = false;
            app.querySelector('#start-scratch-create').disabled = true;
            dave.querySelector('.start-private').hidden = true;
          }
        });
        dave.querySelector('#start-accept-proposal')?.addEventListener('click', () => {
          acceptedProposal = true;
          dave.querySelector('#start-accept-proposal').textContent = 'Accepted';
          dave.querySelector('#start-accept-proposal').disabled = true;
          app.querySelector('#start-scratch-create').disabled = false;
        });
        dave.querySelector('#start-revise-proposal')?.addEventListener('click', () => {
          proposed = false;
          renderDave();
          dave.querySelector('#start-prompt').focus();
          app.querySelector('#start-scratch-create').disabled = true;
        });
        dave.querySelector('#start-reject-proposal')?.addEventListener('click', () => {
          syncFields();
          scratchMode = 'manual';
          proposed = false;
          scratch();
        });
      }
    }
    app.querySelectorAll('[name=scratch-mode]').forEach((input) =>
      input.addEventListener('change', () => {
        scratchMode = input.value;
        app.querySelector('#start-scratch-create').textContent =
          scratchMode === 'manual' ? 'Create Draft' : 'Create from proposal';
        app.querySelector('#start-scratch-create').disabled = scratchMode === 'dave' && !acceptedProposal;
        renderDave();
      }),
    );
    app.querySelector('#start-scratch-create').disabled = scratchMode === 'dave' && !acceptedProposal;
    app
      .querySelector('#start-scratch-create')
      .addEventListener('click', () =>
        finish(scratchMode, scratchMode === 'dave' ? ['Customers', 'Orders', 'Items'] : []),
      );
    renderDave();
  }
  function privacyText() {
    return `<div class="start-private"><label class="start-toggle"><input id="start-replacement" type="checkbox"${sampleMode ? ' checked' : ''}><span><b>Synthetic Replacement</b>Replace sensitive values with synthetic alternatives on your device. An approved sample may help improve dataConfig’s shared Library.</span></label><p id="start-privacy-mode">${sampleMode ? 'Select sensitive fields and review transformed values locally before approving a sample.' : 'OFF · Only the reviewed schema is used. No row data is submitted.'}</p><button class="link" id="start-privacy-policy">Learn more about privacy</button></div>`;
  }
  function bindPrivacy() {
    app
      .querySelector('#start-privacy-policy')
      .addEventListener('click', () =>
        modal(
          'Privacy and Synthetic Replacement',
          '<p>Original values and replacement mappings remain on your device. With ON, explicitly approve the transformed sample and complete the local privacy and confidentiality gate before submission. Potential generalized findings require human review. No routine publication notification is sent. OFF stops future contributions and submits schema only. Previously accepted generalized knowledge is governed separately. Reviewers discard rejected findings.</p><p class="muted small">Privacy Policy destination is represented for this wireframe.</p>',
        ),
      );
  }
  function schema(calibrate = false) {
    calibration = calibrate;
    invalidFile = false;
    if (calibrate) {
      sampleMode = !!state.syntheticReplacement;
      gateApproved = false;
      pendingProfile = undefined;
    }
    mount(
      heading(
        calibrate ? 'Historical calibration' : 'Import a schema',
        calibrate
          ? 'Optional historical evidence for the current Draft. Review a related file without changing your approved business rules.'
          : 'Inspect detected structures before saving an independent Draft.',
        calibrate ? 'editor/4' : 'start/choose',
      ) +
        `<div class="start-columns"><section class="panel"><div class="start-stepper"><strong>Select and review</strong><span>Local sample review</span><span>Privacy check</span><span>Profile</span></div><h2>${calibrate ? 'Related file' : 'Detected tables'}</h2><label class="start-field">File source<select id="start-file"><option value="fixture">Retail schema (illustrative)</option><option value="unsupported">Unsupported archive (illustrative)</option><option value="incomplete">Schema with missing field type (illustrative)</option></select></label><label class="start-field">Or choose a local sample file (optional)<input id="start-local-file" type="file" accept=".csv,.json,.xlsx,.sql"></label><p class="muted small">This wireframe checks the file name and presents the illustrative schema. File contents remain on your device.</p><p id="start-file-error" role="alert" class="error" hidden></p><div class="start-inline-list"><span class="badge">Customers</span><span class="badge">Orders</span><span class="badge">Items</span></div><h3>Customers · detected schema</h3><div class="start-table"><table><thead><tr><th>Field</th><th>Type</th><th>Property</th></tr></thead><tbody>${rows.map(([name, type, property]) => `<tr><td>${name}</td><td>${type}</td><td>${property}</td></tr>`).join('')}</tbody></table></div><p class="muted small">Proposed relationships: Customer ID → Orders; Order ID → Items. Review and correct the mapping before continuing.</p><button class="outline" id="start-map">Review mapping</button>${privacyText()}</section><section class="panel"><h2>${calibrate ? 'Calibration options' : 'Save your Draft'}</h2>${calibrate ? '<p class="muted start-card-text">Historical calibration is optional. A new profile needs a separate approval; current rules take priority and prior profiles are retained.</p>' : nameFields()}<div class="actions start-actions"><button class="primary" id="start-import-next">${calibrate ? 'Continue without calibration' : 'Create schema-only Draft'}</button></div></section></div>`,
    );
    bindPrivacy();
    const next = app.querySelector('#start-import-next');
    if (sampleMode) next.textContent = 'Review local sample';
    const file = app.querySelector('#start-file');
    const error = app.querySelector('#start-file-error');
    file.addEventListener('change', () => {
      invalidFile = file.value !== 'fixture';
      draftInput.mappedType = undefined;
      app.querySelector('.start-table tbody').rows[2].cells[1].textContent =
        file.value === 'incomplete' ? 'Missing type' : 'Text';
      error.hidden = !invalidFile;
      error.textContent =
        file.value === 'unsupported'
          ? 'This file is unsupported. Choose another source or start from scratch.'
          : 'A field type needs review. Correct the mapping before continuing.';
      next.disabled = invalidFile;
    });
    app.querySelector('#start-local-file').addEventListener('change', (event) => {
      const fileName = event.target.files[0]?.name || '';
      if (!fileName) return;
      invalidFile = !/\.(csv|json|xlsx|sql)$/i.test(fileName);
      error.hidden = !invalidFile;
      error.textContent =
        'This file type is unsupported for the example. Choose a CSV, JSON, XLSX or SQL file.';
      next.disabled = invalidFile;
      if (!invalidFile) toast('Local file selected for the schema review fixture.');
    });
    app.querySelector('#start-map').addEventListener('click', () => {
      modal(
        'Review detected mapping',
        '<p>Customers.customer_id → Orders.customer_id. Orders.order_id → Items.order_id.</p><label>Type for Customers.last_name<select id="mapping-type"><option>Text</option><option>Integer</option><option>Decimal</option></select></label><div class="actions"><button class="outline" id="start-map-cancel">Cancel</button><button class="primary" id="start-map-save">Confirm mapping</button></div>',
      );
      document.querySelector('#start-map-cancel').addEventListener('click', closeModal);
      document.querySelector('#start-map-save').addEventListener('click', () => {
        draftInput.mappedType = document.querySelector('#mapping-type').value;
        app.querySelector('.start-table tbody').rows[2].cells[1].textContent = draftInput.mappedType;
        if (file.value === 'incomplete') {
          invalidFile = false;
          error.hidden = true;
          next.disabled = false;
        }
        closeModal();
        toast('Mapping reviewed.');
      });
    });
    app.querySelector('#start-replacement').addEventListener('change', (event) => {
      sampleMode = event.target.checked;
      app.querySelector('#start-privacy-mode').textContent = sampleMode
        ? 'Select sensitive fields and review transformed values locally before approving a sample.'
        : 'OFF · Only the reviewed schema is used. No row data is submitted.';
      next.textContent = sampleMode
        ? 'Review local sample'
        : calibrate
          ? 'Continue without calibration'
          : 'Create schema-only Draft';
    });
    next.addEventListener('click', () => {
      syncFields();
      if (sampleMode) {
        go('start/sample');
        return;
      }
      if (calibrate) {
        state.syntheticReplacement = false;
        save();
        go('editor/4');
        return;
      }
      finish('import', ['Customers', 'Orders', 'Items']);
    });
  }
  function sample() {
    mount(
      heading(
        'Review local transformed sample',
        'Select sensitive fields and replace values locally. This illustrative sample contains fictional values only.',
        calibration ? 'start/calibrate' : 'start/import',
      ) +
        `<div class="start-columns"><section class="panel"><div class="start-stepper"><span>Schema</span><strong>Local sample review</strong><span>Privacy check</span><span>Profile</span></div><h2>Sensitive fields</h2><p class="muted">Choose fields or apply a rule. Consistent replacement maintains joins across related tables.</p><div class="start-inline-list">${sensitivity.map((name) => `<label><input type="checkbox" data-sensitive="${esc(name)}" checked>${name}</label>`).join('')}</div><label class="start-field">Replacement rule<select id="start-replacement-rule"><option>Consistent fictional identifiers and names</option><option>Generalize sensitive categories</option></select></label><h3>Transformed preview</h3><label class="start-toggle" style="margin:8px 0"><input type="checkbox" id="start-row-scope" checked><span>Replace sensitive values in all selected example rows.</span></label><div class="start-table"><table><thead><tr><th>customer_id</th><th>first_name</th><th>last_name</th><th>email</th></tr></thead><tbody id="start-sample-rows"></tbody></table></div><p class="small muted">Original sensitive values and replacement mappings stay on the device.</p></section><section class="panel"><h2>Approve transformed sample</h2><p class="muted start-card-text">Your explicit approval and a local personal privacy and business confidentiality check are required before any approved sample can be submitted.</p><label class="start-toggle"><input type="checkbox" id="start-approve-sample"><span>I reviewed this transformed sample and approve evaluation.</span></label><label class="start-field" style="margin-top:18px">Illustrative privacy check outcome<select id="start-gate-scenario"><option value="pass">Pass</option><option value="flag">Pass with review flag</option><option value="fail">Fail</option></select></label><div class="actions start-actions"><button class="outline" id="start-skip-sample">Continue schema only</button><button class="primary" id="start-check-sample" disabled>Check privacy</button></div></section></div>`,
    );
    function updateRows() {
      const columns = [...app.querySelectorAll('[data-sensitive]:checked')].map(
        (input) => input.dataset.sensitive,
      );
      const all = app.querySelector('#start-row-scope').checked;
      const general = app.querySelector('#start-replacement-rule').selectedIndex === 1;
      const examples = [
        ['Ari', 'Bell', 'ari@example.com'],
        ['Maya', 'Chen', 'maya@example.com'],
        ['Noah', 'Reed', 'noah@example.com'],
      ];
      app.querySelector('#start-gate-scenario').disabled = !all || columns.length !== sensitivity.length;
      if (!all || columns.length !== sensitivity.length)
        app.querySelector('#start-gate-scenario').value = 'fail';
      app.querySelector('#start-sample-rows').innerHTML = examples
        .map(([first, last, email], index) => {
          const replace = all || index === 0;
          return (
            '<tr><td>' +
            (replace && columns.includes('Customer ID') ? 1042 + index : 8001 + index) +
            '</td><td>' +
            (replace && columns.includes('Customer name')
              ? general
                ? 'Generalized'
                : first
              : 'Example ' + (index + 1)) +
            '</td><td>' +
            (replace && columns.includes('Customer name') ? (general ? 'Generalized' : last) : 'Original') +
            '</td><td>' +
            (replace && columns.includes('Email')
              ? general
                ? 'generalized@example.com'
                : email
              : 'source' + (index + 1) + '@example.com') +
            '</td></tr>'
          );
        })
        .join('');
    }
    updateRows();
    app.querySelectorAll('[data-sensitive],#start-row-scope,#start-replacement-rule').forEach((input) =>
      input.addEventListener('change', () => {
        updateRows();
        app.querySelector('#start-approve-sample').checked = false;
        app.querySelector('#start-check-sample').disabled = true;
      }),
    );
    const approve = app.querySelector('#start-approve-sample');
    const next = app.querySelector('#start-check-sample');
    approve.addEventListener('change', () => (next.disabled = !approve.checked));
    next.addEventListener('click', () => {
      gateApproved = approve.checked;
      gateResult = app.querySelector('#start-gate-scenario').value;
      if (
        !app.querySelector('#start-row-scope').checked ||
        app.querySelector('[data-sensitive]:not(:checked)')
      )
        gateResult = 'fail';
      go('start/gate-' + gateResult);
    });
    app.querySelector('#start-skip-sample').addEventListener('click', () => {
      sampleMode = false;
      if (calibration) {
        state.syntheticReplacement = false;
        save();
      }
      go(calibration ? 'editor/4' : 'start/import');
    });
  }
  function gate(result) {
    gateResult = result;
    const passed = result !== 'fail';
    const label = result === 'flag' ? 'Pass with review flag' : passed ? 'Pass' : 'Fail';
    mount(
      heading(
        'Local privacy check',
        'Illustrative evaluation of personal privacy and business confidentiality before approved sample submission.',
        'start/sample',
      ) +
        `<div class="start-columns"><section class="panel"><div class="start-stepper"><span>Schema</span><span>Local sample review</span><strong>Privacy check</strong><span>Profile</span></div><h2>Check result <span class="badge ${passed ? 'success' : 'error'}">${label}</span></h2><div class="start-list"><div class="notice ${passed ? 'success' : 'error'}"><strong>Personal privacy</strong><p>${passed ? 'Transformed fixture fields passed the simulated check.' : 'A potentially identifying value needs correction.'}</p></div><div class="notice ${result === 'flag' ? 'warning' : passed ? 'success' : 'error'}"><strong>Business confidentiality</strong><p>${result === 'flag' ? 'Potentially sensitive derived finding requires additional human scrutiny.' : passed ? 'No fixture finding flagged.' : 'Submission and contribution are blocked.'}</p></div></div><p class="muted">Original values and replacement mappings stay local. Unsafe derived findings are omitted or generalized, and transient transformed samples are discarded after profiling.</p></section><section class="panel"><h2>${passed ? 'Continue to profile review' : 'Correct the sample'}</h2><p class="muted start-card-text">${passed ? 'Review the derived profile independently before using it. Any generalized shared Library contribution requires human approval.' : 'No row data leaves the device. Correct the local replacement or continue with reviewed schema only.'}</p>${passed ? '<label class="start-toggle"><input id="start-gate-approval" type="checkbox" ' + (gateApproved ? 'checked' : '') + '><span>Reviewed and approved transformed sample.</span></label>' : ''}<div class="actions start-actions"><button class="outline" id="start-schema-only">Continue schema only</button><button class="primary" id="start-gate-next">${passed ? 'Review derived profile' : 'Correct local sample'}</button></div></section></div>`,
    );
    const next = app.querySelector('#start-gate-next');
    if (passed) {
      const approve = app.querySelector('#start-gate-approval');
      next.disabled = !approve.checked;
      approve.addEventListener('change', () => (next.disabled = !approve.checked));
    }
    next.addEventListener('click', () => go(passed ? 'start/profile' : 'start/sample'));
    app.querySelector('#start-schema-only').addEventListener('click', () => {
      sampleMode = false;
      if (calibration) {
        state.syntheticReplacement = false;
        save();
      }
      go(calibration ? 'editor/4' : 'start/import');
    });
  }
  function profile() {
    const prior = calibration ? state.profile : null;
    const version = (prior?.version || 0) + 1;
    mount(
      heading(
        'Review derived profile',
        'Decide whether this optional evidence should inform the configuration.',
        'start/gate-' + gateResult,
      ) +
        `<div class="start-columns"><section class="panel"><div class="start-stepper"><span>Schema</span><span>Local sample review</span><span>Privacy check</span><strong>Profile</strong></div><h2>Profile findings</h2><p class="muted">Source · Retail sample, Customers and Orders. Customer rules take priority.</p><div class="start-profile-grid"><section><h3>Prior approved profile</h3><p>${prior ? 'Version ' + esc(prior.version) + ' · ' + esc(prior.summary || 'Approved findings') : 'No approved profile'}</p></section><section><h3>Proposed profile v${version}</h3><p>Repeat orders observed in the illustrative sample. Use a moderate repeat-purchase frequency.</p><p>Seasonal evidence is sparse. Keep existing scenario rules.</p></section></div><div class="notice warning">No rule will be replaced automatically. Earlier approved profiles remain available.</div></section><section class="panel"><h2>Profile approval</h2><p class="muted start-card-text">Profile evaluation and potential generalized Library contributions are governed independently. Human verifiers make the final publication decision. Rejected contribution content is discarded.</p><div class="actions start-actions"><button class="outline" id="start-profile-reject">Reject profile</button><button class="primary" id="start-profile-approve">Approve profile v${version}</button></div></section></div>`,
    );
    function returnPath() {
      go(calibration ? 'editor/4' : 'start/import-name');
    }
    app.querySelector('#start-profile-reject').addEventListener('click', () => {
      pendingProfile = undefined;
      toast('Profile rejected. Previous approved profile retained.');
      returnPath();
    });
    app.querySelector('#start-profile-approve').addEventListener('click', () => {
      const approved = { version, summary: 'Moderate repeat-purchase frequency; seasonal evidence sparse.' };
      if (calibration) {
        state.syntheticReplacement = true;
        state.profileVersions = [
          ...(state.profileVersions || []),
          ...(prior && !(state.profileVersions || []).some((item) => item.version === prior.version)
            ? [prior]
            : []),
          approved,
        ];
        state.profile = approved;
        save();
      } else {
        pendingProfile = approved;
      }
      toast('Profile approved.');
      returnPath();
    });
  }
  function importName() {
    mount(
      heading(
        'Save imported configuration',
        'Save the reviewed schema as an editable Draft.',
        'start/import',
      ) +
        `<section class="panel" style="max-width:650px">${nameFields()}<div class="actions start-actions"><button class="primary" id="start-import-create">Create Draft</button></div></section>`,
    );
    app
      .querySelector('#start-import-create')
      .addEventListener('click', () => finish('import', ['Customers', 'Orders', 'Items']));
  }
  window.renderStart = function (step) {
    switch (step) {
      case 'template':
        return template();
      case 'scratch':
        return scratch();
      case 'import':
        return schema(false);
      case 'calibrate':
        return schema(true);
      case 'sample':
        return sample();
      case 'gate-pass':
        return gate('pass');
      case 'gate-flag':
        return gate('flag');
      case 'gate-fail':
        return gate('fail');
      case 'profile':
        return profile();
      case 'import-name':
        return importName();
      default:
        return choose();
    }
  };
})();
