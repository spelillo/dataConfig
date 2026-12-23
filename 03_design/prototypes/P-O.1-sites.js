(function () {
  const filters = { query: '', access: 'All access' };
  const handled = new Set();
  let serial = 4824;
  const byId = (id) => document.getElementById(id);
  const button = (text, route, cls = '') =>
    '<button class="' + cls + '" data-destination="' + route + '">' + text + '</button>';
  const eligibleSites = () => state.sites.filter((site) => site.access && !site.deleted);
  const scopeText = (site) => org + ' · ' + site.name + ' · ' + site.id;
  const fieldError = (form, message, control) => {
    const box = form.querySelector('[role=alert]');
    box.textContent = message;
    box.hidden = false;
    if (control) {
      control.setAttribute('aria-invalid', 'true');
      control.focus();
    }
  };
  function bind(id, fn) {
    byId(id).onclick = fn;
  }
  function form040(title, body, action, submit, cancel = closeModal) {
    const dialog = modal(
      title,
      '<form class="stack" id="site-form040" novalidate>' +
        body +
        '<p class="inline-error" role="alert" id="site-error040" hidden></p><div class="actions"><button id="cancel040" type="button">Cancel</button><button class="primary" type="submit">' +
        action +
        '</button></div></form>',
    );
    const form = dialog.querySelector('form');
    form.onsubmit = (e) => {
      e.preventDefault();
      submit(form);
    };
    byId('cancel040').onclick = cancel;
    return form;
  }
  function showList() {
    if (!state.activeOrg)
      return view040(
        'Find or create an organization',
        'Join an organization to access its Sites.',
        '<section class="panel site-empty"><h2>No active organization</h2><a class="primary" href="WF-038.html?scenario=restricted-empty#restricted">Find or create organization</a></section>',
      );
    app.innerHTML =
      '<section class="workspace040"><header class="between"><div><h1>Sites</h1><p class="muted">Shared workspaces in ' +
      org +
      '</p></div><button class="primary" id="create-site">' +
      icon('plus') +
      ' Create Site</button></header>' +
      '<div class="filters040"><label for="site-query">Search Sites<input id="site-query" type="search" placeholder="Search by Site name or ID" value="' +
      esc(filters.query) +
      '"></label>' +
      '<label for="site-access">Your access<select id="site-access">' +
      ['All access', 'Owner', 'Edit', 'Read']
        .map((value) => '<option' + (filters.access === value ? ' selected' : '') + '>' + value + '</option>')
        .join('') +
      '</select></label><button id="clear-filters">Clear filters</button></div><div id="site-results" aria-live="polite"></div></section>';
    const results = () => {
      const container = byId('site-results');
      const all = eligibleSites();
      if (scenario === 'sites-error' && !handled.has('sites-error')) {
        container.innerHTML =
          '<section class="panel site-empty"><h2>Sites unavailable</h2><p role="alert">We could not load this list.</p><button id="retry-sites">Retry</button></section>';
        bind('retry-sites', () => {
          handled.add('sites-error');
          results();
        });
        return;
      }
      const rows = all.filter(
        (s) =>
          (filters.access === 'All access' || s.access === filters.access) &&
          (s.name + ' ' + s.id).toLowerCase().includes(filters.query.toLowerCase()),
      );
      container.innerHTML = rows.length
        ? '<p class="muted small">' +
          rows.length +
          ' ' +
          (rows.length === 1 ? 'Site' : 'Sites') +
          '</p><section class="panel table-wrapper"><table><thead><tr><th>Site name</th><th>Owning organization</th><th>Site Owner</th><th>Your access</th></tr></thead><tbody>' +
          rows
            .map(
              (site) =>
                '<tr><td><div class="row"><span class="site-tile">' +
                icon('layers') +
                '</span><div><a class="site-name" href="#site/' +
                site.id +
                '/overview" aria-label="' +
                esc(site.name + ' · ' + site.id) +
                '">' +
                esc(site.name) +
                '</a><p class="muted">' +
                esc(site.id) +
                ' · ' +
                esc(site.description) +
                '</p></div></div></td><td>' +
                org +
                '</td><td>' +
                esc(site.owner === 'Alex Morgan' ? 'You' : site.owner) +
                '</td><td>' +
                badge040(site.access) +
                (site.automatic ? '<p class="small muted">Automatic administrative Read</p>' : '') +
                '</td></tr>',
            )
            .join('') +
          '</tbody></table></section>'
        : '<section class="panel site-empty"><span class="site-tile">' +
          icon('layers') +
          '</span><h2>' +
          (all.length ? 'No matching Sites' : 'No Sites yet') +
          '</h2><p>' +
          (all.length
            ? 'Try another name or change your access filter.'
            : 'Create a Site or use an invitation from a current Site member.') +
          '</p>' +
          (all.length
            ? '<button id="empty-clear">Clear filters</button>'
            : '<button class="primary" id="empty-create">Create Site</button>') +
          '</section>';
      byId('empty-clear')?.addEventListener('click', clear);
      byId('empty-create')?.addEventListener('click', createSite);
    };
    function clear() {
      filters.query = '';
      filters.access = 'All access';
      showList();
      byId('site-query').focus();
    }
    bind('clear-filters', clear);
    bind('create-site', createSite);
    byId('site-query').oninput = (e) => {
      filters.query = e.target.value;
      results();
    };
    byId('site-access').onchange = (e) => {
      filters.access = e.target.value;
      results();
    };
    if (scenario === 'sites-loading' && !handled.has('sites-loading')) {
      byId('site-results').innerHTML =
        '<section class="panel" role="status"><p>Loading Sites…</p><progress aria-label="Loading Sites"></progress></section>';
      setTimeout(() => {
        handled.add('sites-loading');
        if (state.page === 'sites') results();
      }, 700);
    } else results();
  }
  function createSite() {
    if (!state.activeOrg) return go('sites');
    const form = form040(
      'Create Site',
      '<div class="notice"><strong>' +
        org +
        '</strong><p>' +
        org +
        ' owns this Site and its contents. You will manage it as Site Owner. The Organization Owner and Administrators have automatic Read access.</p></div>' +
        '<label>Site name (required)<input name="name" required placeholder="e.g. Retail QA" aria-describedby="site-error040"></label>' +
        '<label>Description (optional)<textarea name="description" rows="3" placeholder="What is this Site for?"></textarea></label>',
      'Create Site',
      (form) => {
        const name = form.elements.name.value.trim();
        if (!name) return fieldError(form, 'Enter a Site name.', form.elements.name);
        if (!state.activeOrg || scenario === 'site-create-access') {
          closeModal();
          toast('Organization access is no longer available.');
          state.activeOrg = null;
          return go('sites');
        }
        if (scenario === 'site-create-error' && !handled.has(scenario)) {
          handled.add(scenario);
          return fieldError(form, 'Create failed. Your details are retained. Try again.');
        }
        if (scenario === 'site-create-unknown' && !handled.has(scenario)) {
          handled.add(scenario);
          fieldError(form, 'The outcome is uncertain. Check the original request before creating again.');
          const submit = form.querySelector('[type=submit]');
          submit.disabled = true;
          form.elements.name.readOnly = true;
          form.elements.description.readOnly = true;
          const check = document.createElement('button');
          check.type = 'button';
          check.textContent = 'Check status';
          submit.before(check);
          check.focus();
          check.onclick = () => {
            check.remove();
            submit.disabled = false;
            form.elements.name.readOnly = false;
            form.elements.description.readOnly = false;
            fieldError(
              form,
              'Status confirmed. The original request did not create a Site. You may try again.',
            );
          };
          return;
        }
        const id = 'ST-' + String(serial++).padStart(6, '0');
        const next = siteFixture(id, name, 'Alex Morgan', 'Owner', form.elements.description.value.trim());
        next.empty = true;
        next.members = [{ ...roster[0], role: 'Owner' }];
        state.sites.push(next);
        closeModal();
        enterSite(id);
        toast(name + ' created.');
      },
    );
    form.elements.name.focus();
  }
  function overview() {
    const s = currentSite();
    if (!s) return lost();
    if (scenario === 'overview-loading' && !handled.has(scenario)) {
      view040(
        s.name,
        scopeText(s),
        '<section class="panel" role="status"><p>Loading Site overview…</p><progress aria-label="Loading"></progress></section>',
      );
      return setTimeout(() => {
        handled.add(scenario);
        if (state.page === 'overview') overview();
      }, 650);
    }
    if (scenario === 'overview-error' && !handled.has(scenario)) {
      view040(
        s.name,
        scopeText(s),
        '<section class="panel site-empty"><h2>Site unavailable</h2><p role="alert">We could not load the overview.</p><button id="retry-overview">Retry</button></section>',
      );
      return bind('retry-overview', () => {
        handled.add(scenario);
        overview();
      });
    }
    const store = window.wb040Store?.(s.id);
    const numberConfig = store
      ? Number(!store.deletedConfig) + (store.snapshots?.length || 0) + (store.replicas?.length || 0)
      : s.empty
        ? 0
        : 1;
    const numberData = store?.rows?.length ?? (s.empty ? 0 : 1);
    view040(
      s.name,
      'Shared Site · ' + org,
      '<section class="panel site-context"><div><div class="state-scope">' +
        badge040(s.access) +
        (s.automatic ? '<span class="muted">Automatic administrative Read</span>' : '') +
        '</div><h2 style="margin-top:12px">Site overview</h2><p class="muted">' +
        esc(s.description || 'No description provided.') +
        '</p></div><dl><dt>Owning organization</dt><dd>' +
        org +
        '</dd><dt>Site Owner</dt><dd>' +
        esc(s.owner) +
        '</dd><dt>Created by</dt><dd>' +
        esc(s.creator) +
        '</dd><dt>Site ID</dt><dd>' +
        esc(s.id) +
        '</dd></dl></section>' +
        (s.access === 'Read'
          ? '<div class="notice">You have Read access. Shared inventory is available under your current permissions.' +
            (s.automatic ? ' Automatic administrative Read does not confer Site membership.' : '') +
            '</div>'
          : '') +
        (state.runActive && state.runSite === s.id
          ? '<div class="notice between"><strong>Generation in progress</strong>' +
            button('Return to run', 'run-progress') +
            '</div>'
          : '') +
        '<div class="site-grid"><button class="panel site-stat" data-destination="configs">' +
        icon('layers') +
        '<strong>' +
        numberConfig +
        '</strong><span>Configurations ' +
        icon('arrow') +
        '</span></button><button class="panel site-stat" data-destination="datasets">' +
        icon('db') +
        '<strong>' +
        numberData +
        '</strong><span>Datasets ' +
        icon('arrow') +
        '</span></button></div>' +
        (canEdit()
          ? '<section class="panel between"><div><h2>Shared work</h2><p class="muted">Create a configuration or invite a current member of ' +
            org +
            '.</p></div><div class="actions">' +
            button('Invite members', 'invite', 'outline') +
            button('Create configuration', 'create-config', 'primary') +
            '</div></section>'
          : '') +
        '<section class="panel review-controls between"><div><h2>Access review</h2><p class="muted">Simulate a permission change for this desktop fixture.</p></div><div class="actions">' +
        (canEdit() ? '<button id="downgrade">Simulate Read</button>' : '') +
        '<button id="revoke">Simulate access loss</button></div></section>',
    );
    byId('downgrade')?.addEventListener('click', () => {
      s.access = 'Read';
      s.automatic = state.role !== 'Member';
      s.downloadAllowed = false;
      state.siteAccess = 'Read';
      state.preview = null;
      toast('Your access changed to Read.');
      refresh();
    });
    bind('revoke', lost);
  }
  function directory() {
    const s = currentSite();
    if (!s || s.automatic) return go('overview');
    const pending = s.invitations.filter((i) => !i.revoked);
    view040(
      'Members',
      scopeText(s),
      '<section class="panel stack"><div class="between"><h2>Site collaborators</h2>' +
        badge040(s.access) +
        '</div><p class="muted">Current Site members. Organization membership and automatic Read are separate.</p>' +
        '<div class="table-wrapper"><table><thead><tr><th>Name</th><th>Site access</th>' +
        (siteOwner() ? '<th>Joined</th><th>Manage</th>' : '') +
        '</tr></thead><tbody>' +
        s.members
          .map(
            (member, index) =>
              '<tr><td><div class="row"><span class="avatar040">' +
              esc(
                member.name
                  .split(' ')
                  .map((word) => word[0])
                  .join(''),
              ) +
              '</span><div><strong>' +
              esc(member.name) +
              '</strong>' +
              (member.name === 'Alex Morgan' ? ' <small>(You)</small>' : '') +
              '</div></div></td><td>' +
              badge040(member.role) +
              '</td>' +
              (siteOwner()
                ? '<td>' +
                  esc(member.joined) +
                  '</td><td>' +
                  (member.role === 'Owner'
                    ? '—'
                    : '<button data-manage="' +
                      index +
                      '">Change access</button> <button data-remove="' +
                      index +
                      '">Remove</button>') +
                  '</td>'
                : '') +
              '</tr>',
          )
          .join('') +
        '</tbody></table></div></section>' +
        (siteOwner()
          ? '<section class="panel stack"><h2>Pending invitations</h2>' +
            (pending.length
              ? pending
                  .map(
                    (i, index) =>
                      '<div class="between"><div><strong>' +
                      esc(i.email) +
                      '</strong><p class="muted">' +
                      esc(i.role) +
                      ' · ' +
                      esc(i.inviter) +
                      ' · Expires ' +
                      esc(i.expiry) +
                      '</p></div><button data-revoke="' +
                      esc(i.id) +
                      '">Revoke invitation</button></div>',
                  )
                  .join('')
              : '<p class="muted">No pending invitations.</p>') +
            '</section>'
          : '') +
        (canEdit() ? '<div class="actions">' + button('Invite members', 'invite', 'primary') + '</div>' : ''),
    );
    app
      .querySelectorAll('[data-manage]')
      .forEach((b) => (b.onclick = () => manageMember(s, Number(b.dataset.manage), false)));
    app
      .querySelectorAll('[data-remove]')
      .forEach((b) => (b.onclick = () => manageMember(s, Number(b.dataset.remove), true)));
    app.querySelectorAll('[data-revoke]').forEach(
      (b) =>
        (b.onclick = () => {
          const invite = s.invitations.find((i) => i.id === b.dataset.revoke);
          const d = modal(
            'Revoke Site invitation?',
            '<p>Revoke the pending link for ' +
              esc(invite.email) +
              ' in ' +
              esc(s.name) +
              '.</p><div class="actions"><button id="no-revoke">Cancel</button><button class="danger" id="yes-revoke">Revoke link</button></div>',
          );
          d.querySelector('#no-revoke').onclick = closeModal;
          d.querySelector('#no-revoke').focus();
          d.querySelector('#yes-revoke').onclick = () => {
            if (!siteOwner()) return lost();
            invite.revoked = true;
            closeModal();
            directory();
            toast('Invitation revoked.');
          };
        }),
    );
  }
  function manageMember(s, index, remove) {
    const member = s.members[index];
    if (!siteOwner() || !member || member.role === 'Owner') return;
    const form = form040(
      remove ? 'Remove Site member?' : 'Change Site access',
      '<p>' +
        esc(member.name) +
        ' · ' +
        esc(s.name) +
        ' · ' +
        org +
        '</p>' +
        (remove
          ? '<div class="notice">This removes current Site access immediately and invalidates pending invitations for this person.</div>'
          : '<label>Site access<select name="role"><option' +
            (member.role === 'Read' ? ' selected' : '') +
            '>Read</option><option' +
            (member.role === 'Edit' ? ' selected' : '') +
            '>Edit</option></select></label>'),
      remove ? 'Remove member' : 'Save access',
      (form) => {
        if (!siteOwner() || currentSite()?.id !== s.id) return lost();
        if (remove) {
          s.members.splice(index, 1);
          s.invitations
            .filter((i) => i.email === member.email)
            .forEach((i) => {
              i.revoked = true;
            });
        } else member.role = form.elements.role.value;
        closeModal();
        directory();
        toast(remove ? 'Site member removed.' : 'Site access updated.');
      },
    );
    if (remove) {
      form.querySelector('[type=submit]').className = 'danger';
      byId('cancel040').focus();
    }
  }
  function invite() {
    const s = currentSite();
    if (!canEdit()) return go('overview');
    view040(
      'Invite members',
      scopeText(s),
      '<section class="panel narrow stack"><p>Invite a current member of ' +
        org +
        '. Site invitations are recipient-specific, copy-only links. They grant only the offered Site access.</p>' +
        '<form class="stack" id="invite-form040" novalidate><label>Recipient email (required)<input name="email" type="email" required placeholder="name@example.com" aria-describedby="invite-error040"></label>' +
        '<label>Site access<select name="role"><option>Read</option><option>Edit</option></select></label><p class="notice">Edit includes inviting members and deleting configurations and associated datasets.</p><p class="inline-error" role="alert" id="invite-error040" hidden></p>' +
        '<div class="actions">' +
        button('Cancel', 'overview') +
        '<button class="primary" type="submit">Create link</button></div></form></section>',
    );
    const form = byId('invite-form040');
    form.querySelector('[data-destination]').type = 'button';
    form.onsubmit = (e) => {
      e.preventDefault();
      const email = form.elements.email.value.trim();
      if (!form.elements.email.checkValidity())
        return fieldError(form, 'Enter a valid email address.', form.elements.email);
      if (!canEdit() || currentSite()?.id !== s.id) return lost();
      const role = form.elements.role.value;
      if (
        !roster.some((person) => person.email.toLowerCase() === email.toLowerCase()) ||
        s.members.some((member) => member.email?.toLowerCase() === email.toLowerCase())
      )
        return fieldError(
          form,
          'This invitation cannot be created. Confirm that the recipient is an eligible current organization member or ask the Site Owner to review access.',
        );
      const existing = s.invitations.find((i) => i.email.toLowerCase() === email.toLowerCase() && !i.revoked);
      if (existing && !siteOwner())
        return fieldError(form, 'An invitation may already be pending. Ask the Site Owner to review access.');
      if (existing) existing.revoked = true;
      const invitation = {
        id: 'IN-' + (s.invitations.length + 1),
        email,
        role,
        inviter: 'Alex Morgan',
        expiry: 'Jan 12, 2027',
        revoked: false,
      };
      s.invitations.push(invitation);
      showLink(s, invitation);
    };
  }
  function showLink(s, i) {
    view040(
      'Site invitation link',
      scopeText(s),
      '<section class="panel stack narrow"><dl><dt>Recipient</dt><dd>' +
        esc(i.email) +
        '</dd><dt>Site access</dt><dd>' +
        esc(i.role) +
        '</dd><dt>Expires</dt><dd>' +
        esc(i.expiry) +
        ' · 21 days</dd></dl><p>Share this single-use link directly. No email is sent by dataConfig. Acceptance requires a matching verified email and current organization membership.</p>' +
        '<label>Invitation link<input readonly id="invitation-link" value="https://dataconfig.example/site-invite/' +
        esc(i.id) +
        '"></label><div class="actions">' +
        button('Done', 'overview') +
        '<button class="primary" id="copy-invite">Copy link</button></div></section>',
    );
    bind('copy-invite', async () => {
      if (!canEdit() || i.revoked) return lost();
      try {
        if (scenario === 'invite-copy-failed') throw new Error();
        await navigator.clipboard.writeText(byId('invitation-link').value);
        toast('Invitation link copied.');
      } catch {
        byId('invitation-link').focus();
        byId('invitation-link').select();
        toast('Select and copy the invitation link.');
      }
    });
  }
  function invitationLanding() {
    const unavailable = [
      'invite-wrong',
      'invite-expired',
      'invite-revoked',
      'invite-used',
      'invite-inviter-revoked',
      'invite-not-member',
      'invite-deleted',
      'invite-changed',
    ];
    if (!state.signedIn || scenario === 'invite-signin') {
      return view040(
        'Continue to your Site invitation',
        'Sign in with your matching verified organization account.',
        '<section class="panel narrow stack"><p>The link remains available while you verify your identity.</p><a class="primary" href="WF-038.html#login">Sign in or register</a></section>',
      );
    }
    if (unavailable.includes(scenario) || !state.activeOrg)
      return view040(
        'Site invitation unavailable',
        'A valid link and current organization membership are required.',
        '<section class="panel narrow stack"><p role="alert">' +
          (scenario === 'invite-wrong'
            ? 'Use the correct organization account.'
            : 'This invitation cannot be accepted. Ask the Site Owner for a new link if appropriate.') +
          '</p>' +
          '<div class="actions">' +
          button('Return to Sites', 'sites') +
          (scenario === 'invite-wrong'
            ? '<a class="outline" href="WF-038.html#login">Switch account</a>'
            : '') +
          '</div></section>',
      );
    const s = state.sites[0];
    if (scenario === 'invite-existing' || (s.access && !s.automatic))
      return view040(
        'You already have access',
        scopeText(s),
        '<section class="panel narrow stack"><p>Your current Site access remains ' +
          esc(s.access) +
          '. Ask the Site Owner to change your access.</p><button class="primary" data-destination="overview">Open Site</button></section>',
      );
    view040(
      'Join Site',
      'Verified account · Alex Morgan',
      '<section class="panel narrow stack"><dl><dt>Site</dt><dd>' +
        esc(s.name) +
        '</dd><dt>Owning organization</dt><dd>' +
        org +
        '</dd><dt>Invited by</dt><dd>Marina Patel</dd><dt>Offered access</dt><dd>Read</dd></dl><p>Join this Site with your existing organization account.</p><div class="actions">' +
        button('Cancel', 'sites') +
        '<button class="primary" id="join-site">Join Site</button></div></section>',
    );
    bind('join-site', () => {
      if (!state.activeOrg || s.deleted) return go('site-invite');
      if (s.access && !s.automatic) return enterSite(s.id);
      s.access = 'Read';
      s.automatic = false;
      s.downloadAllowed = false;
      if (!s.members.some((m) => m.name === 'Alex Morgan')) s.members.push({ ...roster[0], role: 'Read' });
      enterSite(s.id);
      toast('Joined ' + s.name + '.');
    });
  }
  function settings() {
    const s = currentSite();
    if (!siteOwner()) return go('overview');
    view040(
      'Site settings',
      scopeText(s),
      '<section class="panel stack narrow"><h2>Site details</h2><dl><dt>Owning organization</dt><dd>' +
        org +
        '</dd><dt>Site Owner</dt><dd>' +
        esc(s.owner) +
        '</dd><dt>Site ID</dt><dd>' +
        esc(s.id) +
        '</dd></dl>' +
        '<form class="stack" id="settings-form040" novalidate><label>Site name (required)<input name="name" required value="' +
        esc(s.name) +
        '"></label><label>Description (optional)<textarea name="description" rows="3">' +
        esc(s.description) +
        '</textarea></label>' +
        '<p role="alert" class="inline-error" hidden></p><div class="actions"><button type="button" id="restore-details">Cancel</button><button class="primary" type="submit">Save changes</button></div></form></section>' +
        '<section class="panel danger-region between"><div><h2>Delete Site</h2><p class="muted">Permanently remove this Site and its contents for everyone.</p></div><button class="danger" id="delete-site">Delete Site</button></section>',
    );
    const form = byId('settings-form040');
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!siteOwner()) return lost();
      const name = form.elements.name.value.trim();
      if (!name) return fieldError(form, 'Enter a Site name.', form.elements.name);
      if (scenario === 'site-settings-error' && !handled.has(scenario)) {
        handled.add(scenario);
        return fieldError(form, 'Unable to save. Your changes are retained.');
      }
      s.name = name;
      s.description = form.elements.description.value.trim();
      settings();
      shell040('site-settings');
      toast('Site details saved.');
    };
    bind('restore-details', settings);
    bind('delete-site', deleteSite);
  }
  function deleteSite() {
    const s = currentSite();
    if (!siteOwner()) return go('overview');
    if (state.runActive && state.runSite === s.id) {
      const d = modal(
        'Generation in progress',
        '<p>Finish or confirm cancellation of this Site’s active run before deleting. Start a fresh deletion review afterward.</p><div class="actions"><button id="dismiss-delete">Cancel</button><button class="primary" data-destination="run-progress">Return to run</button></div>',
      );
      d.querySelector('#dismiss-delete').onclick = closeModal;
      d.querySelector('#dismiss-delete').focus();
      return;
    }
    const form = form040(
      'Permanently delete Site?',
      '<div class="notice error"><strong>' +
        esc(scopeText(s)) +
        '</strong><p>All configurations, generation sessions, history, datasets and retained ZIPs in this Site will be permanently removed for everyone. Independent copies elsewhere remain independent. Access ends immediately. Applicable backups and replicas purge within 30 calendar days.</p></div>' +
        '<label>Type DELETE<input name="confirm" autocomplete="off" required></label>',
      'Permanently delete Site',
      (form) => {
        if (!siteOwner() || currentSite()?.id !== s.id) return lost();
        if (state.runActive && state.runSite === s.id) {
          closeModal();
          return deleteSite();
        }
        if (form.elements.confirm.value !== 'DELETE')
          return fieldError(form, 'Type DELETE to confirm.', form.elements.confirm);
        if (scenario === 'site-delete-error' && !handled.has(scenario)) {
          handled.add(scenario);
          return fieldError(form, 'Deletion failed. Review and retry.');
        }
        if (scenario === 'site-delete-unknown' && !handled.has(scenario)) {
          handled.add(scenario);
          fieldError(form, 'Deletion status unknown. Check the original request before retrying.');
          const submit = form.querySelector('[type=submit]');
          submit.disabled = true;
          const check = document.createElement('button');
          check.type = 'button';
          check.textContent = 'Check status';
          submit.before(check);
          check.focus();
          check.onclick = () => {
            check.remove();
            submit.disabled = false;
            fieldError(form, 'Confirmed that the Site remains available. Review before confirming again.');
          };
          return;
        }
        s.deleted = true;
        s.access = null;
        s.invitations.forEach((i) => {
          i.revoked = true;
        });
        state.preview = null;
        closeModal();
        go('sites');
        toast('Site deleted. Access and links revoked.');
      },
    );
    form.querySelector('[type=submit]').className = 'danger';
    byId('cancel040').focus();
  }
  function copy() {
    const s = currentSite();
    if (!s) return lost();
    const source = window.wb040Store(s.id);
    const destinations = eligibleSites().filter(
      (item) => item.id !== s.id && ['Edit', 'Owner'].includes(item.access),
    );
    const versions = Array.from({ length: source.deletedConfig ? 0 : source.ready }, (_, index) => index + 1);
    view040(
      'Copy to Site',
      'Saved configuration version · ' + scopeText(s),
      '<section class="panel stack narrow"><div class="notice">Copy a reviewed, saved snapshot within ' +
        org +
        '. Destination members can view the included material subject to their permissions.</div>' +
        '<form class="stack" id="copy-form040"><label>Configuration version<select name="version" required><option value="">Choose a saved version</option>' +
        versions
          .map(
            (version) =>
              '<option value="' + version + '">' + esc(source.name) + ' · v' + version + ' · Ready</option>',
          )
          .join('') +
        '</select></label>' +
        '<label>Destination Site<select name="destination" required><option value="">Choose an eligible Site</option>' +
        destinations
          .map(
            (item) =>
              '<option value="' +
              item.id +
              '">' +
              esc(item.name + ' · ' + item.id + ' · ' + item.access) +
              '</option>',
          )
          .join('') +
        '</select></label>' +
        (!destinations.length
          ? '<p class="notice">No eligible destination Sites in this organization.</p>'
          : '') +
        (!versions.length ? '<p class="notice">No saved version available to copy.</p>' : '') +
        '<div class="actions">' +
        button('Back', 'configuration') +
        '<button class="primary" type="submit"' +
        (!destinations.length || !versions.length || !canEdit() ? ' disabled' : '') +
        '>Review copy</button></div></form></section>',
    );
    const form = byId('copy-form040');
    form.querySelector('[data-destination]').type = 'button';
    form.onsubmit = (e) => {
      e.preventDefault();
      const target = destinations.find((item) => item.id === form.elements.destination.value);
      if (!target) return;
      const version = Number(form.elements.version.value);
      const rows = source.rows.filter((row) => row.version === version);
      const events = rows.filter((row) => !source.removedEvents.includes(row.event));
      const items = rows.length
        ? '<ul>' +
          rows
            .map(
              (row) =>
                '<li>' +
                esc(row.id) +
                ' · ' +
                esc(row.formats) +
                (source.removedEvents.includes(row.event) ? ' · history removed' : ' · ' + esc(row.event)) +
                '</li>',
            )
            .join('') +
          '</ul>'
        : '<p>No retained results for this version.</p>';
      const d = modal(
        'Review copy to Site',
        '<div class="stack"><dl class="copy-meta"><dt>Source</dt><dd>' +
          esc(s.name) +
          ' · ' +
          esc(source.name) +
          ' v' +
          version +
          '</dd><dt>Destination</dt><dd>' +
          esc(target.name) +
          ' · ' +
          esc(target.id) +
          ' · ' +
          org +
          '</dd><dt>Included</dt><dd>1 saved version, ' +
          rows.length +
          ' retained dataset(s) and ' +
          events.length +
          ' retained history entry(s)</dd></dl>' +
          items +
          '<p>Copied history and datasets remain immutable independent snapshots. Copying creates no generation event.</p><p>Verified destination storage and current authorization will be checked before copying.</p><p id="copy-error" role="alert" class="inline-error" hidden></p><div class="actions"><button id="copy-cancel">Cancel</button><button class="primary" id="copy-confirm">Copy to Site</button></div></div>',
      );
      d.querySelector('#copy-cancel').onclick = closeModal;
      d.querySelector('#copy-cancel').focus();
      d.querySelector('#copy-confirm').onclick = () => {
        if (
          !canEdit() ||
          currentSite()?.id !== s.id ||
          !target.access ||
          target.access === 'Read' ||
          scenario === 'copy-denied'
        ) {
          closeModal();
          return toast('Copy authorization changed. Choose a current eligible destination.');
        }
        if (
          ['copy-capacity', 'copy-missing', 'copy-changed', 'copy-unknown'].includes(scenario) &&
          !handled.has(scenario)
        ) {
          handled.add(scenario);
          const error = d.querySelector('#copy-error');
          error.hidden = false;
          error.textContent = {
            'copy-capacity': 'Destination capacity exceeded. Choose another eligible Site or manage storage.',
            'copy-missing': 'An included file is unavailable. Review the current source.',
            'copy-changed': 'The source changed. Refresh the copy review before confirming.',
            'copy-unknown': 'The outcome is uncertain. Check the original copy request before retrying.',
          }[scenario];
          const confirm = d.querySelector('#copy-confirm');
          confirm.disabled = true;
          const check = document.createElement('button');
          check.textContent = scenario === 'copy-unknown' ? 'Check status' : 'Return to review';
          confirm.before(check);
          check.onclick = () => {
            closeModal();
            copy();
            if (scenario === 'copy-unknown')
              toast('Confirmed: no snapshot was created. Review before retrying.');
          };
          return;
        }
        if (!window.wb040Copy(s.id, target.id, version)) {
          closeModal();
          toast('This saved version is no longer available. Refresh the review.');
          return copy();
        }
        target.snapshot = {
          sourceSite: s.name,
          version,
          creator: 'Alex Morgan',
          name: source.name,
          datasets: rows.length,
          events: events.length,
        };
        target.empty = false;
        closeModal();
        enterSite(target.id, 'snapshot');
        toast('Independent snapshot copied to ' + target.name + '.');
      };
    };
  }
  function ensureSnapshot(s) {
    if (s.snapshot) return s.snapshot;
    if (s.id !== 'ST-004821' && window.wb040Copy('ST-004821', s.id, 1)) {
      s.snapshot = {
        sourceSite: 'Retail QA',
        version: 1,
        creator: 'Alex Morgan',
        name: 'Retail Orders',
        datasets: 1,
        events: 1,
      };
      return s.snapshot;
    }
    return null;
  }
  function snapshot() {
    const s = currentSite();
    if (!s) return lost();
    const snap = ensureSnapshot(s);
    if (!snap) return go('configs');
    view040(
      snap.name + ' · imported snapshot',
      scopeText(s),
      '<section class="panel stack"><div class="state-scope">' +
        badge040('Imported · Read-only') +
        badge040('Ready v' + snap.version) +
        '</div><dl><dt>Source Site</dt><dd>' +
        esc(snap.sourceSite) +
        '</dd><dt>Copied by</dt><dd>' +
        esc(snap.creator) +
        '</dd><dt>Organization</dt><dd>' +
        org +
        '</dd><dt>Included</dt><dd>One saved version, ' +
        esc(snap.datasets) +
        ' dataset(s), ' +
        esc(snap.events) +
        ' history entry(s)</dd></dl>' +
        '<p>Snapshot contents and attributed lineage are independently retained. No private source link or new generation event.</p><div class="actions">' +
        button('View datasets', 'datasets') +
        button('View history', 'history') +
        (canEdit() ? button('Replicate', 'replicate', 'primary') : '') +
        '</div></section>',
    );
  }
  function replicate() {
    const s = currentSite();
    if (!canEdit()) return go('snapshot');
    const snap = ensureSnapshot(s);
    if (!snap) return go('configs');
    const version = snap.version;
    view040(
      'Replicate configuration',
      scopeText(s),
      '<section class="panel narrow stack"><div class="notice"><strong>Retail Orders · imported v' +
        esc(version) +
        '</strong><p>Create a separate Draft in this Site. It starts without inherited approval, datasets or generation history.</p></div>' +
        '<form class="stack" id="replicate-form"><label>New configuration name (required)<input name="name" required value="Retail Orders — QA"></label><p role="alert" class="inline-error" hidden></p><div class="actions">' +
        button('Cancel', 'snapshot') +
        '<button class="primary" type="submit">Create Draft</button></div></form></section>',
    );
    const form = byId('replicate-form');
    form.querySelector('[data-destination]').type = 'button';
    form.onsubmit = (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      if (!name) return fieldError(form, 'Enter a configuration name.', form.elements.name);
      if (!canEdit() || scenario === 'replicate-denied') return lost();
      if (scenario === 'replicate-failed' && !handled.has(scenario)) {
        handled.add(scenario);
        return fieldError(form, 'Could not create the Draft. Your input is retained.');
      }
      s.replicatedDraft = name;
      window.wb040Replicate?.(s.id, name, version);
      go('configs');
      toast('Independent Draft created.');
    };
  }
  register(
    'Find and create organization Sites',
    [
      ['Sites · Owner', 'sites'],
      ['Administrator automatic Read', 'sites', 'read', 'admin'],
      ['Member · no Sites', 'sites', 'member-empty', 'member'],
      ['Duplicate names', 'sites', 'same-name'],
      ['Loading Sites', 'sites', 'sites-loading'],
      ['List error and retry', 'sites', 'sites-error'],
      ['Create a Site', 'site-create'],
      ['Site creation error', 'site-create', 'site-create-error'],
      ['Uncertain creation', 'site-create', 'site-create-unknown'],
      ['Membership changed before submission', 'site-create', 'site-create-access'],
    ],
    (page) => {
      showList();
      if (page === 'site-create') createSite();
    },
  );
  register(
    'Site overview and collaboration',
    [
      ['Retail QA · Owner', 'overview'],
      ['Explicit Editor · Retail QA', 'overview', 'edit', 'member'],
      ['Administrator automatic Read', 'overview', 'read', 'admin'],
      ['Owner automatic Read', 'overview', 'automatic-read', 'owner'],
      ['Empty Site', 'overview', 'site-empty'],
      ['Loading overview', 'overview', 'overview-loading'],
      ['Overview error and retry', 'overview', 'overview-error'],
      ['Site member directory and management', 'site-members', 'site-pending'],
      ['Editor directory', 'site-members', 'edit', 'member'],
      ['Automatic Read directory restricted', 'site-members', 'read', 'admin'],
      ['Invite members · Owner', 'invite'],
      ['Invite members · Editor', 'invite', 'edit', 'member'],
      ['Copy link fallback', 'invite', 'invite-copy-failed'],
    ],
    (page) => {
      if (page === 'overview') overview();
      else if (page === 'site-members') {
        if (scenario === 'site-pending' && !currentSite().invitations.length)
          currentSite().invitations.push({
            id: 'IN-1',
            email: 'sam@example.com',
            role: 'Read',
            inviter: 'Alex Morgan',
            expiry: 'Jan 12, 2027',
          });
        directory();
      } else invite();
    },
  );
  register(
    'Recipient Site invitation',
    [
      ['Review & join as current organization member', 'site-invite', 'invite-valid', 'member'],
      ['Existing Site member', 'site-invite', 'invite-existing'],
      ['Sign in / verification required', 'site-invite', 'invite-signin'],
      ['Wrong account', 'site-invite', 'invite-wrong'],
      ['Missing organization membership', 'site-invite', 'invite-not-member'],
      ['Expired link', 'site-invite', 'invite-expired'],
      ['Revoked link', 'site-invite', 'invite-revoked'],
      ['Used link', 'site-invite', 'invite-used'],
      ['Inviter no longer authorized', 'site-invite', 'invite-inviter-revoked'],
      ['Changed access', 'site-invite', 'invite-changed'],
      ['Deleted Site', 'site-invite', 'invite-deleted'],
    ],
    invitationLanding,
  );
  register(
    'Site settings and deletion',
    [
      ['Site settings', 'site-settings'],
      ['Settings error', 'site-settings', 'site-settings-error'],
      ['Review Site deletion', 'site-delete', 'site-delete'],
      ['Active generation blocks deletion', 'site-delete', 'site-delete-active'],
      ['Deletion failed', 'site-delete', 'site-delete-error'],
      ['Uncertain deletion', 'site-delete', 'site-delete-unknown'],
      ['Administrator settings denied', 'site-settings', 'read', 'admin'],
    ],
    (page) => {
      settings();
      if (page === 'site-delete' && siteOwner()) deleteSite();
    },
  );
  register(
    'Copy and replicate shared resources',
    [
      ['Choose saved version and eligible destination', 'copy'],
      ['No eligible destination', 'copy', 'no-destination'],
      ['Capacity exceeded', 'copy', 'copy-capacity'],
      ['Included file missing', 'copy', 'copy-missing'],
      ['Changed selection', 'copy', 'copy-changed'],
      ['Uncertain copy', 'copy', 'copy-unknown'],
      ['Permission changed', 'copy', 'copy-denied'],
      ['Independent imported snapshot', 'snapshot', 'snapshot-direct'],
      ['Replicate Draft', 'replicate', 'replicate-direct'],
      ['Replication failed', 'replicate', 'replicate-failed'],
      ['Replication access changed', 'replicate', 'replicate-denied'],
    ],
    (page) => ({ copy, snapshot, replicate })[page](),
  );
})();
