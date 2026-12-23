(() => {
  const b = (label, route, cls = '') =>
    '<button type="button" class="' + cls + '" data-destination="' + route + '">' + label + '</button>';
  const btn = (id, label, cls = '') => '<button id="' + id + '" class="' + cls + '">' + label + '</button>';
  const panel = (body) => '<section class="panel stack">' + body + '</section>';
  const act = (...items) => '<div class="actions">' + items.join('') + '</div>';
  const notice = (message) => '<div class="notice" role="status">' + message + '</div>';
  const bind = (id, fn) => app.querySelector('#' + id)?.addEventListener('click', fn);
  const accountName = () => state.accountName || state.user?.name || 'Alex Morgan';
  const email = () => state.user?.email || 'alex@example.com';
  const member = () => state.signedIn && !!state.activeOrg && state.memberships?.length !== 0;
  const owner = () => member() && state.role === 'Owner' && scenario !== 'revoked-billing';
  const organization = () =>
    state.memberships.find((m) => m.id === state.activeOrg)?.name || 'Northstar Outfitters';
  const runActive = () =>
    !!state.runActive || (['closure-run', 'logout-active'].includes(scenario) && !state.accountRunStopped);
  const prefList = [
    ['support', 'Support replies and status changes'],
    ['generation', 'Authorized generation outcomes'],
    ['sites', 'Authorized Site updates'],
  ];
  const preferences = () => (state.accountPreferences ||= { support: true, generation: true, sites: true });
  let verified = false,
    notificationFilter = 'All',
    checked = false;
  function frame(title, description, body, back = 'account') {
    app.innerHTML =
      '<section class="workspace040 acct040">' +
      (back ? '<p><a href="#' + back + '">← Back</a></p>' : '') +
      heading(title, description) +
      body +
      '</section>';
  }
  function account() {
    frame(
      'Account',
      'Manage your organization account and private preferences.',
      '<div class="acct040-grid">' +
        '<div class="stack">' +
        panel(
          '<div class="between"><h2>Your profile</h2>' +
            b('Edit profile', 'account-profile') +
            '</div><dl><dt>Name</dt><dd>' +
            esc(accountName()) +
            '</dd><dt>Email</dt><dd>' +
            esc(email()) +
            '</dd><dt>Verification</dt><dd><span class="badge">Verified</span></dd><dt>Account type</dt><dd>Organization</dd><dt>Sign-in method</dt><dd>Email and password</dd></dl>',
        ) +
        panel(
          '<h2>Account security</h2><div class="between"><div><h3>Password</h3><p>Request a reset link at your verified email.</p></div>' +
            btn('reset-pass', 'Reset password') +
            '</div><div class="between"><div><h3>Notification preferences</h3><p>Manage optional updates and account messages.</p></div>' +
            b('Preferences', 'notifications-preferences') +
            '</div><div class="between"><div><h3>Session</h3><p>Sign out of this account.</p></div>' +
            b('Sign out', 'account-logout') +
            '</div>',
        ) +
        '</div><div class="stack">' +
        panel(
          '<h2>Memberships and access</h2>' +
            (member()
              ? '<p><strong>' +
                esc(organization()) +
                '</strong> · ' +
                esc(state.role) +
                ' (current)</p><p class="muted">Memberships and Site permissions determine the work you can access.</p>' +
                act(b('My organizations', 'organizations'))
              : notice('You are not currently a member of an organization.')),
        ) +
        panel(
          '<h2>Usage and billing</h2>' +
            (member() ? b('View authorized usage', 'usage') : '<p>No organization usage available.</p>') +
            (owner() ? b('View organization billing', 'billing') : '') +
            b('Account notifications', 'notifications'),
        ) +
        panel(
          '<h2>Close account</h2><p>Permanently close your organization account after required checks.</p>' +
            b('Close account', 'closure', 'danger'),
        ) +
        '</div></div>',
      member() ? 'home' : '',
    );
    bind('reset-pass', () => toast('Reset link requested for the verified account email. Demo only.'));
  }
  function profile() {
    const [first, ...last] = accountName().split(' ');
    frame(
      'Edit profile',
      'Update your personal identity.',
      panel(
        '<form id="profile-form" class="stack"><label>First name (required)<input required name="first" autocomplete="given-name" value="' +
          esc(first) +
          '"></label><label>Last name (required)<input required name="last" autocomplete="family-name" value="' +
          esc(last.join(' ')) +
          '"></label><label>Email (read-only)<input readonly value="' +
          esc(email()) +
          '"></label><p class="muted">Your email, account type and verification are managed separately.</p><p id="profile-error" role="alert"></p>' +
          act(b('Cancel', 'account'), '<button class="primary" type="submit">Save changes</button>') +
          '</form>',
      ),
    );
    app.querySelector('#profile-form').onsubmit = (e) => {
      e.preventDefault();
      const values = new FormData(e.target);
      const first = values.get('first').trim(),
        last = values.get('last').trim();
      if (!first || !last) {
        app.querySelector('#profile-error').textContent = 'Enter both names.';
        return;
      }
      state.accountName = first + ' ' + last;
      if (state.user) state.user.name = state.accountName;
      toast('Profile saved.');
      go('account');
    };
    const discard = (event) => {
      const form = app.querySelector('#profile-form');
      if (form.elements.first.value === first && form.elements.last.value === last.join(' ')) return;
      event.preventDefault();
      event.stopPropagation();
      const d = modal(
        'Discard unsaved changes?',
        '<p>Your saved profile will stay as it was.</p>' +
          act(btn('profile-keep', 'Keep editing'), btn('profile-discard', 'Discard changes', 'danger')),
      );
      d.querySelector('#profile-keep').onclick = closeModal;
      d.querySelector('#profile-discard').onclick = () => {
        closeModal();
        go('account');
      };
      d.querySelector('#profile-keep').focus();
    };
    app.querySelector('[data-destination=account]').addEventListener('click', discard);
    app.querySelector('a[href="#account"]').addEventListener('click', discard);
  }
  function notificationPreferences() {
    frame(
      'Notification preferences',
      'Choose optional in-app updates.',
      panel(
        prefList
          .map(
            ([key, label]) =>
              '<label class="acct040-check"><input type="checkbox" data-pref="' +
              key +
              '"' +
              (preferences()[key] ? ' checked' : '') +
              '>' +
              label +
              '</label>',
          )
          .join('') +
          notice(
            'Verification, security, required retention messages and blocking task messages remain available.',
          ) +
          act(b('Cancel', 'account'), btn('save-prefs', 'Save preferences', 'primary')),
      ),
    );
    bind('save-prefs', () => {
      app.querySelectorAll('[data-pref]').forEach((i) => (preferences()[i.dataset.pref] = i.checked));
      toast('Preferences saved.');
      go('account');
    });
  }
  const messages = [
    {
      id: 'security',
      title: 'Account security update',
      category: 'required',
      time: 'Dec 22, 2026 at 9:18 AM',
      destination: 'account',
    },
    {
      id: 'support',
      title: 'Customer Success replied',
      category: 'support',
      time: 'Dec 21, 2026 at 3:15 PM',
      destination: 'help-requests',
    },
    {
      id: 'generation',
      title: 'Generation completed',
      category: 'generation',
      time: 'Dec 21, 2026 at 10:04 AM',
      destination: 'sites',
      scoped: true,
    },
  ];
  function notifications() {
    state.accountRead ||= {};
    const visibleForScope = (n) =>
      !n.scoped ||
      (member() &&
        organization() === 'Northstar Outfitters' &&
        scenario !== 'notifications-revoked' &&
        !!currentSite()?.access);
    const all = messages.filter((n) => visibleForScope(n) && preferences()[n.category] !== false);
    const list = all.filter((n) => notificationFilter === 'All' || !state.accountRead[n.id]);
    frame(
      'Notifications',
      all.filter((n) => !state.accountRead[n.id]).length + ' unread · private account updates',
      panel(
        '<div class="between"><label>Show<select id="notification-filter"><option>All</option><option' +
          (notificationFilter === 'Unread' ? ' selected' : '') +
          '>Unread</option></select></label>' +
          btn('mark-all', 'Mark all read') +
          '</div>' +
          (list.length
            ? list
                .map(
                  (n) =>
                    '<article class="acct040-message' +
                    (!state.accountRead[n.id] ? ' unread' : '') +
                    '"><div class="between"><div><strong>' +
                    n.title +
                    '</strong><p class="muted">' +
                    n.time +
                    ' · ' +
                    (state.accountRead[n.id] ? 'Read' : 'Unread') +
                    '</p></div><button data-open="' +
                    n.id +
                    '">Open</button></div><button data-read="' +
                    n.id +
                    '">' +
                    (state.accountRead[n.id] ? 'Mark unread' : 'Mark read') +
                    '</button></article>',
                )
                .join('')
            : notice('You’re all caught up.')) +
          b('Notification preferences', 'notifications-preferences'),
      ),
    );
    app.querySelector('#notification-filter').onchange = (e) => {
      notificationFilter = e.target.value;
      notifications();
    };
    bind('mark-all', () => {
      all.forEach((n) => (state.accountRead[n.id] = true));
      notifications();
    });
    app.querySelectorAll('[data-read]').forEach(
      (i) =>
        (i.onclick = () => {
          state.accountRead[i.dataset.read] = !state.accountRead[i.dataset.read];
          notifications();
        }),
    );
    app.querySelectorAll('[data-open]').forEach(
      (i) =>
        (i.onclick = () => {
          const n = list.find((n) => n.id === i.dataset.open);
          if (!visibleForScope(n)) {
            toast('This update is no longer available.');
            return notifications();
          }
          state.accountRead[n.id] = true;
          go(n.destination);
        }),
    );
  }
  function usage() {
    if (!member())
      return frame(
        'Usage unavailable',
        'Current organization access is required.',
        panel(b('Account', 'account')),
      );
    const level = { 'storage-80': 80, 'storage-90': 90, 'storage-100': 100 }[scenario] || 64;
    frame(
      'Usage',
      organization() + ' · Authorized illustrative usage',
      '<div class="acct040-grid">' +
        panel(
          '<h2>Storage</h2><div class="between"><strong class="acct040-value">' +
            level +
            '%</strong><span>of available allocation</span></div><progress max="100" value="' +
            level +
            '" aria-label="Storage used"></progress>' +
            (level >= 80
              ? notice(
                  level === 100
                    ? 'Storage full. New work requiring additional storage is blocked. Existing authorized datasets remain accessible.'
                    : 'Storage is ' + level + '% full. Manage authorized datasets to free space.',
                )
              : '<p>Storage capacity is available.</p>') +
            act(b('Manage Datasets', currentSite()?.access ? 'datasets' : 'sites')),
        ) +
        panel(
          '<h2>Beta credits</h2><p>Credits represent nonmonetary generation capacity where eligible.</p><p class="muted">Availability is checked for the current request and authorization.</p><h2>Lifetime activity</h2><p>Authorized activity metrics remain distinct from retained storage.</p>',
        ) +
        '</div>' +
        panel(
          '<h2>Usage context</h2><p>Illustrative allocation states. Organization metering, entitlement, limits and commercial rates remain subject to approval.</p>' +
            (owner() ? b('View billing', 'billing') : ''),
        ),
    );
  }
  function billing() {
    if (!owner())
      return frame(
        'Billing unavailable',
        'Only the current organization Owner can access this destination.',
        panel(
          notice('Your billing access is no longer available or you are not the current Owner.') +
            b('Return to account', 'account'),
        ),
      );
    frame(
      'Billing',
      organization() + ' · Current Owner',
      panel(
        '<h2>Organization billing</h2><dl><dt>Account</dt><dd>' +
          esc(organization()) +
          '</dd><dt>Eligibility</dt><dd>Current Owner</dd><dt>Billing plan and invoice details</dt><dd>Pending commercial definition</dd></dl>' +
          notice(
            'This is an illustrative Owner-only destination. Pricing, metering, payment and spending policies remain unresolved.',
          ) +
          act(b('View usage', 'usage'), b('Account', 'account')),
      ),
    );
  }
  function stopRun(next) {
    const d = modal(
      'Stop this generation?',
      '<p>Stopping ends the current generation. A new generation would require a separately approved request.</p>' +
        act(btn('keep-run', 'Keep running'), btn('cancel-run', 'Stop run', 'danger')),
    );
    d.querySelector('#keep-run').onclick = closeModal;
    d.querySelector('#cancel-run').onclick = () => {
      state.runActive = false;
      state.runStatus = 'Cancelled';
      state.accountRunStopped = true;
      closeModal();
      toast('Run cancellation confirmed.');
      next();
    };
    d.querySelector('#keep-run').focus();
  }
  function doSignOut() {
    state.signedIn = false;
    state.preview = null;
    state.accountRead = {};
    verified = false;
    window.clearHelpSession?.();
    go('signed-out');
    toast('Signed out.');
  }
  function logout() {
    frame(
      'Sign out',
      'Review your current session.',
      panel(
        '<h2>' +
          (runActive() ? 'A generation is still running' : 'Sign out of this session?') +
          '</h2><p>' +
          (runActive()
            ? 'Finish the current generation or explicitly stop it before signing out.'
            : 'Your saved and authorized work remains available after sign-in.') +
          '</p>' +
          act(
            b(runActive() ? 'Return to run' : 'Cancel', runActive() ? 'run-progress' : 'account'),
            btn('signout', runActive() ? 'Stop run and sign out' : 'Sign out', 'primary'),
          ),
      ),
    );
    bind('signout', () => (runActive() ? stopRun(doSignOut) : doSignOut()));
  }
  function requiresTransfer() {
    return (
      !state.accountClosed &&
      !!((state.role === 'Owner' && member()) || state.memberships?.some((m) => m.role === 'Owner'))
    );
  }
  function closure() {
    frame(
      'Close account',
      'Verify your identity before account closure.',
      panel(
        '<h2>Verify identity</h2><p>Complete the illustrative reauthentication step.</p><form id="closure-form" class="stack"><label>Password (required)<input type="password" required autocomplete="current-password" name="password"></label>' +
          act(
            '<button type="button" data-destination="account">Cancel</button>',
            '<button type="submit" class="primary">Verify identity</button>',
          ) +
          '</form>',
      ),
    );
    app.querySelector('#closure-form').onsubmit = (e) => {
      e.preventDefault();
      e.target.reset();
      verified = true;
      go('closure-review');
    };
  }
  function closureReview() {
    if (!verified && !['closure-owner', 'closure-ready', 'closure-run', 'closure-unknown'].includes(scenario))
      return closure();
    if (runActive()) {
      frame(
        'Active generation',
        'Finish or confirm cancellation before continuing account closure.',
        panel(act(b('Return to run', 'run-progress'), btn('closure-stop', 'Stop run', 'danger'))),
      );
      return bind('closure-stop', () => stopRun(closureReview));
    }
    if (requiresTransfer()) {
      return frame(
        'Ownership transfer required',
        'Resolve all Organization Owner responsibilities before account closure.',
        panel(
          '<h2>Current ownership</h2><p>' +
            esc(organization()) +
            ' · Owner</p><p>Each organization requires an accepted transfer to a current Member or Administrator. Review and complete ownership transfer before returning.</p>' +
            act(b('Cancel', 'account'), '<a href="WF-039.html#transfer">Review ownership transfer</a>'),
        ),
      );
    }
    frame(
      'Review account closure',
      'Permanently close your organization account.',
      panel(
        '<h2>What will be deleted</h2><ul><li>Your account and private account profile</li><li>Personal account settings and applicable private account data</li><li>Your account access credentials</li></ul><p>Access ends immediately after confirmation. Applicable private data, backups and replicas are purged within 30 calendar days.</p><h2>What the organization keeps</h2><p>Organization Sites, configurations, datasets and contribution history remain. Each Site you manage passes to its longest-serving remaining Site member, or to the Organization Owner if no Site members remain.</p><label>Type DELETE to confirm<input id="closure-word" autocomplete="off"></label><p id="closure-error" role="alert"></p>' +
          act(
            b('Cancel', 'account'),
            '<button id="closure-final" class="danger" disabled>Permanently close account</button>',
          ),
      ),
    );
    const word = app.querySelector('#closure-word'),
      final = app.querySelector('#closure-final');
    word.oninput = () => (final.disabled = word.value !== 'DELETE');
    app.querySelector('[data-destination=account]').focus();
    final.onclick = () => {
      if (word.value !== 'DELETE' || runActive() || requiresTransfer()) return;
      if (scenario === 'closure-unknown' && !checked) {
        final.disabled = true;
        word.disabled = true;
        app.querySelector('#closure-error').textContent =
          'Closure outcome could not be confirmed. Check the original attempt.';
        final.insertAdjacentHTML('afterend', btn('closure-check', 'Check status', 'primary'));
        return bind('closure-check', () => {
          checked = true;
          closureReview();
          toast('Closure was not accepted. Confirm again to proceed.');
        });
      }
      const d = modal(
        'Confirm permanent closure',
        '<p>Confirm closure of your account and the listed private data.</p>' +
          act(btn('closure-cancel', 'Cancel'), btn('closure-accept', 'Close account', 'danger')),
      );
      d.querySelector('#closure-cancel').onclick = closeModal;
      d.querySelector('#closure-accept').onclick = () => {
        if (runActive() || requiresTransfer()) {
          closeModal();
          return closureReview();
        }
        state.accountClosed = true;
        state.signedIn = false;
        state.preview = null;
        state.accountRead = {};
        state.accountPreferences = {};
        state.accountName = '';
        state.accountNotifications = [];
        state.activeOrg = null;
        state.memberships = [];
        verified = false;
        window.clearHelpSession?.();
        closeModal();
        go('signed-out');
      };
      d.querySelector('#closure-cancel').focus();
    };
  }
  function signedOut() {
    frame(
      state.accountClosed ? 'Account closure confirmed' : 'Signed out',
      state.accountClosed ? 'Your account access has ended.' : 'Your session has ended.',
      panel(
        '<p>' +
          (state.accountClosed
            ? 'Applicable private data is scheduled for deletion within 30 calendar days.'
            : 'Sign in to return to authorized work.') +
          '</p>' +
          act(
            '<a href="WF-038.html#login">Sign in</a>',
            b('Help', 'help'),
            b('Report a security or privacy issue', 'help-report'),
          ),
      ),
      null,
    );
  }
  function retention() {
    frame(
      'Account inactivity and retention',
      'Organization account exception remains under review.',
      panel(
        '<h2>Free-account retention</h2><p>For eligible inactive free accounts the required warning is sent on day 60, a reminder on day 83 and permanent deletion occurs on day 90.</p>' +
          notice(
            'Organization ownership and retention eligibility require resolution before this policy can apply to an organization account.',
          ),
      ),
    );
  }
  function render(page) {
    if (!state.signedIn && page !== 'signed-out') return signedOut();
    const handlers = {
      account,
      'account-profile': profile,
      'notifications-preferences': notificationPreferences,
      notifications,
      usage,
      billing,
      'account-logout': logout,
      closure,
      'closure-review': closureReview,
      'signed-out': signedOut,
      'account-retention': retention,
    };
    return (handlers[page] || account)();
  }
  register(
    'Account and session',
    [
      ['Account', 'account'],
      ['Edit profile', 'account-profile'],
      ['Notification preferences', 'notifications-preferences'],
      ['Notifications', 'notifications'],
      ['Access loss on notification', 'notifications', 'notifications-revoked'],
      ['Sign out', 'account-logout'],
      ['Active run sign-out', 'account-logout', 'logout-active'],
      ['Signed out', 'signed-out', 'guest'],
    ],
    render,
  );
  register(
    'Usage, billing and closure',
    [
      ['Usage', 'usage'],
      ['Storage at 80%', 'usage', 'storage-80'],
      ['Storage at 90%', 'usage', 'storage-90'],
      ['Full storage', 'usage', 'storage-100'],
      ['Organization billing', 'billing'],
      ['Revoked billing link', 'billing', 'revoked-billing'],
      ['Verify identity', 'closure'],
      ['Active generation before closure', 'closure-review', 'closure-run', 'member'],
      ['Transfer prerequisite', 'closure-review', 'closure-owner'],
      ['Closure review', 'closure-review', 'closure-ready', 'member'],
      ['Uncertain closure', 'closure-review', 'closure-unknown', 'member'],
      ['Retention eligibility', 'account-retention'],
    ],
    render,
  );
})();

