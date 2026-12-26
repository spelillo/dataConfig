(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    .acct037{max-width:1040px;margin:18px auto;display:grid;gap:21px}
    .acct037 .acct-head p{margin:7px 0 0}
    .acct037 .acct-grid{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(260px,1fr);gap:18px;align-items:start}
    .acct037 .acct-meta{display:grid;grid-template-columns:1.1fr 1fr;gap:14px;margin:0;font-size:14px}
    .acct037 .acct-meta dt{color:var(--ink-600)}
    .acct037 .acct-meta dd{margin:0;text-align:right;font-weight:550;overflow-wrap:anywhere}
    .acct037 .acct-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .acct037 .acct-card{display:flex;justify-content:space-between;align-items:start;gap:var(--s-4);padding:13px 0;border-bottom:1px solid var(--line)}
    .acct037 .acct-card:last-child{border-bottom:0}
    .acct037 .acct-card h3{font-size:17px;margin-bottom:5px}
    .acct037 .acct-card p{font-size:13px;line-height:1.55}
    .acct037 .acct-card button{flex:none}
    .acct037 .acct-danger{border-color:var(--error-border)}
    .acct037 .acct-narrow{max-width:630px;margin:auto;width:100%}
    .acct037 .acct-message-list{display:grid;gap:10px}
    .acct037 .acct-message{border:1px solid var(--line);border-radius:var(--radius);padding:14px;display:grid;gap:9px}
    .acct037 .acct-message.unread{background:var(--surface-muted);border-color:var(--line)}
    .acct037 .acct-message .acct-message-time{font-size:12px;color:var(--ink-600)}
    .acct037 .acct-toggle{display:flex;align-items:flex-start;gap:10px;cursor:pointer}
    .acct037 .acct-toggle input{width:auto;margin-top:4px}
    .acct037 .acct-list{margin:0;padding-left:20px;line-height:1.8}
    .acct037 .acct-mail{max-width:700px;margin:auto;border:1px solid var(--line);border-radius:var(--radius);padding:24px;background:var(--surface)}
    .acct037 .acct-mail .acct-mail-meta{display:grid;gap:7px;font-size:13px;border-bottom:1px solid var(--line);padding-bottom:18px;margin-bottom:18px}
    .acct037 .acct-mail p{line-height:1.65;margin:12px 0}
    .acct037 .acct-mail h2{font-size:25px}
    .acct037 .acct-close-list{display:grid;gap:9px;margin:0;padding-left:20px}
  `;
  document.head.append(style);
  const scenario = () => state.scenario || '';
  const attempted = new Set();
  const safe = esc;
  const btn = (id, label, cls = 'outline', disabled = false) =>
    `<button id="${id}" class="${cls}" ${disabled ? ' disabled' : ''}>${label}</button>`;
  const bind = (id, fn) => app.querySelector('#' + id)?.addEventListener('click', fn);
  const nav = (id, page) => bind(id, () => go(page));
  const error = (id, message) => {
    const e = app.querySelector('#' + id);
    e.hidden = !message;
    e.textContent = message;
  };
  const role = () => state.provider || 'Email and password';
  const isActive = () =>
    !!(state.runActive || state.activeRun || state.active) ||
    (['closure-active', 'logout-active', 'notifications-active'].includes(scenario()) && !state.runStopped);
  const returnPage = () =>
    state.returnPage && state.returnPage !== 'account' ? state.returnPage : 'dashboard';
  function frame(title, sub, html, back = 'account') {
    app.innerHTML = `<section class="acct037"><div class="acct-head">${back ? `<button class="link" id="acct-back">${icon('back')} Back</button>` : ''}<h1>${title}</h1><p class="muted">${sub}</p></div>${html}</section>`;
    if (back) app.querySelector('#acct-back').onclick = () => go(back);
  }
  function account() {
    frame(
      'Account',
      'Manage your Personal account and preferences.',
      `<div class="acct-grid"><div class="stack"><section class="panel stack"><div class="between"><h2>Your profile</h2>${btn('acct-profile', 'Edit profile')}</div><dl class="acct-meta"><dt>Name</dt><dd>${safe(state.name || 'Alex Morgan')}</dd><dt>Email</dt><dd>${safe(state.email || 'alex@example.com')}</dd><dt>Verification</dt><dd><span class="badge success">Verified</span></dd><dt>Account type</dt><dd>Individual</dd><dt>Sign-in method</dt><dd>${safe(role())}</dd></dl></section><section class="panel stack"><h2>Account security</h2><div class="acct-card"><div><h3>Password</h3><p>${role() === 'Email and password' ? 'Reset the password associated with your login email.' : 'Your sign-in provider manages your password. Manage it with ' + safe(role()) + '.'}</p></div>${role() === 'Email and password' ? btn('acct-password', 'Reset password') : ''}</div><div class="acct-card"><div><h3>Account updates</h3><p>Read updates about your account and work.</p></div>${btn('acct-notifications', 'Notifications')}</div><div class="acct-card"><div><h3>Notification preferences</h3><p>Manage optional in-app updates. Essential account messages remain available.</p></div>${btn('acct-prefs', 'Preferences')}</div><div class="acct-card"><div><h3>Session</h3><p>Sign out securely. Saved Drafts remain available after sign-in.</p></div>${btn('acct-logout', 'Sign out')}</div></section></div><aside class="stack"><section class="panel"><h2>Usage and billing</h2><div class="acct-card"><div><h3>Usage</h3><p>Credits, storage and lifetime activity.</p></div>${btn('acct-usage', 'View usage')}</div><div class="acct-card"><div><h3>Billing</h3><p>Account billing information.</p></div>${btn('acct-billing', 'View billing')}</div></section><section class="panel acct-danger stack"><h2>Close account</h2><p>This permanently closes your account and removes applicable private resources. Review the details before you confirm.</p>${btn('acct-close', 'Close account', 'danger')}</section></aside></div>`,
      returnPage(),
    );
    nav('acct-profile', 'profile');
    bind('acct-password', () => {
      state.signedIn = false;
      go('reset');
    });
    nav('acct-notifications', 'notifications');
    nav('acct-prefs', 'notification-preferences');
    nav('acct-logout', 'logout');
    nav('acct-usage', 'usage');
    nav('acct-billing', 'billing');
    nav('acct-close', 'closure');
  }
  function profile() {
    const [first, ...last] = String(state.name || 'Alex Morgan').split(' ');
    frame(
      'Profile and settings',
      'Update your name and private industry context.',
      `<div class="acct-grid"><section class="panel stack"><h2>Identity</h2><div class="acct-pair"><label>First name (required)<input id="acct-first" value="${safe(first)}" required autocomplete="given-name"></label><label>Last name (required)<input id="acct-last" value="${safe(last.join(' '))}" required autocomplete="family-name"></label></div><label>Email (read-only)<input value="${safe(state.email || 'alex@example.com')}" readonly></label><dl class="acct-meta"><dt>Verification</dt><dd>Verified</dd><dt>Account type</dt><dd>Individual</dd><dt>Sign-in</dt><dd>${safe(role())}</dd></dl><div id="acct-industry"></div><p id="acct-profile-error" class="error" role="alert" hidden></p><div class="actions">${btn('acct-profile-cancel', 'Cancel')}${btn('acct-profile-save', 'Save changes', 'primary')}</div></section><aside class="panel stack"><h2>Private profile</h2><p>Your industry choices have equal priority. Updating this context helps future recommendations and does not rewrite existing configurations, author attribution or Site permissions.</p><button id="acct-clear-context" class="outline">Clear optional context</button></aside></div>`,
    );
    const container = app.querySelector('#acct-industry');
    const original = state.industryProfile || {};
    let industry = window.mountIndustryFields(container, original);
    bind('acct-clear-context', () => {
      industry = window.mountIndustryFields(container, {});
      toast('Optional context cleared. Save changes to apply.');
    });
    const initial = JSON.stringify([first, last.join(' '), industry.value()]);
    const dirty = () =>
      initial !==
      JSON.stringify([
        app.querySelector('#acct-first').value,
        app.querySelector('#acct-last').value,
        industry.value(),
      ]);
    function cancel() {
      if (!dirty()) {
        go('account');
        return;
      }
      const d = modal(
        'Discard unsaved changes?',
        '<p>Your saved profile stays as it was.</p><div class="actions"><button id="acct-keep">Keep editing</button><button id="acct-discard" class="danger">Discard changes</button></div>',
      );
      d.querySelector('#acct-keep').onclick = closeModal;
      d.querySelector('#acct-discard').onclick = () => {
        closeModal();
        go('account');
      };
      d.querySelector('#acct-keep').focus();
    }
    app.querySelector('#acct-back').onclick = (e) => {
      e.stopImmediatePropagation();
      cancel();
    };
    bind('acct-profile-cancel', cancel);
    bind('acct-profile-save', () => {
      const f = app.querySelector('#acct-first'),
        l = app.querySelector('#acct-last');
      if (!f.value.trim() || !l.value.trim()) {
        error('acct-profile-error', 'Enter your first and last name.');
        (!f.value.trim() ? f : l).focus();
        return;
      }
      if (!industry.validate()) return;
      if (scenario() === 'profile-error' && !attempted.has('profile-error')) {
        attempted.add('profile-error');
        error('acct-profile-error', 'We couldn’t confirm your changes. Your input is retained. Try again.');
        return;
      }
      if (scenario() === 'profile-denied') {
        state.signedIn = false;
        go('login');
        toast('Your session expired. Sign in to continue.');
        return;
      }
      state.name = f.value.trim() + ' ' + l.value.trim();
      state.industryProfile = industry.value();
      toast('Profile saved.');
      go('account');
    });
  }
  const categories = [
    ['support', 'Support replies and status changes'],
    ['generation', 'Generation outcomes'],
    ['sites', 'Authorized Site changes'],
  ];
  let notificationFilter = 'All';
  function notificationPreferences() {
    const saved = state.notificationPrefs || { support: true, generation: true, sites: true };
    frame(
      'Notification preferences',
      'Choose the optional in-app updates you want to receive.',
      `<section class="panel stack narrow"><h2>In-app updates</h2>${categories.map(([k, label]) => `<label class="acct-toggle"><input type="checkbox" data-pref="${k}" ${saved[k] ? 'checked' : ''}><span><strong>${label}</strong><p class="small muted">${k === 'support' ? 'Signed-in support requests.' : k === 'generation' ? 'Completion and failure messages.' : 'Changes you are authorized to see.'}</p></span></label>`).join('')}<div class="notice">Verification, security, required retention messages and task-blocking errors remain available regardless of these preferences.</div><p id="acct-pref-error" role="alert" class="error" hidden></p><div class="actions">${btn('acct-pref-cancel', 'Cancel')}${btn('acct-pref-save', 'Save preferences', 'primary')}</div></section>`,
    );
    nav('acct-pref-cancel', 'account');
    bind('acct-pref-save', () => {
      if (scenario() === 'preferences-error' && !attempted.has('preferences-error')) {
        attempted.add('preferences-error');
        error('acct-pref-error', 'Preferences could not be saved. Your changes are retained for retry.');
        return;
      }
      state.notificationPrefs = Object.fromEntries(
        [...app.querySelectorAll('[data-pref]')].map((x) => [x.dataset.pref, x.checked]),
      );
      toast('Preferences saved.');
      go('account');
    });
  }
  const initialMessages = [
    {
      id: 'n1',
      category: 'generation',
      title: 'Generation completed',
      time: 'Dec 21, 2026 at 10:04 AM',
      read: false,
      destination: 'dashboard',
    },
    {
      id: 'n2',
      category: 'support',
      title: 'Support replied',
      time: 'Dec 20, 2026 at 2:12 PM',
      read: false,
      destination: 'help',
    },
    {
      id: 'n3',
      category: 'sites',
      title: 'Site access updated',
      time: 'Dec 19, 2026 at 9:28 AM',
      read: true,
      destination: 'dashboard',
    },
  ];
  function notifications() {
    state.notifications ??= initialMessages.map((x) => ({ ...x }));
    const prefs = state.notificationPrefs || { support: true, generation: true, sites: true };
    const all =
      scenario() === 'notifications-empty'
        ? []
        : state.notifications.filter((x) => prefs[x.category] !== false);
    const visible = all.filter((x) => notificationFilter === 'All' || !x.read);
    let content = '';
    let canMarkAll = visible.some((message) => !message.read);
    if (scenario() === 'notifications-loading' && !attempted.has('notifications-loading')) {
      canMarkAll = false;
      content = '<div class="panel" role="status">Loading notifications…</div>';
      attempted.add('notifications-loading');
      setTimeout(() => {
        if (document.querySelector('#acct-notification-filter')) notifications();
      }, 750);
    } else if (scenario() === 'notifications-error' && !attempted.has('notifications-error')) {
      canMarkAll = false;
      content =
        '<div class="panel stack"><h2>Notifications unavailable</h2><p>Try again to check your current updates.</p>' +
        btn('acct-notify-retry', 'Retry', 'primary') +
        '</div>';
    } else
      content = visible.length
        ? `<div class="acct-message-list">${visible.map((n) => `<article class="acct-message ${n.read ? '' : 'unread'}"><div class="between"><div><strong>${safe(n.title)}</strong><p class="acct-message-time">${safe(n.time)} · ${n.read ? 'Read' : 'Unread'}</p></div><button data-open-msg="${n.id}" class="outline">Open</button></div><button data-read-msg="${n.id}" class="link">${n.read ? 'Mark unread' : 'Mark read'}</button></article>`).join('')}</div>`
        : '<div class="panel"><h2>' +
          (notificationFilter === 'Unread' ? 'You’re all caught up' : 'No notifications yet') +
          '</h2><p>Authorized updates will appear here.</p></div>';
    frame(
      'Notifications',
      `${all.filter((x) => !x.read).length} unread · Private authorized updates`,
      `<section class="panel stack narrow"><div class="between"><label>Show<select id="acct-notification-filter"><option ${notificationFilter === 'All' ? 'selected' : ''}>All</option><option ${notificationFilter === 'Unread' ? 'selected' : ''}>Unread</option></select></label>${btn('acct-mark-all', 'Mark all read', 'outline', !canMarkAll)}</div>${content}</section>`,
    );
    app.querySelector('#acct-notification-filter').onchange = (e) => {
      notificationFilter = e.target.value;
      notifications();
    };
    bind('acct-mark-all', () => {
      visible.forEach((n) => (n.read = true));
      notifications();
    });
    bind('acct-notify-retry', () => {
      attempted.add('notifications-error');
      notifications();
    });
    app.querySelectorAll('[data-read-msg]').forEach(
      (b) =>
        (b.onclick = () => {
          const n = all.find((x) => x.id === b.dataset.readMsg);
          if (n) {
            n.read = !n.read;
            notifications();
          }
        }),
    );
    app.querySelectorAll('[data-open-msg]').forEach(
      (b) =>
        (b.onclick = () => {
          const n = all.find((x) => x.id === b.dataset.openMsg);
          if (!n) return;
          if (scenario() === 'notifications-revoked') {
            state.notifications = state.notifications.filter((x) => x !== n);
            toast('This update is no longer available.');
            notifications();
            return;
          }
          if (isActive()) {
            toast('Keep the active run open. This destination can be opened after the run ends.');
            return;
          }
          n.read = true;
          go(n.destination);
        }),
    );
  }
  function logout() {
    const active = isActive();
    frame(
      'Sign out',
      'Review your current session before signing out.',
      `<section class="panel acct-narrow stack"><h2>${active ? 'A generation is still running' : 'Sign out of this session?'}</h2><p>${active ? 'Signing out stops this run. You can reopen the saved configuration, but this run can’t resume.' : 'Your saved configuration Drafts and authorized datasets stay available after you sign in again.'}</p><div class="actions">${btn('acct-logout-cancel', active ? 'Keep running' : 'Cancel')}${btn('acct-logout-confirm', active ? 'Stop run and sign out' : 'Sign out', 'primary')}</div></section>`,
    );
    bind('acct-logout-cancel', () => go(returnPage()));
    app.querySelector('#acct-logout-cancel').focus();
    bind('acct-logout-confirm', () => {
      if (active) {
        state.runStopped = true;
        state.runActive = false;
        state.activeRun = false;
        state.active = false;
      }
      state.signedIn = false;
      state.returnPage = null;
      state.helpReturn = null;
      go('login');
      toast(active ? 'Run stopped. Signed out (simulation).' : 'Signed out.');
    });
  }
  function closure() {
    frame(
      'Close account',
      'Permanently close your Individual account.',
      `<section class="panel acct-narrow stack"><h2>Verify your identity</h2><p>Confirm your identity before reviewing account closure.</p><div class="notice">Signed-in account verification is required. This desktop example uses an illustrative reauthentication step.</div>${role() === 'Email and password' ? '<label>Password (required)<input type="password" id="acct-verify-password" autocomplete="current-password"></label>' : '<p>Continue with ' + safe(role()) + ' to verify your identity.</p>'}<p id="acct-verify-error" role="alert" class="error" hidden></p><div class="actions">${btn('acct-close-cancel', 'Cancel')}${btn('acct-verify', 'Verify identity', 'primary')}</div></section>`,
    );
    nav('acct-close-cancel', 'account');
    bind('acct-verify', () => {
      const p = app.querySelector('#acct-verify-password');
      if (p && !p.value) {
        error('acct-verify-error', 'Enter your password to verify identity.');
        p.focus();
        return;
      }
      if (p) p.value = '';
      if (scenario() === 'closure-identity-error' && !attempted.has('closure-identity-error')) {
        attempted.add('closure-identity-error');
        error('acct-verify-error', 'Identity could not be verified. Try again.');
        return;
      }
      state.closureVerified = true;
      go(isActive() ? 'closure-active' : 'closure-review');
    });
  }
  function closureActive() {
    frame(
      'Stop or finish generation',
      'Account closure requires any active generation to end first.',
      `<section class="panel acct-narrow stack"><h2>Generation in progress</h2><p>Cancel account closure to finish the run, or explicitly stop the current run before continuing. No partial output can be retrieved.</p><div class="actions">${btn('acct-keep-run', 'Keep running')}${btn('acct-stop-run', 'Stop run', 'danger')}</div></section>`,
      'account',
    );
    bind('acct-keep-run', () => go(returnPage()));
    bind('acct-stop-run', () => {
      const d = modal(
        'Stop this generation?',
        '<p>The run cannot resume after confirmation. A new run would require review and approval.</p><div class="actions"><button id="acct-stop-cancel">Keep running</button><button class="danger" id="acct-stop-confirm">Stop run</button></div>',
      );
      d.querySelector('#acct-stop-cancel').onclick = closeModal;
      d.querySelector('#acct-stop-confirm').onclick = () => {
        closeModal();
        state.runStopped = true;
        state.active = false;
        state.runActive = false;
        state.activeRun = false;
        go('closure-review');
      };
      d.querySelector('#acct-stop-cancel').focus();
    });
  }
  function closureReview() {
    if (
      !state.closureVerified &&
      !['closure-review', 'closure-empty', 'closure-unknown', 'closure-active'].includes(scenario())
    ) {
      go('closure');
      return;
    }
    if (isActive()) return closureActive();
    const hasPersonal = !state.firstTime && scenario() !== 'closure-empty';
    const ownedSites = hasPersonal ? ['Retail QA'] : [];
    frame(
      'Review account closure',
      'This action is permanent. Access ends immediately after confirmed closure.',
      `<section class="panel acct-narrow stack acct-danger"><h2>What will be deleted</h2><ul class="acct-close-list"><li>Your Individual account and private profile data</li>${hasPersonal ? '<li>Personal configurations and all versions</li><li>Personal datasets and ZIP files</li><li>Generation History, deletion records, execution and validation details</li><li>Lifetime usage statistics</li>' : ''}${ownedSites.map((name) => '<li>' + safe(name) + ' — individually owned Site and all its contents</li>').join('')}</ul><p>Deletion completes within 30 calendar days, including applicable backups and replicas. You cannot undo or restore this account.</p><label>Type DELETE to confirm<input id="acct-delete-word" autocomplete="off"></label><p id="acct-close-error" class="error" role="alert" hidden></p><div class="actions">${btn('acct-close-cancel', 'Cancel')}${btn('acct-close-final', 'Permanently Close Account', 'danger', true)}</div></section>`,
      'account',
    );
    const input = app.querySelector('#acct-delete-word'),
      confirm = app.querySelector('#acct-close-final');
    input.oninput = () => (confirm.disabled = input.value !== 'DELETE');
    nav('acct-close-cancel', 'account');
    app.querySelector('#acct-close-cancel').focus();
    confirm.onclick = () => {
      if (input.value !== 'DELETE') return;
      if (isActive()) return go('closure-active');
      confirm.disabled = true;
      if (scenario() === 'closure-unknown' && !attempted.has('closure-unknown')) {
        attempted.add('closure-unknown');
        error('acct-close-error', 'We couldn’t confirm closure. Check the original request before retrying.');
        input.disabled = true;
        const check = document.createElement('button');
        check.className = 'primary';
        check.textContent = 'Check status';
        confirm.after(check);
        check.onclick = () => {
          check.remove();
          input.disabled = false;
          input.value = '';
          error('acct-close-error', 'Closure was not accepted. Review the account again before confirming.');
          confirm.disabled = true;
        };
        return;
      }
      state.signedIn = false;
      state.closed = true;
      state.name = '';
      state.email = '';
      state.industryProfile = null;
      state.notifications = [];
      state.closureVerified = false;
      go('closed');
    };
  }
  function closed() {
    state.signedIn = false;
    frame(
      'Account closure confirmed',
      'Your account access has ended.',
      `<section class="panel acct-narrow stack"><h2>Account closed</h2><p>Confirmed closure is permanent. Applicable private data and backups are scheduled for deletion within 30 calendar days.</p>${btn('acct-closed-home', 'Return to dataConfig', 'primary')}<p class="small muted">This is a wireframe outcome. No actual account was closed.</p></section>`,
      null,
    );
    nav('acct-closed-home', 'welcome');
  }
  function retention(day) {
    const last = day === 83;
    frame(
      last ? 'Seven-day retention reminder' : 'Thirty-day retention warning',
      'Illustrative required email for an inactive free account.',
      `<article class="acct-mail"><div class="acct-mail-meta"><strong>dataConfig</strong><span>To: Alex Morgan · alex@example.com</span><span>Inactivity day ${day}</span></div><h2>Your free account is scheduled for permanent deletion</h2><p>Your free account has been inactive. Unless you sign in or use an active feature, your entire free account and private data will be permanently deleted on <strong>Mar 21, 2027</strong>.</p><p>${last ? 'Seven days remain.' : 'Thirty days remain.'} Sign in to reset the inactivity period.</p><div class="actions">${btn('acct-retention-signin', 'Sign in', 'primary')}</div><p class="small muted">Required retention message. Optional notification preferences do not suppress it. The date is an illustrative fixture.</p></article>`,
      null,
    );
    bind('acct-retention-signin', () => {
      state.signedIn = false;
      go('login');
    });
  }
  function retentionClosed() {
    state.signedIn = false;
    frame(
      'Free account access ended',
      'Retention outcome for an inactive free account.',
      `<section class="panel acct-narrow stack"><h2>Account no longer available</h2><p>An eligible free account and its private data are permanently deleted on inactivity day 90. There is no recovery or grace period. Returning customers must register again.</p>${btn('acct-retention-start', 'Get Started', 'primary')}<p class="small muted">Illustrative outcome; no real account was deleted.</p></section>`,
      null,
    );
    nav('acct-retention-start', 'account-type');
  }
  function renderAccount(page) {
    switch (page) {
      case 'profile':
        return profile();
      case 'notification-preferences':
        return notificationPreferences();
      case 'notifications':
        return notifications();
      case 'logout':
        return logout();
      case 'closure':
        return closure();
      case 'closure-active':
        return closureActive();
      case 'closure-review':
        return closureReview();
      case 'closed':
        return closed();
      case 'retention-warning':
        return retention(60);
      case 'retention-reminder':
        return retention(83);
      case 'retention-closed':
        return retentionClosed();
      default:
        return account();
    }
  }
  window.renderAccount = renderAccount;
  register(
    'Account and profile',
    [
      ['Account', 'account'],
      ['Profile editing', 'profile'],
      ['Profile save error', 'profile', 'profile-error'],
      ['Profile access loss', 'profile', 'profile-denied'],
      ['Notification preferences', 'notification-preferences'],
      ['Preferences retry', 'notification-preferences', 'preferences-error'],
      ['Notifications · placement open', 'notifications'],
      ['Notifications empty', 'notifications', 'notifications-empty'],
      ['Notifications loading', 'notifications', 'notifications-loading'],
      ['Notifications error', 'notifications', 'notifications-error'],
      ['Revoked notification', 'notifications', 'notifications-revoked'],
      ['Active run destination held', 'notifications', 'notifications-active'],
      ['Sign out', 'logout'],
      ['Sign out during generation', 'logout', 'logout-active'],
    ],
    renderAccount,
  );
  register(
    'Closure and retention',
    [
      ['Verify identity', 'closure'],
      ['Identity verification failure', 'closure', 'closure-identity-error'],
      ['Active generation before closure', 'closure-active', 'closure-active'],
      ['Review closure', 'closure-review', 'closure-review'],
      ['Empty account closure', 'closure-review', 'closure-empty'],
      ['Unknown closure outcome', 'closure-review', 'closure-unknown'],
      ['Confirmed closure', 'closed'],
      ['Day 60 warning email', 'retention-warning'],
      ['Day 83 reminder email', 'retention-reminder'],
      ['Day 90 retention outcome', 'retention-closed'],
    ],
    renderAccount,
  );
})();
