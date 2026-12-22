(function () {
  const scenarios = () => state.scenario || '';
  const ownerName = (s) => (s.owner === 'Alex Morgan' ? 'You' : s.owner);
  const button = (label, fn, cls = '') =>
    `<button class="${cls}" type="button" data-site-action="${fn}">${label}</button>`;
  const badge = (role) => `<span class="badge">${esc(role)}</span>`;
  const head = (title, desc, actions = '') =>
    `<header class="intro between"><div><h1>${title}</h1><p>${desc}</p></div><div class="actions">${actions}</div></header>`;
  const empty = (title, desc, action = '') =>
    `<div class="empty"><div class="tile">${icon('users')}</div><h2>${title}</h2><p>${desc}</p>${action}</div>`;
  const formError = (message) => {
    const e = document.querySelector('#site-error');
    e.textContent = message;
    e.hidden = false;
  };
  const submit = (html, fn) => {
    const dialog = modal(html.title, html.body);
    const form = document.querySelector('#site-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      fn(form);
    });
    return dialog;
  };
  const actions = (handlers, root = app) =>
    root
      .querySelectorAll('[data-site-action]')
      .forEach((b) => b.addEventListener('click', () => handlers[b.dataset.siteAction]?.(b)));
  const formActions = (label) =>
    `<div id="site-error" role="alert" class="notice error" hidden></div><div class="actions"><button type="button" id="site-cancel">Cancel</button><button class="primary" type="submit">${label}</button></div>`;
  const cancel = () => document.querySelector('#site-cancel')?.addEventListener('click', closeModal);
  const wrap = (html) => {
    app.innerHTML = `<section class="inventory sites036">${html}</section>`;
  };
  const readOnly = () =>
    `<div class="notice">You have Read access to this Site. You can view shared resources and collaborators.</div>`;
  const canManage = (s) => s && s.role === 'Owner';
  let listFilters = { search: '', role: 'All Sites' };
  let handled = new Set();
  let nextSite = 4824;
  const css = document.createElement('style');
  css.textContent = `.sites036 .stats{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:20px 0}.sites036 .stat{display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding:24px;min-height:144px;gap:9px}.sites036 .stat strong{font-size:32px;line-height:1.1;font-weight:600}.sites036 .stat small{color:var(--navy);font-size:13px}.sites036 .site-filters{display:grid;grid-template-columns:2fr 1fr auto;gap:14px;align-items:end;margin-bottom:22px}.sites036 .site-identity{display:grid;grid-template-columns:1.8fr 1fr;gap:20px}.sites036 .site-identity p{margin-top:8px}.sites036 .meta{display:grid;grid-template-columns:130px 1fr;gap:10px;margin-top:10px}.sites036 .meta dt{color:var(--secondary)}.sites036 .meta dd{margin:0;font-weight:550}.sites036 .danger-panel{border-color:#edcece}.sites036 .danger-panel p{max-width:65ch}.sites036 .form-panel{max-width:900px}.sites036 .section-title{margin:28px 0 12px}.sites036 table td:first-child{min-width:150px}.sites036 .list-panel .row{align-items:center}.sites036 .site-invite-card{max-width:680px;margin:40px auto}.sites036 .site-invite-card h1{margin-bottom:12px}.sites036 .site-invite-card p{max-width:55ch}.sites036 .site-invite-card .actions{margin-top:16px}`;
  document.head.appendChild(css);

  function sitesList() {
    wrap(
      `${head('Sites', 'Create a shared workspace or open a Site you have access to.', button('Create Site', 'create', 'primary'))}<div class="site-filters"><label class="find">Search Sites${icon('search')}<input id="site-search" type="search" placeholder="Search by Site name" value="${esc(listFilters.search)}"></label><label>Your access<select id="site-role">${['All Sites', 'Read', 'Edit', 'Owner'].map((r) => `<option ${listFilters.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></label>${button('Clear filters', 'clear')}</div><div id="sites-results" aria-live="polite"></div>`,
    );
    function results() {
      const all = state.sites.filter((s) => !s.deleted);
      const matching = all
        .filter(
          (s) =>
            (listFilters.role === 'All Sites' || listFilters.role === s.role) &&
            s.name.toLowerCase().includes(listFilters.search.toLowerCase()),
        )
        .sort((a, b) => a.name.localeCompare(b.name));
      const results = document.querySelector('#sites-results');
      if (scenarios() === 'sites-loading' && !handled.has('sites-loading')) {
        results.innerHTML = '<div class="panel" role="status">Loading Sites…</div>';
        setTimeout(() => {
          handled.add('sites-loading');
          if (results.isConnected) results.innerHTML = '';
          if (results.isConnected) loadResults();
        }, 1000);
        return;
      }
      loadResults();
      function loadResults() {
        if (scenarios() === 'sites-error' && !handled.has('sites-error')) {
          results.innerHTML = `<div class="panel">${empty('Sites unavailable', 'We couldn’t load your Sites. Try again.', button('Retry', 'retry'))}</div>`;
          actions(
            {
              retry: () => {
                handled.add('sites-error');
                sitesList();
              },
            },
            results,
          );
          return;
        }
        results.innerHTML = !matching.length
          ? `<div class="panel">${all.length ? empty('No matching Sites', 'Try another name or change your access filter.', button('Clear filters', 'clear')) : empty('No Sites yet', 'Create a Site to collaborate, or use an invitation from a Site member.', button('Create Site', 'create', 'primary'))}</div>`
          : `<p class="small muted">${matching.length} ${matching.length === 1 ? 'Site' : 'Sites'}</p><div class="panel list-panel"><table><thead><tr><th>Site name</th><th>Site Owner</th><th>Your access</th></tr></thead><tbody>${matching.map((s) => `<tr><td><div class="row"><span class="tile">${icon('users')}</span><div><a class="config-name site-title" data-site-id="${esc(s.id)}" href="#site/${esc(s.id)}/overview">${esc(s.name)}</a><p>${esc(s.id)}${s.description ? ' · ' + esc(s.description) : ''}</p></div></div></td><td>${esc(ownerName(s))}</td><td>${badge(s.role)}</td></tr>`).join('')}</tbody></table></div>`;
        actions({ create: createSite, clear: clear }, results);
      }
    }
    function clear() {
      listFilters = { search: '', role: 'All Sites' };
      sitesList();
      document.querySelector('#site-search').focus();
    }
    document.querySelector('#site-search').oninput = (e) => {
      listFilters.search = e.target.value;
      results();
    };
    document.querySelector('#site-role').onchange = (e) => {
      listFilters.role = e.target.value;
      results();
    };
    actions({ create: createSite, clear });
    results();
    if (scenarios() === 'site-create' && !handled.has('site-create')) {
      handled.add('site-create');
      createSite();
    }
  }
  function createSite() {
    submit(
      {
        title: 'Create Site',
        body: `<form id="site-form" class="stack" novalidate><div class="notice"><strong>Individual account · Alex Morgan</strong><br>You’ll own this Site. Your personal configurations and datasets stay private.</div><label>Site name (required)<input name="name" required placeholder="e.g. Retail QA" autofocus></label><label>Description (optional)<textarea name="description" rows="3" placeholder="What is this Site for?"></textarea></label>${formActions('Create Site')}</form>`,
      },
      (form) => {
        const name = form.elements.name.value.trim();
        if (!name) {
          formError('Enter a Site name.');
          form.elements.name.focus();
          return;
        }
        const sc = scenarios();
        if (sc === 'site-create-unknown' && !handled.has(sc)) {
          handled.add(sc);
          formError('Creation status is uncertain. Check the original submission before trying again.');
          const create = form.querySelector('[type=submit]');
          const check = document.createElement('button');
          check.type = 'button';
          check.className = 'primary';
          check.textContent = 'Check status';
          create.hidden = true;
          create.disabled = true;
          create.after(check);
          form.elements.name.readOnly = true;
          form.elements.description.readOnly = true;
          check.onclick = () => {
            check.remove();
            create.hidden = false;
            create.disabled = false;
            create.textContent = 'Create Site';
            form.elements.name.readOnly = false;
            form.elements.description.readOnly = false;
            const message = form.querySelector('#site-error');
            message.className = 'notice';
            message.textContent =
              'Status confirmed: the original submission did not create a Site. Review your details before submitting a new request.';
            form.elements.name.focus();
          };
          check.focus();
          return;
        }
        if (sc === 'site-create-error' && !handled.has(sc)) {
          handled.add(sc);
          formError('Couldn’t create this Site. Your details are retained. Try again.');
          form.querySelector('[type=submit]').textContent = 'Try again';
          return;
        }
        if (sc === 'site-create-access' && !handled.has(sc)) {
          handled.add(sc);
          closeModal();
          toast('The destination is no longer available.');
          return;
        }
        let id;
        do {
          id = 'ST-' + String(nextSite++).padStart(6, '0');
        } while (state.sites.some((s) => s.id === id));
        const created = {
          id,
          name,
          description: form.elements.description.value.trim(),
          role: 'Owner',
          owner: 'Alex Morgan',
          members: [
            {
              name: 'Alex Morgan',
              email: 'alex@example.com',
              role: 'Owner',
              joined: new Date().toISOString(),
            },
          ],
          invites: [],
          active: false,
          storageLimit: 500,
          configs: [],
          datasets: [],
          events: [],
        };
        state.sites.push(created);
        save();
        closeModal();
        enterSite(id, 'overview');
        toast(`${name} created.`);
      },
    );
    cancel();
    document.querySelector('[name=name]').focus();
  }
  function overview() {
    const s = site();
    if (!s) return sitesList();
    wrap(
      `${head(esc(s.name), `Shared Site · ${esc(s.role)} access`, canEdit() ? button('Invite members', 'invite', 'primary') : '')}${s.role === 'Read' ? readOnly() : ''}<div class="panel site-identity"><div><h2>Site overview</h2><p>${esc(s.description || 'No description provided.')}</p></div><dl class="meta"><dt>Site Owner</dt><dd>${esc(ownerName(s))}</dd><dt>Site ID</dt><dd>${esc(s.id)}</dd><dt>Your access</dt><dd>${badge(s.role)}</dd></dl></div><div class="stats"><button class="panel stat" data-site-action="workbench"><span class="tile">${icon('layers')}</span><strong>${s.configs.length}</strong><span>Configurations</span><small>View configurations →</small></button><button class="panel stat" data-site-action="datasets"><span class="tile">${icon('db')}</span><strong>${s.datasets.length}</strong><span>Datasets</span><small>View datasets →</small></button></div>${!s.configs.length && !s.datasets.length ? `<div class="panel">${empty('This Site is empty', canEdit() ? 'Create a configuration or invite members to collaborate.' : 'Shared configurations and datasets will appear here when available.', canEdit() ? button('Create configuration', 'create-config', 'primary') : '')}</div>` : ''}<section class="panel between"><div><h2>Members</h2><p>See collaborators and their Site access.</p></div>${button('View members', 'members')}</section>${isOwner() ? `<section class="panel between section-title"><div><h2>Site settings</h2><p>Manage Site details and permanent deletion.</p></div>${button('Site settings', 'settings')}</section>` : ''}`,
    );
    actions({
      invite: inviteMember,
      workbench: () => go('workbench'),
      datasets: () => go('datasets'),
      'create-config': () => go('workbench'),
      members: () => go('members'),
      settings: () => go('settings'),
    });
    if (scenarios() === 'site-invite' && canEdit() && !handled.has('site-invite')) {
      handled.add('site-invite');
      inviteMember();
    }
  }
  function inviteMember() {
    const s = site();
    if (!canEdit()) return;
    submit(
      {
        title: 'Invite members',
        body: `<form id="site-form" class="stack"><div class="notice">Invite to <strong>${esc(s.name)}</strong> · ${esc(s.id)}. Share a recipient-specific link directly.</div><label>Recipient email (required)<input required name="email" type="email" autocomplete="email" placeholder="colleague@example.com"></label><label>Access level<select name="role"><option>Read</option><option>Edit</option></select></label><p>Read allows viewing permitted Site resources. Edit also allows inviting members and deleting configurations and associated datasets.</p><p class="small">The link expires after 21 days or first successful acceptance. No automatic email is sent.</p>${formActions('Create link')}</form>`,
      },
      (form) => {
        if (!canEdit() || site()?.id !== s.id) {
          formError('Your invitation permissions have changed.');
          return;
        }
        const email = form.elements.email.value.trim().toLowerCase();
        const role = form.elements.role.value;
        if (s.members.some((m) => m.email.toLowerCase() === email)) {
          formError('This person is already a member. The Site Owner can change their access.');
          return;
        }
        s.invites ||= [];
        s.invites = s.invites.filter((i) => i.email.toLowerCase() !== email);
        const token = `${s.id}-${Date.now()}`;
        const invite = {
          token,
          email,
          role,
          inviter: 'Alex Morgan',
          expiry: new Date(Date.now() + 21 * 86400000).toISOString(),
        };
        s.invites.push(invite);
        save();
        closeModal();
        const link = new URL('https://dataconfig.example/invite/' + token);
        modal(
          'Invitation link created',
          `<div class="stack"><p>Share this link with ${esc(email)}. It grants ${role} access to ${esc(s.name)} and expires ${new Date(invite.expiry).toLocaleDateString()}.</p><label>Invitation link<input id="site-link" readonly value="${esc(link.href)}"></label><div id="copy-feedback" role="status"></div><div class="actions"><button id="site-done">Done</button><button id="site-preview">Preview as recipient</button><button class="primary" id="site-copy">Copy link</button></div></div>`,
        );
        document.querySelector('#site-preview').onclick = () => previewRecipient(s, invite);
        document.querySelector('#site-done').onclick = () => {
          closeModal();
          refresh();
        };
        document.querySelector('#site-copy').onclick = async () => {
          const field = document.querySelector('#site-link');
          try {
            await navigator.clipboard.writeText(field.value);
            if (field.isConnected) document.querySelector('#copy-feedback').textContent = 'Link copied.';
          } catch {
            field.select();
            if (field.isConnected)
              document.querySelector('#copy-feedback').textContent = 'Select and copy the link.';
          }
        };
      },
    );
    cancel();
  }
  function previewRecipient(s, invite) {
    const dialog = modal('Join ' + s.name + '?',
      `<div class="stack"><p class="notice">Recipient preview · Signed in as ${esc(invite.email)}</p>
      <p>${esc(invite.inviter)} invited you to ${esc(s.name)} with <strong>${invite.role}</strong> access.</p>
      <p>This example adds the recipient to the local member list and returns you to your own account.</p>
      <div class="actions"><button onclick="closeModal();refresh()">Cancel</button><button class="primary" id="site-join">Join Site</button></div></div>`);
    dialog.querySelector('#site-join').onclick = () => {
      if (site() !== s || !canEdit() || !s.invites.includes(invite) || Date.parse(invite.expiry) <= Date.now()) {
        closeModal();
        refresh();
        return toast('Invitation unavailable. Request a new link.');
      }
      s.invites = s.invites.filter(item => item !== invite);
      const name = invite.email.split('@')[0].split(/[._-]/).map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
      s.members.push({ name, email: invite.email, role: invite.role, joined: new Date().toISOString() });
      save();
      closeModal();
      go('members');
      toast(name + ' joined ' + s.name + '.');
    };
  }
  function directory() {
    const s = site();
    if (!s) return sitesList();
    s.invites ||= [];
    const owner = canManage(s);
    const sc = scenarios();
    if (sc === 'site-pending' && !handled.has(sc)) {
      handled.add(sc);
      s.invites.push({
        token: 'example-pending',
        email: 'taylor@example.com',
        role: 'Edit',
        inviter: 'Alex Morgan',
        expiry: new Date(Date.now() + 21 * 86400000).toISOString(),
      });
      save();
    }
    const entries = s.members || [];
    wrap(
      `${head('Members', `Collaborators in ${esc(s.name)} and their current access.`, canEdit() ? button('Invite members', 'invite', 'primary') : '')}<div class="notice">${owner ? 'As Site Owner, you can change or revoke existing permissions and manage pending invitations.' : 'Only the Site Owner can change or revoke existing access.'}</div><h2 class="section-title">Current collaborators (${entries.length})</h2><div class="panel list-panel"><table><thead><tr><th>Name</th><th>Site access</th>${owner ? '<th>Joined</th><th class="right">Actions</th>' : ''}</tr></thead><tbody>${entries.map((m, i) => `<tr><td><strong>${esc(m.name)}</strong>${m.email === 'alex@example.com' ? '<small> · You</small>' : ''}</td><td>${badge(m.role)}</td>${owner ? `<td>${m.joined ? new Date(m.joined).toLocaleDateString() : 'Dec 14, 2026'}</td><td class="right">${m.role === 'Owner' ? '—' : `<div class="actions"><button data-change="${i}">Change access</button><button data-remove="${i}">Remove</button></div>`}</td>` : ''}</tr>`).join('')}</tbody></table></div>${owner ? `<h2 class="section-title">Pending invitations (${s.invites.length})</h2>${s.invites.length ? `<div class="panel list-panel"><table><thead><tr><th>Recipient</th><th>Offered access</th><th>Inviter</th><th>Expires</th><th></th></tr></thead><tbody>${s.invites.map((i, n) => `<tr><td>${esc(i.email)}</td><td>${badge(i.role)}</td><td>${esc(i.inviter)}</td><td>${new Date(i.expiry).toLocaleDateString()}</td><td><button data-revoke="${n}">Revoke invitation</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="panel"><p>No pending invitations.</p></div>`}` : ''}`,
    );
    actions({ invite: inviteMember });
    app.querySelectorAll('[data-change]').forEach(
      (b) =>
        (b.onclick = () => {
          const m = entries[+b.dataset.change];
          submit(
            {
              title: 'Change access',
              body: `<form id="site-form" class="stack"><p>Change access for ${esc(m.name)} in ${esc(s.name)}. The update takes effect immediately.</p><label>Site access<select name="role"><option ${m.role === 'Read' ? 'selected' : ''}>Read</option><option ${m.role === 'Edit' ? 'selected' : ''}>Edit</option></select></label>${formActions('Save access')}</form>`,
            },
            (f) => {
              if (!isOwner()) return;
              m.role = f.elements.role.value;
              if (m.role === 'Read') s.invites = s.invites.filter((i) => i.inviter !== m.name);
              save();
              closeModal();
              refresh();
              toast('Access updated.');
            },
          );
          cancel();
        }),
    );
    app.querySelectorAll('[data-remove]').forEach(
      (b) =>
        (b.onclick = () => {
          const m = entries[+b.dataset.remove];
          confirmAction(
            'Remove member',
            `${esc(m.name)} will immediately lose access to ${esc(s.name)}, including previous links and downloads. Outstanding invitations for this member will be revoked.`,
            'Remove member',
            () => {
              if (!isOwner()) return;
              s.members = s.members.filter((x) => x !== m);
              s.invites = s.invites.filter((i) => i.email !== m.email && i.inviter !== m.name);
              save();
              refresh();
              toast('Member removed.');
            },
          );
        }),
    );
    app.querySelectorAll('[data-revoke]').forEach(
      (b) =>
        (b.onclick = () => {
          const i = s.invites[+b.dataset.revoke];
          confirmAction(
            'Revoke invitation',
            `The invitation for ${esc(i.email)} will no longer grant access to ${esc(s.name)}. Any existing membership remains in place.`,
            'Revoke invitation',
            () => {
              if (!isOwner()) return;
              s.invites = s.invites.filter((x) => x !== i);
              save();
              refresh();
              toast('Invitation revoked.');
            },
          );
        }),
    );
  }
  function confirmAction(title, msg, label, fn) {
    modal(
      title,
      `<div class="stack"><p>${msg}</p><div class="actions"><button id="site-cancel">Cancel</button><button class="danger" id="site-confirm">${label}</button></div></div>`,
    );
    cancel();
    document.querySelector('#site-cancel').focus();
    document.querySelector('#site-confirm').onclick = () => {
      closeModal();
      fn();
    };
  }
  function settings() {
    const s = site();
    if (!s) return sitesList();
    if (!isOwner()) {
      toast('Only the Site Owner can access settings.');
      go('overview');
      return;
    }
    wrap(
      `${head('Site settings', `Manage ${esc(s.name)} · ${esc(s.id)}`)}<section class="panel form-panel stack"><h2>Site details</h2><dl class="meta"><dt>Site Owner</dt><dd>${esc(s.owner)}</dd><dt>Site ID</dt><dd>${esc(s.id)}</dd></dl><form id="site-settings" class="stack" novalidate><label>Site name (required)<input name="name" required value="${esc(s.name)}"></label><label>Description (optional)<textarea name="description" rows="4">${esc(s.description || '')}</textarea></label><div id="site-error" role="alert" class="notice error" hidden></div><div class="actions"><button type="reset">Cancel changes</button><button type="submit" class="primary">Save changes</button></div></form></section><section class="panel danger-panel form-panel stack section-title"><h2>Delete Site</h2><p>Deleting this Site permanently removes its configurations, generation sessions, history and datasets for everyone. Access ends immediately.</p>${s.active || scenarios() === 'site-delete-active' ? '<div class="notice error">A generation run is active in this Site. Wait until the run ends before deleting this Site.</div>' : ''}<div class="actions">${button('Delete Site', 'delete', 'danger')}</div></section>`,
    );
    document.querySelector('#site-settings').onsubmit = (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const n = f.elements.name.value.trim();
      if (!n) {
        formError('Enter a Site name.');
        f.elements.name.focus();
        return;
      }
      if (!isOwner() || site()?.id !== s.id) {
        go('overview');
        return;
      }
      if (scenarios() === 'site-settings-error' && !handled.has('site-settings-error')) {
        handled.add('site-settings-error');
        formError('Couldn’t save changes. Try again.');
        return;
      }
      s.name = n;
      s.description = f.elements.description.value.trim();
      save();
      refresh();
      toast('Site details saved.');
    };
    actions({ delete: () => deleteSite(s) });
    if (
      ['site-delete', 'site-delete-active', 'site-delete-error', 'site-delete-unknown'].includes(
        scenarios(),
      ) &&
      !handled.has('delete-open')
    ) {
      handled.add('delete-open');
      deleteSite(s);
    }
  }
  function deleteSite(s) {
    if (s.active || (scenarios() === 'site-delete-active' && !handled.has('active-ended'))) {
      modal(
        'Site deletion blocked',
        `<div class="stack"><div class="notice error">A generation run is active in ${esc(s.name)}. Finish or stop the run before reviewing Site deletion again.</div><div class="actions"><button id="site-cancel">Back</button><button class="primary" id="site-progress">View Generation Progress</button></div></div>`,
      );
      cancel();
      document.querySelector('#site-progress').onclick = () => {
        closeModal();
        modal(
          'Generation Progress',
          `<div class="stack"><div class="notice">${esc(s.configs[0]?.name || s.name)} · Generation in progress</div><p>After generation ends, return to Site settings for a new deletion review.</p><button class="primary" id="site-end-run">Return after run completes</button></div>`,
        );
        document.querySelector('#site-end-run').onclick = () => {
          handled.add('active-ended');
          s.active = false;
          save();
          closeModal();
          refresh();
        };
      };
      return;
    }
    submit(
      {
        title: 'Permanently delete Site',
        body: `<form id="site-form" class="stack"><div class="notice error"><strong>${esc(s.name)}</strong> · ${esc(s.id)}<br>Site Owner: ${esc(s.owner)}<br>${s.configs.length} configurations · ${s.datasets.length} datasets</div><p>Configurations, generation sessions, history and datasets including ZIP files will be permanently removed for everyone. Access, pending invitations and existing download links end immediately. Personal originals and independent copies elsewhere are unaffected. Backups and replicas are purged within 30 calendar days. Restoration is unavailable.</p><label>Type DELETE<input name="confirmation" required autocomplete="off"></label><div id="site-error" class="notice error" role="alert" hidden></div><div class="actions"><button type="button" id="site-cancel">Cancel</button><button type="submit" class="danger" disabled>Permanently delete Site</button></div></form>`,
      },
      (f) => {
        if (f.elements.confirmation.value !== 'DELETE') return;
        if (!isOwner() || site()?.id !== s.id) {
          closeModal();
          go('overview');
          return;
        }
        if (s.active) {
          closeModal();
          deleteSite(s);
          return;
        }
        const sc = scenarios();
        if (sc === 'site-delete-unknown' && !handled.has(sc)) {
          handled.add(sc);
          formError('Deletion status is uncertain. Check the original submission before trying again.');
          const remove = f.querySelector('[type=submit]');
          const check = document.createElement('button');
          check.type = 'button';
          check.className = 'primary';
          check.textContent = 'Check status';
          remove.hidden = true;
          remove.disabled = true;
          remove.after(check);
          f.elements.confirmation.readOnly = true;
          check.onclick = () => {
            closeModal();
            modal(
              'Deletion status confirmed',
              `<div class="stack"><p>The original request did not delete ${esc(s.name)}. The Site and its resources remain available. A fresh deletion review is required before submitting another request.</p><div class="actions"><button id="site-cancel">Close</button><button class="primary" id="site-review-again">Review deletion again</button></div></div>`,
            );
            cancel();
            document.querySelector('#site-cancel').focus();
            document.querySelector('#site-review-again').onclick = () => {
              closeModal();
              deleteSite(s);
            };
          };
          check.focus();
          return;
        }
        if (sc === 'site-delete-error' && !handled.has(sc)) {
          handled.add(sc);
          formError('Deletion failed. Try again.');
          f.querySelector('[type=submit]').textContent = 'Try again';
          return;
        }
        state.sites = state.sites.filter((x) => x.id !== s.id);
        save();
        closeModal();
        personal('sites');
        toast(`${s.name} deleted.`);
      },
    );
    cancel();
    document.querySelector('#site-cancel').focus();
    document.querySelector('[name=confirmation]').oninput = (e) => {
      document.querySelector('#site-form [type=submit]').disabled = e.target.value !== 'DELETE';
    };
  }
  function accept(token) {
    const sc = scenarios();
    const fixtureSite = state.pendingSite || state.sites.find((s) => s.id === 'ST-004822');
    const source = state.sites.find((s) => s.invites?.some((i) => i.token === token));
    const real = source?.invites.find((i) => i.token === token);
    const fixture = token === 'demo' && sc.startsWith('invite-');
    const s = fixture ? fixtureSite : source;
    const invitation = fixture
      ? {
          email: 'alex@example.com',
          role: 'Edit',
          inviter: 'Sarah Mitchell',
          expiry: new Date(Date.now() + 1209600000).toISOString(),
        }
      : real;
    const wrong =
      (sc === 'invite-wrong' && !state.verified) || (invitation && invitation.email !== 'alex@example.com');
    const invalid =
      !s ||
      !invitation ||
      Date.parse(invitation.expiry) <= Date.now() ||
      ['invite-expired', 'invite-revoked', 'invite-used', 'invite-inviter-revoked'].includes(sc) ||
      handled.has('accepted:' + token);
    const existing =
      (!fixture && s?.members.some((m) => m.email === 'alex@example.com')) || sc === 'invite-existing';
    const content = invalid
      ? `<h1>Invitation unavailable</h1><p>This invitation is no longer available. Ask a Site member for a fresh invitation.</p><div class="actions">${button('Go to Sites', 'sites', 'primary')}</div>`
      : wrong
        ? `<h1>Switch account</h1><p>Sign in with the verified email address associated with this invitation.</p><div class="actions">${button('Go to Sites', 'sites')}${button('Switch account', 'switch', 'primary')}</div>`
        : `<h1>${existing ? 'You’re already a member' : 'Join ' + esc(s.name)}</h1><p>${existing ? 'Your current access remains in place. Contact the Site Owner to request a change.' : 'You have been invited to a shared Site.'}</p><dl class="meta"><dt>Site</dt><dd>${esc(s.name)}</dd><dt>Invited by</dt><dd>${esc(invitation.inviter)}</dd><dt>${existing ? 'Current access' : 'Offered access'}</dt><dd>${badge(existing ? (fixture ? 'Read' : s.role) : invitation.role)}</dd><dt>Signed in as</dt><dd>Alex Morgan</dd><dt>Link expires</dt><dd>${new Date(invitation.expiry).toLocaleDateString()}</dd></dl><div class="actions">${button('Cancel', 'sites')}${button(existing ? 'Open Site' : 'Join Site', 'join', 'primary')}</div>`;
    wrap(`<section class="panel site-invite-card stack">${content}</section>`);
    actions({
      sites: () => personal('sites'),
      switch: () => {
        if (fixture) verifyInvitation();
        else toast('Use the account that received this link.');
      },
      join: () => {
        if (existing && fixture) {
          s.role = 'Read';
          const current = s.members.find((m) => m.email === 'alex@example.com');
          if (current) current.role = 'Read';
          save();
        }
        if (!existing) {
          if (
            sc === 'invite-changed' ||
            Date.parse(invitation.expiry) <= Date.now() ||
            !s.members.some((m) => m.name === invitation.inviter && m.role !== 'Read') ||
            (!fixture && !s.invites.includes(invitation))
          ) {
            handled.add('accepted:' + token);
            accept(token);
            return;
          }
          if (state.pendingSite === s) {
            state.sites.push(s);
            state.pendingSite = null;
          }
          s.role = invitation.role;
          s.members = s.members.filter((m) => m.email !== 'alex@example.com');
          s.members.push({
            name: 'Alex Morgan',
            email: 'alex@example.com',
            role: invitation.role,
            joined: new Date().toISOString(),
          });
          s.invites = (s.invites || []).filter((i) => i.token !== token);
          handled.add('accepted:' + token);
          save();
          toast('You joined ' + s.name + '.');
        }
        enterSite(s.id, 'overview');
      },
    });
  }
  window.renderSites = (page, id) => {
    const scenario = scenarios();
    if (!handled.has('initial-fixtures')) {
      handled.add('initial-fixtures');
      if (scenario === 'sites-empty') state.sites = [];
      if (scenario === 'site-empty' && site()) {
        site().configs = [];
        site().datasets = [];
        site().events = [];
      }
    }
    switch (page) {
      case 'sites':
        sitesList();
        break;
      case 'overview':
        overview();
        break;
      case 'members':
        directory();
        break;
      case 'settings':
        settings();
        break;
      case 'invite':
        accept(id);
        break;
      default:
        sitesList();
    }
  };
})();