(function () {
  const topics = ['Getting started', 'Workbench', 'Datasets', 'Sites', 'Usage'];
  const categories = [
    'Account access',
    'Workbench',
    'Generation',
    'Datasets and downloads',
    'Sites and permissions',
    'Usage',
    'Other',
  ];
  const statuses = ['Received', 'In progress', 'Awaiting your reply', 'Resolved', 'Closed'];
  const warning = 'Leave out passwords, access codes, private links, customer records and file contents.';
  const signed = () => state.signedIn && !scenario.startsWith('guest');
  const authorizedReference = () =>
    signed() &&
    !!state.activeOrg &&
    state.memberships?.length !== 0 &&
    !!currentSite()?.access &&
    scenario !== 'reference-revoked';
  const accountEmail = () => state.user?.email || 'alex@example.com';
  let draft = {},
    verified = false,
    reply = '',
    status = 'Awaiting your reply',
    query = '',
    filter = 'All statuses',
    attempt = 'support',
    accepted = false,
    scoped = false,
    fixed = false;
  const btn = (label, action, primary = false) =>
    '<button type="button" class="' +
    (primary ? 'primary' : '') +
    '" data-help="' +
    action +
    '">' +
    label +
    '</button>';
  const field = (label, name, type = 'text', required = false, value = '') =>
    '<label>' +
    label +
    (required ? ' (required)' : '') +
    '<input name="' +
    name +
    '" type="' +
    type +
    '" ' +
    (required ? 'required' : '') +
    ' value="' +
    esc(value) +
    '"></label>';
  const select = (label, name, items, value) =>
    '<label>' +
    label +
    '<select name="' +
    name +
    '">' +
    items
      .map((item) => '<option ' + (item === value ? 'selected' : '') + '>' + esc(item) + '</option>')
      .join('') +
    '</select></label>';
  const area = (label, name, value = '') =>
    '<label>' +
    label +
    ' (required)<textarea name="' +
    name +
    '" required rows="5">' +
    esc(value) +
    '</textarea></label>';
  const actions = (...items) => '<div class="actions">' + items.join('') + '</div>';
  const notice = (message) => '<div class="notice" role="status">' + message + '</div>';
  const contacts = () =>
    '<div class="panel"><h2>Contact us</h2><p>Choose the appropriate destination.</p>' +
    actions(
      btn('Get support', 'support', true),
      signed() ? btn('Give feedback', 'feedback') : '',
      btn('Report a security or privacy issue', 'report'),
      btn(signed() ? 'My support requests' : 'Find your request', signed() ? 'help-requests' : 'help-find'),
    ) +
    '</div>';
  const form = (body, label) =>
    '<form id="help-form">' +
    body +
    '<p id="help-error" role="alert"></p>' +
    actions(btn('Cancel', 'cancel'), '<button class="primary" type="submit">' + label + '</button>') +
    '</form>';
  const wrap = (title, desc, body) => {
    app.innerHTML =
      '<section class="workspace040 help040"><header class="intro"><h1 tabindex="-1">' +
      title +
      '</h1><p>' +
      desc +
      '</p></header>' +
      body +
      '</section>';
  };
  const panel = (body) => '<div class="panel">' + body + '</div>';
  const navigate = (page) => go(page);
  const destination = (kind) =>
    kind === 'report'
      ? 'Restricted CISO intake'
      : kind === 'feedback'
        ? 'Product feedback · COO'
        : 'Customer Success';
  const reset = () => {
    draft = {};
    reply = '';
    accepted = false;
  };
  const choose = (key) => {
    const next = () => {
      reset();
      if (key === 'cancelled') return safeReturn();
      if (key === 'feedback' && !signed()) {
        toast('Sign in to give feedback.');
        return navigate('help');
      }
      navigate(key === 'support' && !signed() && !verified ? 'help-recovery' : 'help-' + key);
    };
    if (app.querySelector('textarea')?.value || draft.description) {
      modal(
        'Discard this draft?',
        '<p>Your entered text will be cleared.</p>' +
          actions(btn('Keep editing', 'discard-no'), btn('Discard draft', 'discard-yes', true)),
      );
      document.querySelector('[data-help="discard-no"]').onclick = closeModal;
      document.querySelector('[data-help="discard-yes"]').onclick = () => {
        closeModal();
        next();
      };
    } else next();
  };
  const safeReturn = () => {
    const target = state.helpReturn;
    const allowed = signed()
      ? ['home', 'sites', 'usage', 'billing', 'account', 'account-profile', 'switch-run']
      : ['signed-out'];
    navigate(allowed.includes(target) ? target : signed() ? 'home' : 'help');
  };
  function renderHelp(page) {
    const activeScenario = scenario || '';
    if (page === 'help-detail' && activeScenario === 'thread-denied') {
      wrap(
        'Request unavailable',
        'Check the request reference or use the original verified account.',
        contacts(),
      );
      return;
    }
    if (!signed() && page === 'help-requests') return navigate('help-find');
    if (!signed() && page === 'help-recovery-verify' && !draft.email) draft.email = 'alex@example.com';
    if (!signed() && page === 'help-review' && attempt === 'feedback') return navigate('help');
    if (!signed() && page === 'help-review' && attempt === 'support' && (!verified || scoped))
      return navigate('help-recovery');
    if (!signed() && page === 'help-support' && scoped) return navigate('help-recovery');
    if (!signed() && page === 'help-recovery') verified = false;
    if (!state.seedStatus && ['resolved', 'closed'].includes(activeScenario)) {
      status = activeScenario === 'resolved' ? 'Resolved' : 'Closed';
      state.seedStatus = true;
    }
    const expired = activeScenario === 'guest-verify-expired' && !state.resent;
    if (activeScenario === 'reference-revoked' && !state.referenceRemoved)
      draft.reference = 'Dataset DS-1048';
    if (['review-example', 'reference-revoked', 'send-failed'].includes(activeScenario) && !draft.description)
      draft = {
        category: 'Datasets and downloads',
        subject: 'ZIP verification failed twice',
        description: 'Retry verification showed the same error. I expected the ZIP to download.',
        reference: draft.reference || 'None',
      };
    if (['reply-example', 'reply-unknown', 'reply-failed', 'reply-update'].includes(activeScenario) && !reply)
      reply = 'Yes, verification failed twice.';
    if (expired) verified = false;
    let submit;
    switch (page) {
      case 'help':
      case 'help-search': {
        if (activeScenario === 'search-empty' && !query) query = 'unmatched query';
        const results = topics.filter(
          (t) =>
            t.toLowerCase().includes(query.toLowerCase()) ||
            (t === 'Datasets' && /zip|download|verification/i.test(query)),
        );
        const failure = activeScenario === 'search-error' && !fixed;
        const content =
          page === 'help-search'
            ? failure
              ? notice('Help could not be loaded.') + btn('Retry', 'retry')
              : results.length
                ? notice(results.length + ' matching topics') +
                  '<div class="help-grid">' +
                  results.map((t) => btn(t, 'topic-' + t)).join('') +
                  '</div>'
                : notice('No matching help. Try a shorter search or browse topics below.')
            : '';
        wrap(
          'Help',
          'Find guidance or contact the appropriate team.',
          panel(
            '<form id="help-form">' +
              field('Search help', 'query', 'search', false, query) +
              '<div>' +
              btn('Search', 'search', true) +
              '</div></form>' +
              content +
              '<h2>Browse help topics</h2><div class="help-grid">' +
              topics.map((t) => btn(t, 'topic-' + t)).join('') +
              '</div>',
          ) + contacts(),
        );
        submit = (f) => {
          query = f.elements.query.value;
          navigate('help-search');
        };
        break;
      }
      case 'help-topic': {
        const guidance = {
          'Getting started': [
            'Create your first configuration',
            'Choose New Configuration, then start from a template, import a schema or describe your tables. Choose a Site where you have Edit or Owner access.',
          ],
          Workbench: [
            'Resume a draft',
            'Open Workbench and select Resume on your draft. Review the saved step and approve a version before generating data.',
          ],
          Datasets: [
            'Download verification',
            'If ZIP verification fails, retry from the original dataset. If Site access changed, ask the Site Owner to check your permissions.',
          ],
          Sites: [
            'Open a shared Site',
            'Choose Sites and follow the Site name. Check your access in the header. Only the Site Owner can change existing member access.',
          ],
          Usage: [
            'Check available capacity',
            'Open Usage from your account menu. Credits cover new generation. Downloading a saved ZIP does not use credits.',
          ],
        };
        const topic = topics.includes(query) ? query : 'Datasets';
        const [heading, text] = guidance[topic];
        wrap(
          topic,
          'Guidance for the selected topic.',
          panel(
            '<h2>' +
              heading +
              '</h2><p>' +
              text +
              '</p>' +
              actions(btn('Return to task', 'return'), btn('Back to Help', 'help')),
          ) + contacts(),
        );
        break;
      }
      case 'help-recovery':
      case 'help-find':
        wrap(
          page === 'help-find' ? 'Find your request' : 'Account access help',
          'Verify a reachable reply address to proceed. Identification is limited to the selected support task.',
          panel(
            form(
              (page === 'help-find' ? field('Request reference', 'reference', 'text', true) : '') +
                field('Reply email', 'email', 'email', true, draft.email || '') +
                notice('A single-use expiring link checks contactability.'),
              'Send verification link',
            ),
          ) + contacts(),
        );
        submit = (f) => {
          draft = { email: f.elements.email.value };
          attempt = 'support';
          verified = false;
          state.supportRef = f.elements.reference?.value.trim();
          scoped = page === 'help-find';
          navigate('help-recovery-verify');
        };
        break;
      case 'help-recovery-verify':
        wrap(
          'Check your email',
          'If the details match, check your email for a verification link.',
          panel(
            notice(
              expired
                ? 'Your verification link expired. Resend or change address.'
                : 'Open the single-use link to verify your reply address.',
            ) +
              actions(
                btn('Resend', 'resend'),
                btn('Change address', scoped ? 'help-find' : 'help-recovery'),
                expired ? '' : btn('Preview verified link', 'verify', true),
              ),
          ) + contacts(),
        );
        break;
      case 'help-support':
      case 'help-feedback':
      case 'help-report': {
        const kind = page.slice(5);
        if (attempt !== kind) draft = {};
        attempt = kind;
        if (kind === 'support' && !signed() && !verified) {
          navigate('help-recovery');
          return;
        }
        if (kind === 'feedback' && !signed()) {
          navigate('help');
          return;
        }
        let fields =
          kind === 'support'
            ? '<label>Verified reply email<input readonly value="' +
              esc(signed() ? accountEmail() : draft.email || '') +
              '"></label>' +
              select(
                'Category (required)',
                'category',
                signed() ? categories : ['Account access'],
                draft.category || (signed() ? 'Datasets and downloads' : 'Account access'),
              ) +
              field('Subject', 'subject', 'text', true, draft.subject || '') +
              area('Description', 'description', draft.description) +
              '<p>Describe what happened, what you expected and what you tried.</p>'
            : kind === 'feedback'
              ? select('Category (required)', 'category', ['Idea', 'Usability', 'Other'], draft.category) +
                field('Subject (optional)', 'subject', 'text', false, draft.subject || '') +
                area('Message', 'description', draft.description) +
                '<label><span><input type="checkbox" name="consent" style="width:auto" ' +
                (draft.consent ? 'checked' : '') +
                '> Customer Success may contact me about this feedback</span></label><p>The product team reviews suggestions. A response or roadmap change is not guaranteed.</p>'
              : select(
                  'Issue type (required)',
                  'category',
                  ['Unexpected access or exposure', 'Possible vulnerability', 'Privacy concern', 'Other'],
                  draft.category,
                ) +
                area('Short description', 'description', draft.description) +
                field('Feature name (optional)', 'feature', 'text', false, draft.feature || '') +
                field('Approximate occurrence time (optional)', 'time', 'text', false, draft.time || '') +
                field('Reply email (optional)', 'email', 'email', false, draft.email || '') +
                '<p>If you omit contact details, you can check receipt only during this session.</p>';
        if (kind === 'support' && authorizedReference())
          fields +=
            select(
              'Related item (optional)',
              'reference',
              ['None', 'Dataset DS-1042', 'Run RN-1024'],
              draft.reference,
            ) + '<p>A reference provides no additional workspace access.</p>';
        wrap(
          kind === 'support'
            ? '1 of 2 · Describe the issue'
            : kind === 'feedback'
              ? 'Give feedback'
              : 'Report a security or privacy issue',
          destination(kind),
          panel(
            notice(
              kind === 'report'
                ? 'Describe what you noticed without copying anyone’s records, passwords, links or file contents.'
                : warning,
            ) + form(fields, kind === 'support' ? 'Review request' : 'Review ' + kind),
          ) + contacts(),
        );
        submit = (f) => {
          const values = Object.fromEntries(new FormData(f));
          if (!values.description?.trim() || (kind === 'support' && !values.subject?.trim())) {
            document.querySelector('#help-error').textContent = 'Complete the required fields.';
            f.querySelector('[name="description"]').focus();
            return;
          }
          draft = { ...draft, ...values, consent: !!values.consent };
          navigate('help-review');
        };
        break;
      }
      case 'help-review':
        wrap(
          '2 of 2 · Review and send',
          'Review the complete content before submitting.',
          panel(
            '<dl><dt>Recipient</dt><dd>' +
              destination(attempt) +
              '</dd><dt>Reply address</dt><dd>' +
              esc(
                attempt === 'support'
                  ? signed()
                    ? accountEmail()
                    : draft.email || ''
                  : attempt === 'feedback'
                    ? draft.consent
                      ? accountEmail()
                      : 'Not included'
                    : draft.email || 'Not provided',
              ) +
              '</dd>' +
              Object.entries(draft)
                .filter(([k, v]) => v && !['email', 'consent'].includes(k))
                .map(
                  ([k, v]) =>
                    '<dt>' + esc(k.charAt(0).toUpperCase() + k.slice(1)) + '</dt><dd>' + esc(v) + '</dd>',
                )
                .join('') +
              '</dl>' +
              actions(
                btn('Edit', 'help-' + attempt),
                btn('Cancel', 'cancel'),
                btn('Send ' + (attempt === 'support' ? 'request' : attempt), 'send', true),
              ),
          ),
        );
        break;
      case 'help-receipt':
        if (activeScenario === 'received') accepted = true;
        wrap(
          accepted
            ? attempt === 'support'
              ? 'Support request received'
              : attempt === 'feedback'
                ? 'Feedback received'
                : 'Security or privacy report received'
            : 'We couldn’t confirm receipt',
          accepted
            ? 'Your submission was accepted by ' + destination(attempt) + '.'
            : 'Check the original attempt before trying again.',
          panel(
            accepted
              ? '<p><strong>' +
                  (attempt === 'support' ? 'SR-K7M4Q' : attempt === 'feedback' ? 'FB-K7M4Q' : 'SP-K7M4Q') +
                  '</strong></p><p>Dec 19, 2026 at 7:24 PM EST</p>' +
                  actions(
                    btn('Copy reference', 'copy'),
                    ...(attempt === 'support' && signed() ? [btn('View request', 'help-detail')] : []),
                    btn('Return to task', 'return'),
                    btn('Back to Help', 'help'),
                  )
              : actions(
                  btn('Check ' + (attempt === 'support' ? 'status' : 'receipt'), 'check', true),
                  btn('Back to Help', 'help'),
                ),
          ),
        );
        break;
      case 'help-requests':
        wrap(
          'My support requests',
          'Requests you filed while signed in.',
          panel(
            select('Status filter', 'filter', ['All statuses', ...statuses], filter) +
              (filter === 'All statuses' || filter === status
                ? '<div class="thread"><strong>SR-K7M4Q · ZIP verification failed twice</strong><p>Datasets and downloads · ' +
                  status +
                  ' · Dec 19, 2026 · Unread</p>' +
                  btn('View request', 'help-detail', true) +
                  '</div>'
                : notice('No matching requests.') + btn('Clear filter', 'clear-filter')) +
              btn('Get support', 'support'),
          ),
        );
        app.querySelector('select').onchange = (e) => {
          filter = e.target.value;
          renderHelp(page);
        };
        break;
      case 'help-detail':
        if (!signed() && !(scoped && verified)) {
          navigate('help-find');
          return;
        }
        wrap(
          'Support request SR-K7M4Q',
          status + ' · Last update Dec 19, 2026',
          panel(
            '<div class="thread"><strong>You · Dec 19, 7:24 PM</strong><p>' +
              esc(state.sentIssue || 'ZIP verification failed twice.') +
              '</p></div>' +
              (state.sentIssue
                ? ''
                : '<div class="thread"><strong>Customer Success · Dec 19, 7:42 PM</strong><p>Did verification fail again after you selected Retry verification?</p></div>') +
              (status === 'Resolved'
                ? notice(
                    'Customer Success suggests requesting a fresh ZIP from Datasets. Did that resolve the issue?',
                  )
                : '') +
              (state.sentReply
                ? '<div class="thread"><strong>You</strong><p>' + esc(state.sentReply) + '</p></div>'
                : '') +
              actions(
                status === 'Closed'
                  ? btn('Start a new request', 'support')
                  : btn(status === 'Resolved' ? 'Still need help' : 'Reply', 'help-reply', true),
                ...(status === 'Resolved' ? [btn('Confirm resolution', 'resolve')] : []),
                btn('Back', signed() ? 'help-requests' : 'help'),
              ),
          ),
        );
        break;
      case 'help-reply':
        if (!signed() && !(scoped && verified)) {
          navigate('help-find');
          return;
        }
        wrap(
          'Reply to SR-K7M4Q',
          'Customer Success',
          panel(notice(warning) + form(area('Reply', 'reply', reply), 'Review reply')),
        );
        submit = (f) => {
          reply = f.elements.reply.value;
          navigate('help-reply-review');
        };
        break;
      case 'help-reply-review':
        if (!signed() && !(scoped && verified)) {
          navigate('help-find');
          return;
        }
        wrap(
          'Review reply',
          'Customer Success · SR-K7M4Q',
          panel(
            '<p>' +
              esc(reply) +
              '</p>' +
              actions(
                btn('Edit', 'help-reply'),
                btn('Cancel', 'help-detail'),
                btn('Send reply', 'reply-send', true),
              ),
          ),
        );
        break;
      default:
        navigate('help');
        return;
    }
    const f = app.querySelector('#help-form');
    if (f && submit)
      f.onsubmit = (e) => {
        e.preventDefault();
        submit(f);
      };
    app.querySelectorAll('[data-help]').forEach(
      (b) =>
        (b.onclick = () => {
          const key = b.dataset.help;
          if (['support', 'feedback', 'report'].includes(key)) return choose(key);
          if (key.startsWith('topic-')) {
            query = key.slice(6);
            return navigate('help-topic');
          }
          if (key === 'search') {
            f.requestSubmit();
            return;
          }
          if (key === 'retry') {
            fixed = true;
            return renderHelp(page);
          }
          if (key === 'cancel') {
            return choose('cancelled');
          }
          if (key === 'resend') {
            state.resent = true;
            renderHelp(page);
            toast('Verification link requested.');
            return;
          }
          if (key === 'verify') {
            if (scoped && state.supportRef !== 'SR-K7M4Q') {
              toast('Request unavailable. Check the reference and reply address.');
              return navigate('help-find');
            }
            verified = true;
            return navigate(scoped ? 'help-detail' : 'help-support');
          }
          if (key === 'return') {
            reset();
            return safeReturn();
          }
          if (key === 'copy') {
            navigator.clipboard
              ?.writeText(
                attempt === 'support' ? 'SR-K7M4Q' : attempt === 'feedback' ? 'FB-K7M4Q' : 'SP-K7M4Q',
              )
              .then(
                () => toast('Reference copied'),
                () => toast('Select the reference to copy it manually.'),
              );
            return;
          }
          if (key === 'send') {
            if (
              attempt === 'support' &&
              draft.reference &&
              draft.reference !== 'None' &&
              !authorizedReference()
            ) {
              state.referenceRemoved = true;
              draft.reference = 'None';
              renderHelp(page);
              app
                .querySelector('.panel')
                .insertAdjacentHTML(
                  'afterbegin',
                  notice('Access changed. The related item was removed. Review the request again.'),
                );
              return;
            }
            if (activeScenario === 'send-failed' && !state.sendFailed) {
              state.sendFailed = true;
              toast('Request not sent. Review your text and try again.');
              return;
            }
            b.disabled = true;
            b.textContent = 'Sending…';
            setTimeout(() => {
              if (!b.isConnected) return;
              if (attempt === 'support') {
                state.sentIssue = draft.description;
                status = 'Received';
              }
              accepted = scenario !== 'send-unknown';
              navigate('help-receipt');
            }, 350);
            return;
          }
          if (key === 'check') {
            if (!signed() && attempt === 'support') {
              verified = false;
              scoped = true;
              navigate('help-find');
              return;
            }
            accepted = true;
            return renderHelp(page);
          }
          if (key === 'clear-filter') {
            filter = 'All statuses';
            return renderHelp(page);
          }
          if (key === 'resolve') {
            status = 'Closed';
            return renderHelp(page);
          }
          if (key === 'reply-send') {
            if (!state.replyChecked) {
              state.replyChecked = true;
              if (activeScenario === 'reply-failed') {
                toast('Reply not sent. Your message is saved here.');
                return;
              }
              if (activeScenario === 'reply-update') {
                app
                  .querySelector('.panel')
                  .insertAdjacentHTML(
                    'afterbegin',
                    notice(
                      'New reply from Customer Success · Please confirm you used the latest ZIP link. Review your answer again.',
                    ),
                  );
                return;
              }
              if (activeScenario === 'reply-unknown') {
                b.textContent = 'Check status';
                b.insertAdjacentHTML(
                  'beforebegin',
                  notice('Delivery is uncertain. Check this reply before retrying.'),
                );
                return;
              }
            }
            state.sentReply = reply;
            reply = '';
            status = 'In progress';
            return navigate('help-detail');
          }
          navigate(key);
        }),
    );
  }
  window.clearHelpSession = () => {
    reset();
    verified = false;
    scoped = false;
    query = '';
    state.sentReply = state.sentIssue = state.supportRef = null;
  };
  window.renderHelp = renderHelp;
  register(
    'Help and support',
    [
      ['Help', 'help'],
      ['Search results', 'help-search'],
      ['No results', 'help-search', 'search-empty'],
      ['Search unavailable', 'help-search', 'search-error'],
      ['Help topic', 'help-topic'],
      ['Signed-out Help', 'help', 'guest-help'],
      ['Account access', 'help-recovery', 'guest-recovery'],
      ['Verify reply address', 'help-recovery-verify', 'guest-verify'],
      ['Expired verification', 'help-recovery-verify', 'guest-verify-expired'],
      ['Describe issue', 'help-support'],
      ['Review request', 'help-review', 'review-example'],
      ['Request received', 'help-receipt', 'received'],
      ['Unknown submission status', 'help-receipt', 'send-unknown'],
      ['Request rejected', 'help-review', 'send-failed'],
      ['Related item removed', 'help-review', 'reference-revoked'],
      ['Request unavailable', 'help-detail', 'thread-denied'],
      ['Reply failed', 'help-reply-review', 'reply-failed'],
      ['Update during review', 'help-reply-review', 'reply-update'],
      ['Check reply status', 'help-reply-review', 'reply-unknown'],
      ['My support requests', 'help-requests'],
      ['Find your request', 'help-find', 'guest-find'],
      ['Request details', 'help-detail'],
      ['Resolved request', 'help-detail', 'resolved'],
      ['Closed request', 'help-detail', 'closed'],
      ['Reply', 'help-reply'],
      ['Review reply', 'help-reply-review', 'reply-example'],
      ['Feedback', 'help-feedback'],
      ['Security or privacy report', 'help-report'],
      ['Signed-out security report', 'help-report', 'guest-report'],
    ],
    renderHelp,
  );
})();
