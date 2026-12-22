(() => {
  'use strict';
  const publicOrganization = { name: 'Deloitte — XYZ Team', id: 'ORG-X7K2' };
  const secondPublicOrganization = { name: publicOrganization.name, id: 'ORG-X8J4' };
  const publicOrganizations = [publicOrganization, secondPublicOrganization];
  const privateOrganization = { name: 'Deloitte — Audit Tools', id: 'ORG-A4R9' };
  const directStates = new Set();
  let search = { query: '', method: 'name', results: [], searched: false };
  const requests = new Map();
  let creation = { name: '', description: '', step: 'form' };

  state.resetDiscovery = () => {
    requests.clear();
    search = { query: '', method: 'name', results: [], searched: false };
    creation = { name: '', description: '', step: 'form' };
  };

  function bind(id, handler) {
    app.querySelector('#' + id)?.addEventListener('click', handler);
  }

  function button(id, label, primary = false) {
    return '<button type="button" id="' + id + '"' + (primary ? ' class="primary"' : '') + '>' + label + '</button>';
  }

  function view(title, description, body) {
    app.innerHTML = '<section class="narrow037 org-discovery stack" style="max-width:720px;margin:0 auto"><header><h1>' +
      esc(title) + '</h1><p class="muted">' + esc(description) + '</p></header>' + body + '</section>';
  }

  function enterOrganization(organization, role) {
    const existing = state.memberships.find((membership) => membership.id === organization.id);
    if (!existing) state.memberships.push({ ...organization, role });
    switchTo(organization.id);
  }

  function openApprovedRequest(record) {
    enterOrganization(record.organization, 'Member');
  }

  function verifiedSession() {
    if (state.signedIn && state.verified && state.accountType !== 'Individual') return true;
    view('Verify your email', 'A verified organization account is required to find or create an organization.',
      '<section class="panel stack"><p>Sign in with your verified email to continue.</p>' +
      button('org-verify-sign-in', 'Sign in', true) + '</section>');
    bind('org-verify-sign-in', () => go('login'));
    return false;
  }

  function statusNotice(message) {
    return '<div class="notice" role="status">' + esc(message) + '</div>';
  }

  function restricted() {
    view('Find your organization', 'Your organization account is verified. Join an existing team or create your own organization.',
      '<section class="panel stack"><h2>Join an organization</h2><p>Search for an organization that enables discovery, or enter an exact code from your team.</p>' +
      button('org-find', 'Find your organization', true) + '</section>' +
      '<section class="panel stack"><h2>Create an organization</h2><p>Set up a workspace for your team or project and take responsibility for its membership.</p>' +
      button('org-create', 'Create an organization') + '</section>' +
      (state.request && ['Pending','Uncertain','Withdraw race'].includes(state.request.status) ? '<section class="panel stack"><h2>Pending join request</h2><p>' +
        esc(state.request.organization.name) + ' · ' + esc(state.request.organization.id) + '</p>' +
        button('org-current-request', 'View request') + '</section>' : ''));
    bind('org-find', () => go('find'));
    bind('org-create', () => go('create'));
    bind('org-current-request', () => go('request'));
  }

  function find() {
    state.findReturn = state.memberships.length ? 'organizations' : 'restricted';
    const results = search.results;
    const resultMarkup = results.length
      ? results.map((result, index) => {
        const existingMember = state.memberships.some((member) => member.id === result.id);
        const pending = requests.get(result.id);
        const label = existingMember ? 'Already a member' :
          pending && ['Pending', 'Uncertain', 'Withdraw race'].includes(pending.status) ? 'View existing request' : 'Request to join';
        return '<article class="panel stack"><h2>' + esc(result.name) + '</h2><p>Organization ID · ' + esc(result.id) +
          '</p>' + (existingMember ? '<p>Already a member</p>' : button(index === 0 ? 'org-request' : 'org-request-' + index, label, true)) + '</article>';
      }).join('')
      : search.searched ? '<section class="panel stack"><h2>No matching organization</h2><p>Check your spelling or ask your organization for its exact code.</p></section>' : '';
    view('Find your organization', 'An organization code locates a team. Joining requires an accepted invitation or approved request.',
      '<form id="org-search-form" class="panel stack"><label for="org-method">Search by</label>' +
      '<select id="org-method"><option value="name"' + (search.method === 'name' ? ' selected' : '') + '>Organization name</option><option value="code"' +
      (search.method === 'code' ? ' selected' : '') + '>Exact organization code</option></select>' +
      '<label for="org-query">Organization name or code (required)</label><input id="org-query" type="search" required value="' +
      esc(search.query) + '" placeholder="e.g. Deloitte or ORG-X7K2"><p class="small">Name search includes only organizations whose Owner enables it.</p>' +
      '<p id="org-search-status" role="status"></p><div class="actions">' + button('org-find-back', 'Back') +
      '<button class="primary" type="submit">Search</button></div></form><div id="org-results" class="stack" aria-live="polite">' +
      resultMarkup + '</div>');
    const form = app.querySelector('#org-search-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const method = app.querySelector('#org-method').value;
      const query = app.querySelector('#org-query').value.trim();
      if (!query) {
        app.querySelector('#org-query').focus();
        return;
      }
      const term = query.toLowerCase();
      const matched = method === 'code'
        ? [...publicOrganizations, privateOrganization].filter((item) => item.id.toLowerCase() === term)
        : publicOrganizations.filter((item) => item.name.toLowerCase().includes(term));
      search = { query, method, results: matched, searched: true };
      find();
      app.querySelector('#org-query').focus();
      app.querySelector('#org-search-status').textContent = matched.length
        ? matched.length + ' matching organization' + (matched.length === 1 ? '.' : 's. Check each organization ID.')
        : 'No matching organization.';
    });
    bind('org-find-back', () => go(state.findReturn));
    results.forEach((result, index) => bind(index === 0 ? 'org-request' : 'org-request-' + index, () => {
      if (state.memberships.some((member) => member.id === result.id)) return;
      if (state.request?.organization.id === result.id) requests.set(result.id, state.request);
      state.request = requests.get(result.id) || {
        organization: { ...result }, reason: '', status: 'Review'
      };
      requests.set(result.id, state.request);
      go('request');
    }));
    if (state.scenario === 'find-loading' && !directStates.has('find-loading-announced')) {
      directStates.add('find-loading-announced');
      app.querySelector('#org-search-status').textContent = 'Searching organizations…';
      const submit = form.querySelector('[type=submit]');
      submit.disabled = true;
      setTimeout(() => {
        if (!form.isConnected) return;
        search = { query: 'Deloitte', method: 'name', results: publicOrganizations, searched: true };
        find();
        app.querySelector('#org-search-status').textContent = '2 matching organizations. Check each organization ID.';
      }, 900);
    }
  }

  function request() {
    const record = state.request;
    if (!record) {
      go('find');
      return;
    }
    const identity = '<dl><dt>Organization</dt><dd>' + esc(record.organization.name) + '</dd><dt>Organization ID</dt><dd>' +
      esc(record.organization.id) + '</dd><dt>Applicant</dt><dd>' + esc(state.name) + '</dd><dt>Verified email</dt><dd>' +
      esc(state.email) + '</dd></dl>';
    if (['Uncertain', 'Withdraw race'].includes(record.status)) {
      const race = record.status === 'Withdraw race';
      view('Check membership request', 'Confirm the original outcome before taking another action.',
        '<section class="panel stack">' + identity +
        statusNotice(race ? 'Your withdrawal and the reviewer’s approval occurred concurrently. Check which outcome was confirmed.' :
          'The request submission outcome is uncertain. Check the original attempt before retrying.') +
        '<div class="actions">' + button('org-check-request', 'Check request status', true) + '</div></section>');
      bind('org-check-request', () => {
        if (race) {
          record.status = 'Approved';
          if (!state.memberships.some((member) => member.id === record.organization.id)) {
            state.memberships.push({ ...record.organization, role: 'Member' });
          }
        } else {
          record.status = 'Pending';
        }
        request();
        app.querySelector('#org-request-status').focus();
      });
      return;
    }
    if (record.status !== 'Approved' && state.memberships.some((member) => member.id === record.organization.id)) {
      record.status = 'Approved';
      request();
      return;
    }
    if (record.status === 'Review') {
      view('Review join request', 'Your name, verified email and optional reason will be visible to the organization Owner and Administrators reviewing admission.',
        '<section class="panel stack">' + identity + '<form id="org-join-form" class="stack"><label for="org-reason">Reason for joining (optional)</label>' +
        '<textarea id="org-reason" rows="3" maxlength="300">' + esc(record.reason) + '</textarea><p>Approval grants standard Member access. Site access and spending authority are separate.</p>' +
        '<div class="actions">' + button('org-request-back', 'Cancel') + '<button type="submit" class="primary">Send request</button></div></form></section>');
      app.querySelector('#org-join-form').addEventListener('submit', (event) => {
        event.preventDefault();
        if (record.status !== 'Review') return;
        if (state.memberships.some((member) => member.id === record.organization.id)) {
          record.status = 'Approved';
          request();
          return;
        }
        record.reason = app.querySelector('#org-reason').value.trim();
        record.status = state.scenario === 'request-submit-uncertain' ? 'Uncertain' : 'Pending';
        request();
        app.querySelector('#org-request-status')?.focus();
      });
      bind('org-request-back', () => go('find'));
      return;
    }
    const pending = record.status === 'Pending';
    const approved = record.status === 'Approved';
    const message = pending ? 'The organization Owner or an Administrator will review your request. You have no workspace access while it is pending.'
      : approved ? 'Your request was approved. You can enter the organization as a standard Member.'
      : record.status === 'Declined' ? 'The organization declined your request. You can send a fresh request.'
      : 'You withdrew your request. You can send a fresh request when you are ready.';
    view('Membership request', 'Track the outcome of your request.', '<section class="panel stack">' + identity +
      '<h2 id="org-request-status" tabindex="-1" role="status">' + esc(record.status) +
      '</h2><p>' + esc(message) + '</p>' + (record.reason ? '<p><strong>Reason</strong><br>' + esc(record.reason) + '</p>' : '') +
      '<div class="actions">' + button('org-request-home', 'Back') +
      (pending ? button('org-withdraw', 'Withdraw request') : approved ? button('org-enter', 'Open organization', true)
        : button('org-reapply', 'Send a new request', true)) + '</div></section>' +
      (pending ? '<section class="panel stack"><h2>Wireframe scenario controls</h2><p class="muted">Preview the outcome of a reviewer’s decision.</p><div class="actions">' +
        button('org-example-approve', 'Preview approval') + button('org-example-decline', 'Preview decline') + button('org-example-race', 'Preview withdrawal race') + '</div></section>' : ''));
    bind('org-request-home', () => go(state.memberships.length ? 'organizations' : 'restricted'));
    bind('org-withdraw', () => {
      if (record.status !== 'Pending') return;
      record.status = 'Withdrawn';
      request();
      app.querySelector('#org-request-status').focus();
    });
    bind('org-example-race', () => {
      if (record.status !== 'Pending') return;
      record.status = 'Withdraw race';
      request();
    });
    bind('org-example-approve', () => {
      if (record.status !== 'Pending') return;
      record.status = 'Approved';
      openApprovedRequest(record);
    });
    bind('org-example-decline', () => {
      if (record.status !== 'Pending') return;
      record.status = 'Declined';
      request();
      app.querySelector('#org-request-status').focus();
    });
    bind('org-enter', () => openApprovedRequest(record));
    bind('org-reapply', () => {
      record.status = 'Review';
      record.reason = '';
      request();
    });
  }

  function create() {
    const members = state.memberships;
    if (members.length && creation.step !== 'race' && creation.step !== 'uncertain') {
      view('Create an organization', 'Organization creation is available when you have no current memberships.',
        '<section class="panel stack">' + statusNotice('Your membership is already confirmed.') + button('org-create-home', 'Open organization', true) + '</section>');
      bind('org-create-home', () => switchTo(members[0].id));
      return;
    }
    if (creation.step === 'review') {
      view('Review your organization', 'Confirm your organization and membership responsibilities.',
        '<section class="panel stack"><dl><dt>Organization name</dt><dd>' + esc(creation.name) + '</dd><dt>Description</dt><dd>' +
        esc(creation.description || 'No description provided') + '</dd></dl><p>You will be the initial Organization Owner and responsible for naming your team clearly, inviting the intended members and overseeing admission. A distinct organization ID will be assigned automatically.</p><p>No purchase, invitations or spending authority are created by this action.</p>' +
        '<div class="actions">' + button('org-review-cancel', 'Cancel') + button('org-edit-create', 'Back') + button('org-confirm-create', 'Create organization', true) + '</div></section>');
      bind('org-review-cancel', () => {
        creation = { step: 'form', name: '', description: '' };
        go('restricted');
      });
      bind('org-edit-create', () => { creation.step = 'form'; create(); });
      bind('org-confirm-create', () => {
        if (creation.step !== 'review') return;
        if (state.memberships.length) { creation.step = 'race'; create(); return; }
        creation.step = 'complete';
        const newOrg = { name: creation.name, id: 'ORG-N8Q3', description: creation.description, sites: [] };
        enterOrganization(newOrg, 'Owner');
      });
      return;
    }
    if (creation.step === 'uncertain' || creation.step === 'race') {
      const race = creation.step === 'race';
      view('Create an organization', race ? 'Membership status changed before creation.' : 'We are checking the outcome of your submission.',
        '<section class="panel stack">' + statusNotice(race ? 'An organization approved your join request during creation. Review the confirmed membership before continuing.' :
          'Your creation result is uncertain. Check the original attempt before retrying to avoid a duplicate workspace.') +
        '<div class="actions">' + button('org-check-creation', race ? 'Review membership' : 'Check creation status', true) + '</div></section>');
      bind('org-check-creation', () => {
        if (race) {
          const existing = state.memberships[0] || publicOrganization;
          enterOrganization(existing, 'Member');
        } else {
          creation.step = 'review';
          create();
          toast('Checked original attempt: no confirmed organization. You can retry.');
        }
      });
      return;
    }
    view('Create an organization', 'Set up a workspace for your team or project.',
      '<form id="org-create-form" class="panel stack"><label for="org-name">Organization name (required)</label><input id="org-name" required placeholder="e.g. Deloitte — XYZ Team" value="' +
      esc(creation.name) + '"><label for="org-description">Description (optional)</label><textarea id="org-description" rows="4">' +
      esc(creation.description) + '</textarea><p>Choose a recognizable group name. Different teams can share an employer or display name. You are responsible for naming and membership oversight.</p>' +
      '<p id="org-create-error" class="error" role="alert"' + (state.scenario === 'create-error' ? '' : ' hidden') + '>Enter a nonblank organization name.</p>' +
      '<div class="actions">' + button('org-cancel-create', 'Cancel') + '<button class="primary" type="submit">Review organization</button></div></form>');
    app.querySelector('#org-create-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const name = app.querySelector('#org-name');
      if (!name.value.trim()) {
        app.querySelector('#org-create-error').hidden = false;
        name.focus();
        return;
      }
      creation = { step: 'review', name: name.value.trim(), description: app.querySelector('#org-description').value.trim() };
      create();
    });
    bind('org-cancel-create', () => {
      creation = { step: 'form', name: '', description: '' };
      go('restricted');
    });
  }

  function fixture(page) {
    const scenario = state.scenario || '';
    if (!scenario || directStates.has(scenario)) return;
    if (!['restricted-', 'find-', 'request-', 'create-'].some((prefix) => scenario.startsWith(prefix))) return;
    directStates.add(scenario);
    state.signedIn = state.verified = true;
    if (scenario.startsWith('restricted-') || scenario.startsWith('find-') || scenario.startsWith('request-') || scenario.startsWith('create-')) {
      state.memberships = [];
      state.active = null;
    }
    if (scenario === 'find-another') {
      state.memberships = [{ ...privateOrganization, role: 'Member' }];
      state.active = privateOrganization.id;
    }
    if (scenario === 'find-duplicate' || scenario === 'find-pending') {
      search = { query: 'Deloitte', method: 'name', results: publicOrganizations, searched: true };
      if (scenario === 'find-pending') {
        state.request = { organization: { ...publicOrganization }, reason: 'Join the team.', status: 'Pending' };
        requests.set(publicOrganization.id, state.request);
      }
    }
    if (scenario === 'find-code') search = { query: privateOrganization.id, method: 'code', results: [privateOrganization], searched: true };
    if (scenario === 'find-no-match') search = { query: 'Audit Tools', method: 'name', results: [], searched: true };
    if (scenario.startsWith('request-')) {
      const suffix = scenario.slice(8);
      const statuses = { review: 'Review', pending: 'Pending', declined: 'Declined', withdrawn: 'Withdrawn', approved: 'Approved', uncertain: 'Uncertain', race: 'Withdraw race' };
      state.request = { organization: { ...publicOrganization }, reason: 'Join the team for an analytics testing project.', status: statuses[suffix] || 'Review' };
      requests.set(publicOrganization.id, state.request);
    }
    if (scenario.startsWith('create-')) {
      const suffix = scenario.slice(7);
      if (['review', 'duplicate-name', 'uncertain', 'race'].includes(suffix)) {
        creation = { step: suffix === 'duplicate-name' ? 'review' : suffix, name: 'Deloitte — XYZ Team', description: 'A workspace for analytics testing.' };
      }
      if (suffix === 'race') state.memberships = [{ ...publicOrganization, role: 'Member' }];
    }
  }

  register('Organization discovery and creation', [
    ['Restricted organization home', 'restricted', 'restricted-empty'],
    ['Find your organization', 'find', 'find-empty'],
    ['Find by exact code', 'find', 'find-code'],
    ['No matching name', 'find', 'find-no-match'],
    ['Searching', 'find', 'find-loading'],
    ['Duplicate display names in search', 'find', 'find-duplicate'],
    ['Find another organization', 'find', 'find-another'],
    ['Existing pending request', 'find', 'find-pending'],
    ['Review join request', 'request', 'request-review'],
    ['Pending join request', 'request', 'request-pending'],
    ['Declined request', 'request', 'request-declined'],
    ['Withdrawn request', 'request', 'request-withdrawn'],
    ['Approved request', 'request', 'request-approved'],
    ['Uncertain request submission', 'request', 'request-uncertain'],
    ['Review before uncertain submission', 'request', 'request-submit-uncertain'],
    ['Withdrawal and approval race', 'request', 'request-race'],
    ['Create organization', 'create', 'create-form'],
    ['Review organization', 'create', 'create-review'],
    ['Duplicate display name', 'create', 'create-duplicate-name'],
    ['Missing organization name', 'create', 'create-error'],
    ['Uncertain creation outcome', 'create', 'create-uncertain'],
    ['Concurrent membership admission', 'create', 'create-race'],
  ], (page) => {
    fixture(page);
    if (!verifiedSession()) return;
    ({ restricted, find, request, create })[page]?.();
  });
})();
