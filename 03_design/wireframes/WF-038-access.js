(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    .a038{max-width:950px;margin:35px auto;display:grid;gap:20px}
    .a038:has(#a-register-form){margin-top:5px;margin-bottom:5px}
    .a038 #a-register-form{padding-top:12px;padding-bottom:12px}
    .a038 .a-head{text-align:center;max-width:650px;margin:auto auto 10px}
    .a038 .a-head p{margin-top:9px;line-height:1.65}
    .a038 .a-narrow{max-width:465px;margin:auto;width:100%}
    .a038 .a-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
    .a038 .a-welcome{padding:44px 35px;background:#f8f9fb;border:1px solid #e0e3e9;border-radius:16px;text-align:left;display:grid;gap:17px}
    .a038 .a-welcome h1{font-size:44px;max-width:560px}
    .a038 .a-welcome p{font-size:16px;line-height:1.7;max-width:610px}
    .a038 .a-products{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
    .a038 .a-product{min-height:155px;display:grid;gap:12px;align-content:start}
    .a038 .a-product svg{width:26px;height:26px;color:#162456}
    .a038 .a-choice{display:grid;text-align:left;gap:14px;min-height:190px}
    .a038 .a-choice svg{width:30px;height:30px;color:#162456}
    .a038 .a-provider{display:flex;justify-content:center;width:100%;height:44px;gap:10px}
    .a038 .a-provider span{font-weight:700;font-size:17px}
    .a038 .a-or{display:flex;align-items:center;gap:13px;color:#555b65;font-size:12px}
    .a038 .a-or:before,.a038 .a-or:after{content:'';height:1px;background:#e5e7eb;flex:1}
    .a038 .a-field{display:grid;gap:7px}
    .a038 .a-pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .a038 .a-pass{display:flex;gap:8px;align-items:center}
    .a038 .a-pass input{flex:1;min-width:0}
    .a038 .a-rules{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;color:#555b65}
    .a038 .a-rules span{display:flex;gap:6px;align-items:center}
    .a038 .a-rules svg{width:14px;height:14px}
    .a038 .a-rules .valid{color:#27643c}
    .a038 .a-callout{padding:16px;border-radius:9px;background:#f4f6fa;line-height:1.6;font-size:13px}
    .a038 .a-foot{text-align:center;font-size:13px;color:#555b65}
    .a038 .a-foot button{display:inline-flex}
    .a038 .a-illustration{padding:21px;background:#eceff6;color:#162456;display:grid;place-items:center;border-radius:12px;min-height:145px}
    .a038 .a-illustration svg{width:58px;height:58px}
  `;
  document.head.append(style);
  const scenario = () => state.scenario || '';
  const consumed = new Set();
  const btn = (id, label, cls = 'outline', disabled = false) =>
    `<button type="button" id="${id}" class="${cls}" ${disabled ? 'disabled' : ''}>${label}</button>`;
  function bind(id, fn) {
    app.querySelector('#' + id)?.addEventListener('click', fn);
  }
  function mount(title, description, body, wide = false) {
    app.innerHTML = `<section class="a038"><div class="a-head"><h1>${title}</h1><p class="muted">${description}</p></div><div class="${wide ? '' : 'a-narrow'}">${body}</div></section>`;
  }
  const nav = (id, page) => bind(id, () => go(page));
  function providerButtons(label) {
    return `<button class="a-provider" type="button" id="a-google"><span style="color:#315aa8">G</span> ${label} with Google</button><button class="a-provider" type="button" id="a-microsoft"><span style="color:#355b96">▦</span> ${label} with Microsoft</button>`;
  }
  let provider = 'Email and password';
  let pending = { first: 'Alex', last: 'Morgan', email: 'alex@example.com' };
  let verificationToken = 0;
  function error(id, text) {
    const n = app.querySelector('#' + id);
    n.textContent = text;
    n.hidden = !text;
  }
  const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const rules = [
    ['At least 8 characters', (v) => v.length >= 8],
    ['Uppercase letter', (v) => /[A-Z]/.test(v)],
    ['Lowercase letter', (v) => /[a-z]/.test(v)],
    ['Number', (v) => /[0-9]/.test(v)],
    ['Symbol', (v) => /[^a-zA-Z0-9\s]/.test(v)],
  ];
  function passwordField(id, requirements = false) {
    return `<label class="a-field" for="${id}">Password (required)</label><div class="a-pass"><input type="password" id="${id}" autocomplete="${requirements ? 'new-password' : 'current-password'}" required><button type="button" id="${id}-show" aria-label="Show password">Show</button></div>${requirements ? `<p class="small">Beta password requirements</p><div id="${id}-rules" class="a-rules">${rules.map(([label]) => `<span>${icon('check')}${label}</span>`).join('')}</div>` : ''}`;
  }
  function bindPassword(id, requirements = false) {
    const input = app.querySelector('#' + id),
      toggle = app.querySelector('#' + id + '-show');
    toggle.onclick = () => {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      toggle.textContent = visible ? 'Hide' : 'Show';
      toggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
      input.focus();
    };
    if (requirements)
      input.addEventListener('input', () => {
        app.querySelector('#' + id + '-rules').innerHTML = rules
          .map(
            ([label, fn]) =>
              `<span class="${fn(input.value) ? 'valid' : ''}">${fn(input.value) ? icon('check') : '○'} ${label}${fn(input.value) ? ' · met' : ''}</span>`,
          )
          .join('');
      });
  }
  function welcome() {
    state.signedIn = false;
    app.innerHTML = `<section class="a038"><div class="a-welcome"><h1>Build realistic synthetic datasets for your work.</h1><p>Define reusable configurations, generate data for testing and analysis, and retrieve saved results whenever you need them.</p><div class="row">${btn('a-start', 'Get Started ' + icon('arrow'), 'primary')}${btn('a-login', 'Sign in')}</div></div><div class="a-products"><article class="panel a-product">${icon('layers')}<h2>Configure</h2><p>Choose tables, relationships and business rules.</p></article><article class="panel a-product">${icon('settings')}<h2>Generate</h2><p>Review your exact version and approve a generation request.</p></article><article class="panel a-product">${icon('db')}<h2>Reuse</h2><p>Download retained datasets or create a new version.</p></article></div><p class="a-foot"><button id="a-help" class="link">Help and support</button> · Open beta uses credits for generation.</p></section>`;
    nav('a-start', 'account-type');
    nav('a-login', 'login');
    nav('a-help', 'help');
  }
  function accountType() {
    mount(
      'Choose your account type',
      'Get started with the workspace that fits your work.',
      `<div class="a-grid"><button class="panel a-choice" id="a-individual">${icon('user')}<h2>Individual</h2><p class="muted">A private personal workspace and optional shared Sites. No organization membership required.</p><span>Choose Individual ${icon('arrow')}</span></button><button class="panel a-choice" id="a-organization">${icon('users')}<h2>Organization</h2><p class="muted">Join or create an organization and collaborate in its Sites.</p><span>Choose Organization ${icon('arrow')}</span></button></div><p class="a-foot" style="margin-top:18px">Already have an account? <button id="a-login" class="link">Sign in</button></p>`,
      true,
    );
    bind('a-individual', () => {
      location.href = 'WF-037.html#register';
    });
    bind('a-organization', () => {
      provider = 'Email and password';
      go('register');
    });
    nav('a-login', 'login');
  }
  function registerPage() {
    if (scenario() === 'provider-missing' && provider === 'Email and password') provider = 'Microsoft';
    const external = provider !== 'Email and password';
    mount(
      'Create your organization account',
      'Find an organization or create one after verifying your email.',
      `<form id="a-register-form" class="panel stack">${external ? `<div class="notice">Continue with ${esc(provider)}. Review the available identity details. Your password is managed by the provider.</div>` : `${providerButtons('Continue')}<div class="a-or">or use email</div>`}
    <div class="a-pair"><label>First name (required)<input id="a-first" required autocomplete="given-name" value="${esc(external && scenario() !== 'provider-missing' ? pending.first : '')}"></label><label>Last name (required)<input id="a-last" required autocomplete="family-name" value="${esc(external && scenario() !== 'provider-missing' ? pending.last : '')}"></label></div><label>Email (required)<input id="a-email" type="email" required autocomplete="email" value="${esc(external && scenario() !== 'provider-missing' ? pending.email : '')}"></label>${external ? '' : passwordField('a-password', true)}
    <p id="a-register-error" class="error" role="alert" hidden></p><button type="submit" class="primary">Create account</button><button type="button" id="a-type" class="link">Change account type</button></form><p class="a-foot" style="margin-top:14px">Already registered? <button id="a-login" class="link">Sign in</button></p>`,
    );
    if (!external) bindPassword('a-password', true);
    for (const [id, which] of [
      ['a-google', 'Google'],
      ['a-microsoft', 'Microsoft'],
    ])
      bind(id, () => {
        provider = which;
        registerPage();
      });
    app.querySelector('#a-register-form').onsubmit = (event) => {
      event.preventDefault();
      const first = app.querySelector('#a-first').value.trim(),
        last = app.querySelector('#a-last').value.trim(),
        email = app.querySelector('#a-email').value.trim();
      const input = app.querySelector('#a-password');
      if (!first || !last || !validEmail(email)) {
        error('a-register-error', 'Enter your first name, last name and a valid email.');
        (!first
          ? app.querySelector('#a-first')
          : !last
            ? app.querySelector('#a-last')
            : app.querySelector('#a-email')
        ).focus();
        return;
      }
      if (input && !rules.every(([, fn]) => fn(input.value))) {
        error('a-register-error', 'Your password must meet all five beta requirements.');
        input.focus();
        return;
      }
      if (scenario() === 'register-error' && !consumed.has('register-error')) {
        consumed.add('register-error');
        error(
          'a-register-error',
          'Account creation could not be confirmed. Your identity fields remain available. Retry the registration.',
        );
        if (input) input.value = '';
        return;
      }
      clearIdentityScope();
      pending = { first, last, email };
      if (input) input.value = '';
      state.name = first + ' ' + last;
      state.email = email;
      state.provider = provider;
      state.accountType = 'Organization';
      state.signedIn = false;
      state.verified = false;
      go('verify');
    };
    nav('a-type', 'account-type');
    nav('a-login', 'login');
  }
  function verify() {
    const expired = scenario() === 'verify-expired' && !consumed.has('verify-expired');
    mount(
      'Verify your email',
      `Check the address below for your verification link.`,
      `<section class="panel stack"><div class="a-illustration">${icon('file')}</div><h2>Check your inbox</h2><p>A verification link for <strong>${esc(pending.email || state.email)}</strong> expires after 24 hours. This page recognizes verification automatically.</p><p id="a-verify-status" class="notice ${expired ? 'error' : ''}" role="status">${expired ? 'This link has expired. Request a fresh verification link.' : 'Waiting for email verification…'}</p><div class="actions">${btn('a-change-email', 'Change email')}${btn('a-resend', 'Resend link')}</div><div class="a-callout"><strong>Verification wireframe</strong><p>Use the illustrative link action to simulate successful verification in this tab.</p>${btn('a-verified', 'Open example verification link', 'primary', expired)}</div></section><p class="a-foot" style="margin-top:14px"><button class="link" id="a-help">Need help?</button></p>`,
    );
    bind('a-resend', () => {
      consumed.add('verify-expired');
      verificationToken++;
      toast('Fresh verification link requested (simulation).');
      verify();
    });
    bind('a-change-email', () => {
      const d = modal(
        'Change verification email',
        `<label>Email address<input id="a-new-email" type="email" value="${esc(pending.email || state.email)}"></label><p id="a-email-error" role="alert" class="error"></p><div class="actions"><button onclick="closeModal()">Cancel</button><button class="primary" id="a-save-email">Send new link</button></div>`,
      );
      d.querySelector('#a-save-email').onclick = () => {
        const email = d.querySelector('#a-new-email').value.trim();
        if (!validEmail(email)) {
          d.querySelector('#a-email-error').textContent = 'Enter a valid email.';
          return;
        }
        clearIdentityScope();
        pending.email = email;
        state.email = email;
        verificationToken++;
        consumed.add('verify-expired');
        closeModal();
        verify();
        toast('The earlier link is superseded.');
      };
    });
    bind('a-verified', () => {
      const token = ++verificationToken;
      const status = app.querySelector('#a-verify-status');
      status.textContent = 'Email verified. Opening your workspace…';
      app.querySelector('#a-verified').disabled = true;
      setTimeout(() => {
        if (token !== verificationToken || !document.contains(status)) return;
        state.email = pending.email;
        state.signedIn = true;
        state.accountType = 'Organization';
        state.verified = true;
        returnFromAccess();
      }, 350);
    });
    nav('a-help', 'help');
  }
  function returnFromAccess() {
    if (!state.signedIn || !state.verified) {
      go('verify');
      return;
    }
    state.accountType = 'Organization';
    if (state.invitePending) go('invite');
    else go(state.memberships.length ? 'organizations' : 'restricted');
  }
  const demoEmail = 'alex@example.com';
  const invitedEmail = 'alex@example.com';
  let demoPassword = 'Demo123!';
  function expiredSession() {
    state.signedIn = false;
    state.verified = false;
    state.active = null;
    state.memberships = [];
    state.request = null;
    state.preview = null;
    state.notifications = { read: [] };
    state.runActive = false;
    mount('Your session has expired', 'Sign in again to continue.', `<section class="panel stack"><p role="alert" class="notice">Your session expired. Sign in again to check your current access.</p><p>Organization membership and Site permissions are rechecked before opening a workspace.</p>${btn('a-login','Sign in again','primary')}${btn('a-help','Help and support')}</section>`);
    nav('a-login','login');
    nav('a-help','help');
  }
  function login() {
    const failure = scenario() === 'login-error' && !consumed.has('login-error');
    if (scenario() === 'invite-login') state.invitePending = true;
    mount('Sign in to dataConfig', state.invitePending ? 'Sign in with the organization account invited to join.' : 'Access your organizations and their Sites.',
      `<form id="a-login-form" class="panel stack">${providerButtons('Sign in')}<div class="a-or">or use email</div><div class="notice"><strong>Demo credentials</strong><p>${demoEmail} · <code>${esc(demoPassword)}</code></p><button type="button" id="fill-demo">Fill demo</button></div><label>Email (required)<input id="a-login-email" type="email" required autocomplete="email"></label>${passwordField('a-login-password')}<p id="a-login-error" class="error" role="alert" ${failure ? '' : 'hidden'}>${failure ? 'Your email or password could not be verified.' : ''}</p><button type="submit" class="primary">Sign in</button><button type="button" id="a-forgot" class="link">Forgot your password?</button></form><p class="a-foot" style="margin-top:15px">New to dataConfig? <button id="a-start" class="link">Get Started</button></p>`);
    bindPassword('a-login-password');
    bind('fill-demo', () => {
      app.querySelector('#a-login-email').value = demoEmail;
      app.querySelector('#a-login-password').value = demoPassword;
      app.querySelector('#a-login-email').focus();
    });
    function signedIn(method) {
      clearIdentityScope();
      state.accountType = 'Organization';
      state.name = 'Alex Morgan';
      state.provider = method;
      state.email = demoEmail;
      state.signedIn = true;
      state.verified = true;
      if (['login-returning', 'session-expired'].includes(scenario())) {
        state.memberships = [
          { name:'Deloitte — XYZ Team', id:'ORG-X7K2', role:'Member', sites:[] },
          { name:'Northstar Outfitters', id:'ORG-N5M8', role:'Owner', sites:[] }
        ];
        state.active = state.memberships[0].id;
      }
      returnFromAccess();
    }
    app.querySelector('#a-login-form').onsubmit = (event) => {
      event.preventDefault();
      const email = app.querySelector('#a-login-email'), pass = app.querySelector('#a-login-password');
      if ((failure && !consumed.has('login-error')) || email.value.trim().toLowerCase() !== demoEmail || pass.value !== demoPassword) {
        consumed.add('login-error');
        error('a-login-error', 'Your email or password could not be verified. Try again or reset your password.');
        pass.value = '';
        pass.focus();
        return;
      }
      pass.value = '';
      signedIn('Email and password');
    };
    bind('a-google', () => signedIn('Google'));
    bind('a-microsoft', () => signedIn('Microsoft'));
    nav('a-forgot', 'reset');
    nav('a-start', 'account-type');
  }
  function invitation() {
    state.invitePending = true;
    const kind = scenario();
    const invalid = {
      'invite-expired': 'This invitation has expired. Ask the organization for a new invitation.',
      'invite-revoked': 'This invitation is no longer active. Ask the organization for a new invitation.',
      'invite-used': 'This invitation has already been accepted. Sign in to view current memberships.',
      'invite-stale': 'This invitation can no longer be accepted. Request a fresh invitation.',
    };
    const direct = ['invite-ready', 'invite-race', 'invite-wrong', 'invite-individual', 'invite-unverified', 'invite-signedout', 'invite-active-run', 'invite-pending'].includes(kind);
    if (direct && !consumed.has('setup-' + kind)) {
      consumed.add('setup-' + kind);
      state.signedIn = kind !== 'invite-signedout';
      state.verified = kind !== 'invite-unverified' && state.signedIn;
      state.email = kind === 'invite-wrong' ? 'other@example.com' : invitedEmail;
      state.accountType = kind === 'invite-individual' ? 'Individual' : 'Organization';
      state.memberships = [];
      state.active = null;
      if (kind === 'invite-active-run') {
        state.memberships = [{ name: 'Northstar Outfitters', id: 'ORG-N5M8', role: 'Owner', sites: [] }];
        state.active = 'ORG-N5M8';
        state.runActive = true;
      }
      if (kind === 'invite-pending') {
        state.request = { organization: { name:'Deloitte — XYZ Team', id:'ORG-X7K2' }, reason:'Join the team.', status:'Pending' };
      }
    }
    const wrong = state.signedIn && (state.email || '').toLowerCase() !== invitedEmail;
    const ineligible = state.signedIn && state.accountType === 'Individual';
    const unverified = state.signedIn && !state.verified;
    const alreadyMember = state.memberships.some(m => m.id === 'ORG-X7K2');
    const invitationInvalid = () => Boolean(invalid[scenario()] || consumed.has('invite'));
    const message = invalid[kind] || (consumed.has('invite') ? invalid['invite-used'] : '') ||
      (alreadyMember ? 'You are already a member of this organization.' : '') ||
      (wrong ? 'This invitation is intended for a different verified email. Sign in to the invited account.' : '') ||
      (ineligible ? 'An Organization account is required. Individual accounts cannot join organizations.' : '') ||
      (unverified ? 'Verify your email before accepting this invitation.' : '');
    mount('Join an organization', 'Organization membership invitation', `<section class="panel stack">
      <h2>Deloitte — XYZ Team</h2><p>Organization ID <strong>ORG-X7K2</strong></p>
      <div class="a-callout"><p>Invited address <strong>${state.signedIn && state.verified && !wrong && !ineligible && !invitationInvalid() ? invitedEmail : 'Hidden until verified'}</strong></p><p>Role <strong>Member</strong></p><p>Expires 21 days after creation.</p></div>
      <p>Accepting this invitation gives you standard organization membership. Existing Sites require separate access.</p>
      ${message ? `<p role="alert" class="notice">${esc(message)}</p>` : ''}
      <div class="actions">${state.signedIn && !message ? btn('a-accept','Accept invitation','primary') : ''}${!state.signedIn || wrong || ineligible || invalid[kind] ? btn('a-login','Sign in') : ''}${unverified ? btn('a-verify','Verify email') : ''}${!state.signedIn || ineligible ? btn('a-register','Create organization account') : ''}${btn('a-cancel','Cancel')}</div>
      <p class="small muted">Illustrative invitation. No email is sent by this wireframe.</p></section>`);
    bind('a-login', () => { state.signedIn = false; go('login'); });
    bind('a-register',() => { state.signedIn = false; provider = 'Email and password'; go('register'); });
    bind('a-verify', () => { pending.email = state.email || invitedEmail; go('verify'); });
    bind('a-cancel', () => { state.invitePending = false; go(state.signedIn ? (state.memberships.length ? 'organizations' : 'restricted') : 'welcome'); });
    bind('a-accept', () => {
      if (invitationInvalid() || !state.signedIn || !state.verified || (state.email || '').toLowerCase() !== invitedEmail || state.accountType !== 'Organization' || state.memberships.some(m => m.id === 'ORG-X7K2')) {
        invitation();
        return;
      }
      if (kind === 'invite-race' && !consumed.has('invite-race')) {
        consumed.add('invite-race');
        app.querySelector('#a-accept').disabled = true;
        toast('Membership changed during acceptance. Review your current organizations.');
        state.invitePending = false;
        go(state.memberships.length ? 'organizations' : 'restricted');
        return;
      }
      consumed.add('invite');
      state.memberships.push({name:'Deloitte — XYZ Team',id:'ORG-X7K2',role:'Member'});
      if (state.request?.organization.id === 'ORG-X7K2' &&
          ['Pending', 'Uncertain', 'Withdraw race'].includes(state.request.status)) {
        state.request.status = 'Approved';
      }
      state.invitePending = false;
      toast('Invitation accepted.');
      switchTo('ORG-X7K2');
    });
  }
  function reset() {
    mount(
      'Reset your password',
      'Enter your login email. Instructions are shown without confirming whether an account exists.',
      `<form id="a-reset-form" class="panel stack"><label>Email address (required)<input id="a-reset-email" type="email" autocomplete="email" required></label><p id="a-reset-error" class="error" role="alert" hidden></p><button type="submit" class="primary">Send verification link</button><p class="small muted">Google and Microsoft passwords are managed by your sign-in provider.</p><button type="button" id="a-login" class="link">Back to sign in</button></form>`,
    );
    app.querySelector('#a-reset-form').onsubmit = (event) => {
      event.preventDefault();
      const email = app.querySelector('#a-reset-email').value.trim();
      if (!validEmail(email)) {
        error('a-reset-error', 'Enter a valid email address.');
        return;
      }
      pending.email = email;
      go('reset-verify');
    };
    nav('a-login', 'login');
  }
  function resetVerify() {
    const expired = scenario() === 'reset-expired' && !consumed.has('reset-expired');
    mount(
      'Check your inbox',
      'If the address can receive a reset link, follow the instructions there.',
      `<section class="panel stack"><h2>Password reset</h2><p>For security, the same message appears for every submitted email.</p><div class="notice ${expired ? 'error' : ''}" role="status">${expired ? 'The illustrative link is expired. Request a new one.' : 'Waiting for the reset link.'}</div>${btn('a-reset-open', 'Open example reset link', 'primary', expired)}${btn('a-reset-resend', 'Request a fresh link')}<button id="a-login" class="link">Back to sign in</button></section>`,
    );
    nav('a-reset-open', 'reset-password');
    bind('a-reset-resend', () => {
      consumed.add('reset-expired');
      resetVerify();
      toast('Fresh reset link requested (simulation).');
    });
    nav('a-login', 'login');
  }
  function resetPassword() {
    mount(
      'Choose a new password',
      'The beta password requirements apply to dataConfig-managed passwords.',
      `<form id="a-new-password-form" class="panel stack">${passwordField('a-new-password', true)}<p id="a-reset-error" role="alert" class="error" hidden></p><button type="submit" class="primary">Reset password</button></form>`,
    );
    bindPassword('a-new-password', true);
    app.querySelector('#a-new-password-form').onsubmit = (event) => {
      event.preventDefault();
      const p = app.querySelector('#a-new-password');
      if (!rules.every(([, fn]) => fn(p.value))) {
        error('a-reset-error', 'Meet all five beta password requirements.');
        p.focus();
        return;
      }
      if (pending.email.toLowerCase() === demoEmail) demoPassword = p.value;
      p.value = '';
      toast('Password reset demonstrated. Sign in again.');
      go('login');
    };
  }

  function renderAccess(page) {
    if (page === 'account-type') return accountType();
    if (page === 'register') return registerPage();
    if (page === 'verify') return verify();
    if (page === 'login') return login();
    if (page === 'expired') return expiredSession();
    if (page === 'reset') return reset();
    if (page === 'reset-verify') return resetVerify();
    if (page === 'reset-password') return resetPassword();
    if (page === 'invite') return invitation();
    return welcome();
  }
  register('Access and invitations', [
    ['Welcome', 'welcome'],
    ['Choose account type', 'account-type'],
    ['Organization registration', 'register'],
    ['Provider missing identity fields', 'register', 'provider-missing'],
    ['Registration recovery', 'register', 'register-error'],
    ['Email verification', 'verify'],
    ['Expired verification link', 'verify', 'verify-expired'],
    ['Sign in', 'login'],
    ['Returning member sign in', 'login', 'login-returning'],
    ['Expired session', 'expired', 'session-expired'],
    ['Sign-in failure', 'login', 'login-error'],
    ['Password recovery', 'reset'],
    ['Reset link', 'reset-verify'],
    ['Expired reset link', 'reset-verify', 'reset-expired'],
    ['Choose a new password', 'reset-password'],
    ['Open invitation signed out', 'invite', 'invite-signedout'],
    ['Ready to accept', 'invite', 'invite-ready'],
    ['Wrong account', 'invite', 'invite-wrong'],
    ['Individual account', 'invite', 'invite-individual'],
    ['Unverified address', 'invite', 'invite-unverified'],
    ['Expired invitation', 'invite', 'invite-expired'],
    ['Revoked invitation', 'invite', 'invite-revoked'],
    ['Already used invitation', 'invite', 'invite-used'],
    ['Stale invitation', 'invite', 'invite-stale'],
    ['Acceptance race', 'invite', 'invite-race'],
    ['Invitation during active run', 'invite', 'invite-active-run'],
    ['Invitation with pending request', 'invite', 'invite-pending']
  ], renderAccess);
})();
