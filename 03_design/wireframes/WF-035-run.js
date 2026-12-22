(() => {
  const style = document.createElement('style');
  style.textContent = `
.r035{max-width:1060px;margin:auto}.r035 .rhead{margin-bottom:22px}.r035 .rhead p{margin-top:6px}.r035 .rgrid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(260px,1fr);gap:18px;align-items:start}.r035 .rline{display:grid;grid-template-columns:145px 1fr auto;gap:14px;padding:14px 0;border-bottom:1px solid var(--line);align-items:start}.r035 .rline:last-child{border:0}.r035 .rline strong{font-size:13px}.r035 .rline p{font-size:13px}.r035 .rfoot{margin-top:22px}.r035 .rchecks{display:grid;gap:12px}.r035 .rcheck{display:flex;gap:8px;align-items:center;font-size:13px}.r035 .rcheck svg{color:#267348}.r035 .rtable{padding:0;overflow:auto}.r035 .rtable td,.r035 .rtable th{padding:10px 14px}.r035 .rshort{display:grid;grid-template-columns:1fr 1fr;gap:12px}.r035 .roptions{display:flex;flex-wrap:wrap;gap:14px}.r035 .roptions label{display:flex;align-items:center;gap:7px}.r035 .rnum{font-size:30px;font-weight:600;letter-spacing:-.5px}.r035 .rbar{height:9px;background:#e9ebef;border-radius:8px;overflow:hidden}.r035 .rbar span{display:block;height:100%;background:var(--navy);border-radius:8px}.r035 .rstages{display:flex;gap:6px;margin:16px 0;flex-wrap:wrap}.r035 .rstages span{flex:1 1 110px;border:1px solid var(--line);padding:10px;border-radius:8px;font-size:12px}.r035 .rstages .active{border-color:var(--navy);background:#edf0f9;font-weight:600}.r035 .rscenario{padding-top:12px;border-top:1px solid var(--line)}.r035 details summary{cursor:pointer;font-size:13px;color:#555b65}.r035 .rcompact{padding:16px}.r035 .rmeta{display:grid;grid-template-columns:110px 1fr;gap:8px;font-size:13px}.r035 .rmeta dt{color:var(--secondary)}.r035 .rmeta dd{margin:0;font-weight:550}.r035 .rzip{padding:14px;background:#f6f7fa;border-radius:8px}.r035 .rhead .actions{align-self:start}.r035 fieldset{border:0;padding:0;margin:0;min-width:0}.r035 legend{font-weight:550;margin-bottom:8px}
`;
  document.head.append(style);
  let names = ['Customers', 'Orders', 'Items'];
  const defaults = [10000, 30000, 60000],
    formats = ['CSV', 'SQL', 'Excel', 'JSON'];
  let memory = {},
    serial = 1048;
  try {
    const stored = JSON.parse(example ? null : sessionStorage.getItem(storageKey + '.runs'));
    if (stored) {
      memory = stored.memory;
      serial = stored.serial;
    }
  } catch {}
  function persist() {
    try {
      sessionStorage.setItem(storageKey + '.runs', JSON.stringify({ memory, serial }));
    } catch {}
  }
  const key = () => state.id + '-' + state.version;
  const activePhases = [
    'queued',
    'running',
    'clarify',
    'revised',
    'retry',
    'validating',
    'repairing',
    'unknown',
  ];
  const terminalPhases = [
    'failed',
    'cancelled',
    'interrupted',
    'results',
    'retrieved',
    'packaging-failed',
    'packaging',
    'check-failed',
    'denied',
  ];
  function syncRunEvent(e) {
    state.active = activePhases.includes(e.phase);
    if (typeof syncEvent === 'function') syncEvent(e);
    save();
    persist();
  }
  const fresh = () => ({
    names: [...names],
    selected: names.map(() => true),
    counts: names.map((n, i) => defaults[['Customers', 'Orders', 'Items'].indexOf(n)] || 1000),
    formats: [formats.includes(state.format) ? state.format : 'CSV'],
    purpose: 'Full dataset',
    scenario: state.editor?.behavior?.scenario || 'Baseline',
    start: '2026-01',
    end: '2026-12',
    seed: state.seed ?? 42,
    preflight: false,
    condition: 'pass',
  });
  function current() {
    return memory[key()] || (memory[key()] = { settings: fresh(), events: [] });
  }
  const fmt = (n) => Number(n).toLocaleString('en-US');
  const total = (q) => q.counts.reduce((n, v, i) => n + (q.resolved[i] ? v : 0), 0);
  const dependencies = () =>
    state.editor?.relationships?.map((r) => [r.from.split('.')[0], r.to.split('.')[0]]) || [
      ['Customers', 'Orders'],
      ['Orders', 'Items'],
    ];
  const resolve = (q) => {
    const resolved = [...q.selected];
    for (let pass = 0; pass < names.length; pass++) {
      for (const [parent, child] of dependencies()) {
        let a = names.indexOf(parent),
          b = names.indexOf(child);
        if (a >= 0 && b >= 0 && resolved[b]) resolved[a] = true;
      }
    }
    return { ...JSON.parse(JSON.stringify(q)), resolved };
  };
  const button = (id, label, kind = 'outline', disabled = false) =>
    `<button id="${id}" class="${kind}" ${disabled ? 'disabled' : ''}>${label}</button>`;
  const on = (id, fn) => {
    const element = document.getElementById(id);
    if (element) element.onclick = fn;
  };
  const badge = (label, kind = '') => `<span class="badge ${kind}">${label}</span>`;
  const rule = () => {
    if (Array.isArray(state.editor?.rules)) {
      return (
        state.editor.rules
          .map((r) =>
            r.kind === 'Minimum subtotal'
              ? esc(r.target) +
                ' · ' +
                esc(r.value) +
                '% discount when subtotal is at least $' +
                esc(r.minimum)
              : r.kind === 'Flat discount'
                ? esc(r.target) + ' · ' + esc(r.value) + '% discount on every order'
                : esc(r.kind) + ' · ' + esc(r.target),
          )
          .join(' · ') || 'No additional data rules.'
      );
    }
    if (state.name !== 'Retail Orders') return 'No additional data rules.';
    return state.threshold ? '10% discount when subtotal is at least $100' : '10% discount on every order';
  };
  const shell = (title, desc, body, extra = '') => {
    app.innerHTML = `<section class="r035"><div class="between rhead"><div><button class="link" onclick="go('versions')">${icon('back')} Versions</button><h1>${title}</h1><p>${desc}</p></div><div class="actions">${badge((state.ready ? 'Ready' : 'Draft') + ' v' + state.version, state.ready ? 'success' : '')}${extra}</div></div>${body}</section>`;
  };
  const metadata = (e, q) =>
    `<dl class="rmeta"><dt>Workspace</dt><dd>Personal</dd><dt>Configuration</dt><dd>${esc(e?.configuration || state.name)} · v${e?.version || state.version}</dd>${e ? `<dt>Request</dt><dd>${e.request}</dd><dt>Event</dt><dd>${e.id}</dd>` : ''}<dt>Purpose</dt><dd>${esc(q.purpose)}</dd><dt>Scenario</dt><dd>${esc(q.scenario)}</dd><dt>Period</dt><dd>${esc(q.start)} – ${esc(q.end)}</dd><dt>Seed</dt><dd>${esc(q.seed)}</dd><dt>Formats</dt><dd>${q.formats.join(', ')}</dd></dl>`;
  const summary = () => [
    [
      'Structure',
      Array.isArray(state.editor?.tables)
        ? state.editor.tables.map((t) => esc(t.name) + ' (' + t.fields.length + ' fields)').join(', ') ||
          'No tables defined'
        : state.name === 'Retail Orders'
          ? 'Customers, Orders and Items'
          : 'No tables defined',
    ],
    [
      'Relationships',
      state.editor?.relationships?.length != null
        ? state.editor.relationships.length + ' defined relationships'
        : state.name === 'Retail Orders'
          ? 'Customers → Orders → Items · one-to-many'
          : 'No relationships defined',
    ],
    ['Data Rules', rule()],
    [
      'Distributions & Behavior',
      esc(state.editor?.behavior?.scenario || 'Baseline') +
        ' · ' +
        esc(state.editor?.behavior?.pattern || 'linked retail order activity'),
    ],
    ['Generation Preferences', `${esc(state.format || 'CSV')} · Seed ${esc(state.seed ?? 42)}`],
  ];
  function confirmation(title, description, label, fn, danger = false) {
    const d = modal(
      title,
      `<p>${description}</p><div class="actions" style="margin-top:24px">${button('rkeep', danger ? 'Keep running' : 'Cancel')}${button('rconfirm', label, danger ? 'danger' : 'primary')}</div>`,
    );
    on('rkeep', closeModal);
    on('rconfirm', () => {
      closeModal();
      fn();
    });
    d?.querySelector('#rkeep')?.focus();
  }
  function review() {
    const raw = state.editorBlockers || [];
    const blockers = Array.isArray(raw) ? raw.filter(Boolean) : Object.values(raw).flat().filter(Boolean);
    if (!state.ready && !state.editor && state.startMode === 'manual')
      blockers.push({ step: 1, message: 'Define and save at least one table.' });
    if (!state.ready && !state.editor && state.name !== 'Retail Orders')
      blockers.push({ step: 1, message: 'Define the structure and save the Draft before approval.' });
    if (state.editorSaveFailure)
      blockers.push({
        step: state.step || 5,
        message:
          'Resolve the saved revision ' +
          (state.editorSaveFailure === 'conflict' ? 'conflict' : 'failure') +
          ' before approval.',
      });
    const r = current();
    shell(
      'Review &amp; Generate Data',
      `${esc(state.name)} · Review the five configuration components before approving this version.`,
      `<div class="rgrid"><section class="panel stack"><h2>Configuration summary</h2><div>${summary()
        .map(
          ([a, b], i) =>
            `<div class="rline"><strong>${a}</strong><p>${b}</p>${button('edit' + i, state.ready ? 'Inspect' : 'Edit', 'link')}</div>`,
        )
        .join(
          '',
        )}</div><div class="notice">${state.ready ? 'This approved version is immutable. Edit as a new Draft from Versions.' : 'Approval freezes this version. Generation is authorized separately after run preflight.'}</div></section><aside class="stack"><section class="panel stack"><h2>Review checks</h2>${blockers.length ? `<div class="notice error" role="alert">${blockers.length} blocking issue(s) must be resolved.</div>${blockers.map((b, i) => `<button id="rblock${i}" class="link">${esc(typeof b === 'string' ? b : b.message || b.label || 'Correct editor issue')}</button>`).join('')}` : `<div class="rchecks">${['Structure and keys', 'Relationships', 'Data rules', 'Generation preferences'].map((x) => `<div class="rcheck">${icon('check')}${x}</div>`).join('')}</div>`}<p class="small">Preview is illustrative and does not establish full Check-All acceptance.</p>${state.preview ? `<div class="notice">Current-revision illustrative preview is available in Steps 4–5. Review settings before approval.</div>` : ''}</section><section class="panel stack"><h2>${state.ready ? 'Version approved' : 'Approve configuration'}</h2><p>${state.ready ? 'Choose settings for one independent run.' : 'Confirm that the saved Draft is ready for use.'}</p>${button('rapprove', state.ready ? 'Run settings' : 'Approve configuration', 'primary', blockers.length > 0)}${state.ready ? '' : '<details><summary>Approval recovery examples</summary><label>Example outcome<select id="approvalOutcome"><option value="pass">Approve saved revision</option><option value="stale">Revision changed</option><option value="fail">Approval response uncertain</option></select></label></details>'}</section></aside></div><div class="actions rfoot">${button('rback', 'Back to preferences')}${button('rgen', 'Generate Data', 'primary', true)}</div>`,
    );
    summary().forEach((_, i) => on('edit' + i, () => go('editor/' + (i + 1))));
    blockers.forEach((b, i) => on('rblock' + i, () => go('editor/' + (Number(b.step) || 3))));
    on('rback', () => go('editor/5'));
    on('rapprove', () => {
      if (state.ready) return go('run/settings');
      confirmation(
        'Approve configuration?',
        `Approve ${esc(state.name)} v${state.version} as an immutable Ready version.`,
        'Approve configuration',
        () => {
          const outcome = document.getElementById('approvalOutcome')?.value;
          if (outcome === 'stale' || outcome === 'fail') {
            toast(
              outcome === 'stale'
                ? 'Saved revision changed. Review and approve the current revision.'
                : 'Approval outcome uncertain. Verify the saved version before retrying.',
            );
            return go('versions');
          }
          approveVersion();
          if (state.ready) {
            r.settings = fresh();
            persist();
            go('run/settings');
            toast('Configuration approved.');
          } else toast('Approval could not be confirmed. Review the saved revision.');
        },
      );
    });
  }
  function settings() {
    if (!state.ready) return review();
    const r = current(),
      q = r.settings;
    if (JSON.stringify(q.names) !== JSON.stringify(names)) {
      r.settings = fresh();
      return settings();
    }
    shell(
      'Run settings',
      `${esc(state.name)} · Ready v${state.version} · Settings for this request.`,
      `<div class="rgrid"><section class="panel stack"><div class="between"><h2>Tables and row counts</h2>${button('rask', '✧ Ask dave', 'link')}</div><table aria-label="Choose tables and row counts"><thead><tr><th>Include</th><th>Table</th><th>Requested rows</th></tr></thead><tbody>${names.map((n, i) => `<tr><td><input id="sel${i}" aria-label="Include ${esc(n)}" type="checkbox" ${q.selected[i] ? 'checked' : ''}></td><td><strong>${esc(n)}</strong></td><td><input id="count${i}" aria-label="${esc(n)} rows" type="number" min="1" max="1000000" step="1" value="${esc(q.counts[i])}"></td></tr>`).join('')}</tbody></table><p class="small muted">Required parent tables are included in the resolved request automatically. Review their counts before authorization.</p><div class="rshort"><label>Purpose<select id="purpose">${['Full dataset', 'Sample / test'].map((v) => `<option ${q.purpose === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label>Scenario<select id="scenario">${['Baseline', 'Holiday demand', 'Returns spike'].map((v) => `<option ${q.scenario === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label>Start month<input id="start" type="month" value="${esc(q.start)}"></label><label>End month<input id="end" type="month" value="${esc(q.end)}"></label><label>Seed<input id="seed" type="number" min="0" step="1" value="${esc(q.seed)}"></label></div><fieldset><legend>Output formats</legend><div class="roptions">${formats.map((v) => `<label><input type="checkbox" data-format="${v}" ${q.formats.includes(v) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset></section><aside class="stack"><section class="panel stack"><h2>Approved configuration</h2>${metadata(null, q)}<div class="notice">${rule()}</div><p class="small">Saved defaults · ${esc(state.format || 'CSV')} · Seed ${esc(state.seed ?? 42)}</p></section><section class="panel stack"><h2>Preflight checks</h2><p>Verify exact selections, dependency closure, storage and credits before authorizing the request.</p><details class="rscenario"><summary>Preview preflight outcomes</summary><label style="margin-top:10px">Example outcome<select id="condition">${[
        ['pass', 'Feasible'],
        ['capacity', 'Storage limit reached'],
        ['credits', 'Insufficient credits'],
        ['stale', 'Request changed before submission'],
        ['uncertain', 'Connection interrupted on submission'],
      ]
        .map(([v, l]) => `<option value="${v}" ${q.condition === v ? 'selected' : ''}>${l}</option>`)
        .join(
          '',
        )}</select></label></details></section></aside></div><div class="actions rfoot">${button('rback', 'Configuration summary')}${button('rcheck', 'Run preflight', 'primary')}</div>`,
    );
    const update = () => {
      q.selected = names.map((_, i) => document.getElementById('sel' + i).checked);
      q.counts = names.map((_, i) => Number(document.getElementById('count' + i).value));
      q.formats = [...app.querySelectorAll('[data-format]:checked')].map((el) => el.dataset.format);
      for (const n of ['purpose', 'scenario', 'start', 'end', 'seed', 'condition'])
        q[n] = document.getElementById(n).value;
      q.preflight = false;
      persist();
    };
    app.querySelectorAll('input,select').forEach((el) => (el.onchange = update));
    on('rback', () => {
      update();
      go('run/review');
    });
    on('rcheck', () => {
      update();
      go('run/preflight');
    });
    on('rask', () => {
      const d = modal(
        'Ask dave · Run settings',
        `<p>${
          dependencies()
            .map(([a, b]) => esc(b) + ' requires ' + esc(a))
            .join('. ') || 'No required parent tables are defined'
        }. Resolved parent tables retain the specified row counts.</p><div class="notice" style="margin-top:16px">Proposed sample counts · ${names.map((n, i) => fmt([100, 300, 600][i] || 100) + ' ' + esc(n)).join(', ')}. Current counts · ${q.counts.map(fmt).join(', ')}.</div><div class="actions" style="margin-top:18px">${button('rreject', 'Reject')}${button('rrevise', 'Revise')}${button('rapply', 'Apply', 'primary')}</div>`,
      );
      on('rreject', closeModal);
      on('rrevise', closeModal);
      on('rapply', () => {
        q.counts = names.map((n, i) => [100, 300, 600][i] || 100);
        q.purpose = 'Sample / test';
        q.preflight = false;
        persist();
        closeModal();
        settings();
      });
      d?.querySelector('#rreject')?.focus();
    });
  }
  function preflight() {
    if (!state.ready) return review();
    const r = current(),
      q = resolve(r.settings);
    const issues = [];

    if (!q.selected.some(Boolean)) issues.push('Select at least one table.');
    if (q.counts.some((v, i) => q.resolved[i] && (!Number.isInteger(v) || v < 1 || v > 1000000)))
      issues.push(
        'Each included table needs a whole row count between 1 and 1,000,000 (illustrative fixture limit).',
      );
    if (!q.formats.length) issues.push('Select at least one output format.');
    if (!q.start || !q.end || q.start > q.end) issues.push('Choose a valid period.');
    if (q.seed === '' || !Number.isInteger(Number(q.seed)) || Number(q.seed) < 0)
      issues.push('Choose a nonnegative integer seed.');
    if (r.events.some((e) => activePhases.includes(e.phase)))
      issues.push(
        'An existing submission is active or unresolved. Reconcile the current event before authorizing another.',
      );
    if (q.condition === 'capacity')
      issues.push('Storage capacity is insufficient for this resolved request.');
    if (q.condition === 'credits')
      issues.push('Available generation credits cannot cover this resolved request.');
    r.settings.preflight = !issues.length;
    persist();
    shell(
      'Resolved request',
      `${esc(state.name)} · Ready v${state.version} · Review exactly what will be generated.`,
      `<div class="rgrid"><section class="panel stack"><h2>Tables and dependencies</h2><table><thead><tr><th>Table</th><th>Scope</th><th>Resolved rows</th></tr></thead><tbody>${names
        .map(
          (n, i) =>
            `<tr><td>${esc(n)}</td><td>${
              q.selected[i]
                ? 'Requested'
                : q.resolved[i]
                  ? 'Required by ' +
                    dependencies()
                      .filter(([parent, child]) => parent === n && q.resolved[names.indexOf(child)])
                      .map(([, child]) => esc(child))
                      .join(', ')
                  : 'Excluded'
            }</td><td>${q.resolved[i] ? fmt(q.counts[i]) : '—'}</td></tr>`,
        )
        .join(
          '',
        )}</tbody></table><div class="between"><strong>Total rows</strong><strong class="rnum">${fmt(total(q))}</strong></div><div class="notice">${
        dependencies()
          .map(([a, b]) => esc(a) + ' supports ' + esc(b))
          .join('. ') || 'No parent dependencies defined'
      }. Included dependencies are shown above.</div><h2>Request settings</h2>${metadata(null, q)}</section><aside class="stack"><section class="panel stack"><h2>Preflight</h2>${issues.length ? `<div class="notice error" role="alert">Preflight blocked</div><ul>${issues.map((i) => `<li>${i}</li>`).join('')}</ul>` : `<div class="notice success" role="status">${icon('check')} Preflight passed</div><div class="rchecks">${['Ready configuration', 'Dependencies resolved', 'Storage capacity available', 'Credits available', 'Workspace scope verified'].map((x) => `<div class="rcheck">${icon('check')}${x}</div>`).join('')}</div>`}<p class="small">Checks and allowance are simulated in this wireframe.</p></section><section class="panel stack"><h2>Authorize one run</h2><p>Generate Data authorizes this resolved request, including required dependencies. Your saved version defaults stay the same.</p>${button('rsubmit', 'Generate Data', 'primary', !!issues.length)}</section></aside></div><div class="actions rfoot">${button('rback', 'Edit settings')} ${r.events.some((e) => activePhases.includes(e.phase)) ? button('ractive', 'Open current event', 'primary') : ''}</div>`,
    );
    on('rback', () => {
      r.settings.preflight = false;
      persist();
      go('run/settings');
    });
    on('ractive', () => go('run/progress'));
    on('rsubmit', () => {
      if (!r.settings.preflight) return;
      document.getElementById('rsubmit').disabled = true;
      r.settings.preflight = false;
      persist();
      if (q.condition === 'stale') {
        r.settings.condition = 'pass';
        persist();
        toast('Request freshness changed. Run preflight again.');
        return go('run/settings');
      }
      if (r.events.some((e) => !terminalPhases.includes(e.phase))) return go('run/progress');
      const n = ++serial;
      const e = {
        configuration: state.name,
        version: state.version,
        rule: rule(),
        id: 'GEN-' + n,
        request: 'REQ-' + n,
        dataset: 'DS-' + n,
        q,
        phase: q.condition === 'uncertain' ? 'unknown' : 'queued',
        attempt: 0,
        prior: r.events.at(-1)?.id,
        created: new Date().toLocaleString(),
      };
      r.events.push(e);
      syncRunEvent(e);
      go('run/' + (e.phase === 'unknown' ? 'unknown' : 'progress'));
    });
  }
  function run() {
    const r = current(),
      e = r.events.at(-1);
    if (!state.ready || !e) {
      toast('Authorize a resolved request first.');
      return review();
    }
    const q = e.q,
      phase = e.phase;
    names = q.names || names;
    if (phase === 'denied') {
      app.innerHTML =
        '<section class="panel stack"><h1>Access unavailable</h1><p role="alert">Your authorization to the result changed. Protected result information and download controls have been cleared.</p><div><button onclick="go(\'list\')">Return to configurations</button></div></section>';
      return;
    }
    if (phase === 'interrupted' && e.interruption) {
      app.innerHTML =
        '<section class="panel stack"><h1>' +
        (e.interruption === 'signout' ? 'Signed out' : 'Browser close confirmed') +
        '</h1><p role="status">' +
        (e.interruption === 'signout'
          ? 'Your run was stopped before the simulated sign-out.'
          : 'Your run was stopped before the simulated browser close.') +
        ' No partial output is available. Reopening the saved configuration requires a fresh run approval.</p><div><button onclick="go(\'list\')">Return to demo configurations</button></div><p class="small muted">Illustrative session outcome. No real sign-out or browser window close occurred.</p></section>';
      return;
    }

    const transition = (next) => {
      e.phase = next;
      syncRunEvent(e);
      go(
        'run/' +
          (next === 'running' || next === 'queued' || next === 'validating' || next === 'repairing'
            ? 'progress'
            : next),
      );
    };
    const active = activePhases.includes(phase) && phase !== 'unknown';
    const finished = ['packaging', 'packaging-failed', 'results', 'retrieved'].includes(phase);
    const rows = q.counts.map((n, i) =>
      !q.resolved[i]
        ? 0
        : finished || ['validating', 'repairing', 'check-failed'].includes(phase)
          ? n
          : phase === 'queued'
            ? 0
            : phase === 'unknown'
              ? 0
              : i === 0
                ? n
                : i === 1
                  ? Math.floor(n * 0.6)
                  : 0,
    );
    const done = rows.reduce((a, b) => a + b, 0),
      requested = total(q),
      pct = requested ? Math.floor((done / requested) * 100) : 0;
    const indeterminate =
      !!e.indeterminate && ['queued', 'running', 'retry', 'validating', 'repairing'].includes(phase);
    const titles = {
      queued: 'Request queued',
      running: 'Generation progress',
      clarify: 'Clarification required',
      revised: 'Review revised request',
      retry: 'Recoverable generation failure',
      validating: 'Check-All in progress',
      repairing: 'Repair and revalidation',
      failed: 'Generation failed',
      'check-failed': 'Check-All failed',
      cancelled: 'Generation cancelled',
      interrupted: 'Generation interrupted',
      unknown: 'Submission status unknown',
      packaging: 'Completion & results',
      'packaging-failed': 'Completion & results',
      results: 'Completion & results',
      retrieved: 'Completion & results',
    };
    const stage = finished
      ? 4
      : phase === 'validating'
        ? 2
        : phase === 'repairing'
          ? 3
          : phase === 'queued'
            ? 0
            : 1;
    const status = {
      queued: 'Queued',
      running: 'In progress',
      clarify: 'Paused',
      revised: 'Paused',
      retry: 'Retry pending',
      validating: 'Validating',
      repairing: 'Repairing',
      failed: 'Failed',
      'check-failed': 'Failed',
      cancelled: 'Cancelled',
      interrupted: 'Interrupted',
      unknown: 'Unknown',
      packaging: 'Packaging pending',
      'packaging-failed': 'Packaging failed',
      results: 'ZIP ready',
      retrieved: 'ZIP ready',
    }[phase];
    let main = '',
      controls = '';
    if (finished) {
      main = `<section class="panel stack"><div class="notice success" role="status">${icon('check')} Independent full Check-All passed · Accepted dataset</div><div class="between"><div><h2>${e.dataset}</h2><p>Completed ${esc(e.completed || e.created)}</p></div><strong class="rnum">${fmt(requested)} rows</strong></div><table><thead><tr><th>Table</th><th>Verified rows</th></tr></thead><tbody>${names.map((n, i) => (q.resolved[i] ? `<tr><td>${esc(n)}</td><td>${fmt(q.counts[i])}</td></tr>` : '')).join('')}</tbody></table><div class="rzip stack"><h3>One ZIP · ${q.formats.join(', ')}</h3>${q.formats.map((f) => `<div>${icon('file')} ${f} files · same accepted dataset</div>`).join('')}<div>${icon('file')} manifest.json</div><p class="small">${phase === 'packaging' ? 'Preparing and verifying package.' : phase === 'packaging-failed' ? 'Package integrity could not be verified. Delivery is blocked.' : 'Package and integrity verified (fixture).'}</p></div>${phase === 'retrieved' ? '<div class="notice success" role="status">Browser handoff simulated. No actual ZIP was transferred.</div>' : ''}<div class="actions">${button('rdownload', 'Download ZIP', 'primary', !['results', 'retrieved'].includes(phase))}</div></section>`;
      controls =
        phase === 'packaging'
          ? button('rnext', 'Finish packaging', 'primary') + button('rpackfail', 'Simulate package failure')
          : phase === 'packaging-failed'
            ? button('rnext', 'Retry packaging', 'primary') + button('rsupport', 'Get support')
            : button('rnew', 'Review & Generate again') +
              button('rhistory', 'Versions & history') +
              button('rintegrity', 'Simulate integrity failure') +
              button('rdenied', 'Simulate access loss');
    } else if (phase === 'unknown') {
      main =
        '<section class="panel stack"><div class="notice warning" role="status">Connection interrupted during request submission.</div><h2>Reconcile request status</h2><p>Check whether the request was accepted before starting another run. Repeated submission is blocked while its status is unknown.</p></section>';
      controls = button('rreconcile', 'Reconcile status', 'primary');
    } else if (['failed', 'cancelled', 'interrupted', 'check-failed'].includes(phase)) {
      main = `<section class="panel stack"><div class="notice error" role="alert">${phase === 'cancelled' ? 'Cancellation confirmed.' : 'This event ended before an accepted dataset was available.'}</div><h2>${phase === 'check-failed' ? 'Validation found unresolved rule violations' : phase === 'failed' ? 'Generation could not continue' : 'Generation stopped'}</h2><p>No partial output is available. The event and approved configuration remain in the version lineage. Start a new linked request with review and explicit authorization.</p></section>`;
      controls = button('rnew', 'Review new attempt', 'primary') + button('rsupport', 'Get support');
    } else if (phase === 'clarify' || phase === 'revised') {
      main = `<section class="panel stack"><div class="notice warning" role="status">${esc(names[1] || names[0])} and dependent tables paused. Eligible independent work can finish safely.</div><h2>${phase === 'clarify' ? 'Confirm the reporting period' : 'Material revision requires approval'}</h2><p>${phase === 'clarify' ? 'Should the affected tables use the reviewed period exactly, or extend through January 2027? The latter affects dependent tables and the resolved request.' : 'Current end month: ' + esc(q.end) + ' · Proposed end month: 2027-01. Counts, formats, seed and rule remain as reviewed.'}</p>${phase === 'clarify' ? button('rclarify', 'Keep approved period', 'primary') + button('rrevise', 'Extend to January 2027') : button('rapproverevision', 'Approve revised request', 'primary') + button('rclarificationback', 'Back to clarification')}<p class="small">The question does not expire automatically.</p></section>`;
    } else {
      main = `<section class="panel stack"><div class="between"><h2>Run progress</h2>${badge(status, 'success')}</div>${indeterminate ? '<div class="notice" role="status">Progress measurement unavailable · processing continues.</div><div class="rbar" role="progressbar" aria-label="Processing, progress unavailable"></div>' : `<div class="between"><div><strong class="rnum">${fmt(done)}</strong> <span class="muted">of ${fmt(requested)} rows produced</span></div><strong>${pct}%</strong></div><div class="rbar" role="progressbar" aria-label="Rows produced" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>`}<div class="rstages">${['Prepare', 'Generate', 'Check-All', 'Repair', 'Package'].map((s, i) => `<span class="${stage === i ? 'active' : ''}">${s}</span>`).join('')}</div><table><thead><tr><th>Table</th><th>Rows produced</th><th>Status</th></tr></thead><tbody>${names.map((n, i) => (q.resolved[i] ? `<tr><td>${esc(n)}</td><td>${indeterminate ? '— / ' + fmt(q.counts[i]) : fmt(rows[i]) + ' / ' + fmt(q.counts[i])}</td><td>${badge(indeterminate ? 'Status unavailable' : rows[i] === q.counts[i] ? 'Completed' : rows[i] ? 'Active' : 'Pending', !indeterminate && rows[i] === q.counts[i] ? 'success' : '')}</td></tr>` : '')).join('')}</tbody></table>${phase === 'retry' ? '<p class="notice warning">A temporary processing interruption occurred. One bounded retry is available under this event and its unchanged request.</p>' : ''}<p class="small">Produced rows are candidate output until independent Check-All acceptance.</p></section>`;
      controls =
        phase === 'queued'
          ? button('rnext', 'Start processing', 'primary')
          : phase === 'running'
            ? button('rnext', 'Continue to validation', 'primary') +
              button('rclarification', 'Clarification…') +
              button('rretry', 'Temporary failure…')
            : phase === 'retry'
              ? button('rnext', 'Retry processing', 'primary', e.attempt >= 1) +
                button('rfail', 'End failed event')
              : phase === 'validating'
                ? button('rnext', 'Check-All passes', 'primary') +
                  button('rrepair', 'Repair candidate') +
                  button('rcheckfail', 'Check-All fails')
                : button('rnext', 'Revalidate', 'primary') + button('rcheckfail', 'Check-All fails');
    }
    shell(
      titles[phase] || 'Generation progress',
      `${esc(state.name)} · Ready v${state.version} · ${e.id}`,
      `<div class="rgrid"><div class="stack">${main}${controls ? `<div class="actions">${controls}</div>` : ''}</div><aside class="stack"><section class="panel stack"><h2>Run details</h2><div role="status">${badge(status, finished && phase !== 'packaging-failed' ? 'success' : phase === 'clarify' ? 'warning' : '')}</div>${metadata(e, q)}${e.prior ? `<p class="small">Linked prior event · ${e.prior}</p>` : ''}<div class="notice">${e.rule || rule()}</div></section>${active ? `<section class="panel stack"><h2>Run controls</h2><p>Keep this run open. Cancellation stops the event and requires fresh authorization for a new attempt.</p>${button('rcancel', 'Cancel generation…', 'outline')}${button('rdisconnect', 'Simulate unexpected disconnect', 'link')}${button('rindeterminate', indeterminate ? 'Restore measured progress' : 'Simulate unavailable progress', 'link')}${button('rsignout', 'Sign out…', 'outline')}${button('rclose', 'Close browser…', 'outline')}</section>` : ''}</aside></div>`,
    );
    on('rdisconnect', () => transition('unknown'));
    on('rindeterminate', () => {
      e.indeterminate = !e.indeterminate;
      syncRunEvent(e);
      run();
    });
    function interrupt(kind) {
      const signOut = kind === 'signout';
      confirmation(
        signOut ? 'Sign out and stop generation?' : 'Close browser and stop generation?',
        signOut
          ? 'Signing out stops this run. You can reopen the saved configuration, but this run cannot resume.'
          : 'Closing this browser stops the run. You can reopen the saved configuration, but this run cannot resume.',
        signOut ? 'Stop run and sign out' : 'Stop run and close browser',
        () => {
          e.interruption = kind;
          transition('interrupted');
        },
        true,
      );
    }
    on('rsignout', () => interrupt('signout'));
    on('rclose', () => interrupt('close'));
    on('rcancel', () =>
      confirmation(
        'Cancel generation?',
        `Stop ${e.id}? A cancelled event cannot resume. Your approved configuration remains available.`,
        'Cancel generation',
        () => transition('cancelled'),
        true,
      ),
    );
    on('rnext', () => {
      if (phase === 'queued' || phase === 'retry') {
        if (phase === 'retry') e.attempt++;
        transition('running');
      } else if (phase === 'running' || phase === 'repairing') transition('validating');
      else if (phase === 'validating') {
        e.completed = new Date().toLocaleString();
        if (typeof syncEvent !== 'function') recordResult({ id: e.dataset, event: e.id, rows: requested });
        transition('packaging');
      } else if (phase === 'packaging') transition('results');
      else if (phase === 'packaging-failed') transition('packaging');
    });
    on('rclarification', () => transition('clarify'));
    on('rclarify', () => transition('running'));
    on('rrevise', () => transition('revised'));
    on('rclarificationback', () => transition('clarify'));
    on('rapproverevision', () =>
      confirmation(
        'Approve revised request?',
        'The revised period was preflight-checked in this example. Approve the exact new end month January 2027.',
        'Approve revised request',
        () => {
          e.revisions = [...(e.revisions || []), { request: e.request, q: JSON.parse(JSON.stringify(e.q)) }];
          e.request = 'REQ-' + e.id.slice(4) + '-R' + e.revisions.length;
          e.q.end = '2027-01';
          transition('running');
        },
      ),
    );
    on('rretry', () => transition(e.attempt >= 1 ? 'failed' : 'retry'));
    on('rfail', () => transition('failed'));
    on('rrepair', () => transition('repairing'));
    on('rcheckfail', () => transition('check-failed'));
    on('rpackfail', () => transition('packaging-failed'));
    on('rreconcile', () => {
      transition('failed');
      toast('Status reconciled: no accepted dataset. A fresh run may be reviewed.');
    });
    on('rnew', () => {
      r.settings = { ...JSON.parse(JSON.stringify(e.q)), preflight: false, condition: 'pass' };
      persist();
      go('run/settings');
    });
    on('rhistory', () => go('versions'));
    on('rsupport', () =>
      modal(
        'Get support',
        `<p>Include reference ${e.id} when requesting help. This wireframe has no support connection.</p>`,
      ),
    );
    on('rdownload', () => {
      transition('retrieved');
      toast('Browser handoff simulated.');
    });
    on('rintegrity', () => transition('packaging-failed'));
    on('rdenied', () => transition('denied'));
  }
  window.demoRun = function (phase) {
    names = state.editor?.tables?.map((t) => t.name) || ['Customers', 'Orders', 'Items'];
    const r = current();
    if (example === 'credits' || example === 'capacity') r.settings.condition = example;
    if (example === 'dependency') r.settings.selected = names.map((_, i) => i === names.length - 1);
    if (['review', 'settings', 'preflight'].includes(phase)) return;
    const q = resolve(fresh());
    if (['results', 'packaging', 'packaging-failed', 'retrieved', 'denied'].includes(phase))
      q.formats = ['CSV', 'JSON'];
    phase = phase === 'progress' ? 'running' : phase;
    const indeterminate = phase === 'indeterminate';
    if (indeterminate) phase = 'running';
    if (![...activePhases, ...terminalPhases].includes(phase)) phase = 'running';
    const e = {
      configuration: state.name,
      version: state.version,
      rule: rule(),
      id: 'GEN-1049',
      request: 'REQ-1049',
      dataset: 'DS-1049',
      q,
      phase,
      attempt: 0,
      prior: 'GEN-1048',
      created: 'Dec 21, 2026, 10:12 AM',
      indeterminate,
    };
    if (phase === 'interrupted') e.interruption = 'close';
    r.events.push(e);
    serial = Math.max(serial, 1049);
    syncRunEvent(e);
  };
  window.renderRun = function (step) {
    names = state.editor?.tables?.map((t) => t.name) || ['Customers', 'Orders', 'Items'];
    if (step === 'review') return review();
    if (step === 'settings') return settings();
    if (step === 'preflight') return preflight();
    return run();
  };
  window.addEventListener('beforeunload', (event) => {
    const r = memory[key()]?.events?.at(-1);
    if (
      r &&
      ['queued', 'running', 'clarify', 'revised', 'retry', 'validating', 'repairing'].includes(r.phase)
    ) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
})();
