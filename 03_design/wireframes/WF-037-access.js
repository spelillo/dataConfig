(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    .a037{max-width:950px;margin:35px auto;display:grid;gap:20px}
    .a037 .a-head{text-align:center;max-width:650px;margin:auto auto 10px}
    .a037 .a-head p{margin-top:9px;line-height:1.65}
    .a037 .a-narrow{max-width:465px;margin:auto;width:100%}
    .a037 .a-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
    .a037 .a-welcome{padding:44px 35px;background:#f8f9fb;border:1px solid #e0e3e9;border-radius:16px;text-align:left;display:grid;gap:17px}
    .a037 .a-welcome h1{font-size:44px;max-width:560px}
    .a037 .a-welcome p{font-size:16px;line-height:1.7;max-width:610px}
    .a037 .a-products{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
    .a037 .a-product{min-height:155px;display:grid;gap:12px;align-content:start}
    .a037 .a-product svg{width:26px;height:26px;color:#162456}
    .a037 .a-choice{display:grid;text-align:left;gap:14px;min-height:190px}
    .a037 .a-choice svg{width:30px;height:30px;color:#162456}
    .a037 .a-provider{display:flex;justify-content:center;width:100%;height:44px;gap:10px}
    .a037 .a-provider span{font-weight:700;font-size:17px}
    .a037 .a-or{display:flex;align-items:center;gap:13px;color:#555b65;font-size:12px}
    .a037 .a-or:before,.a037 .a-or:after{content:'';height:1px;background:#e5e7eb;flex:1}
    .a037 .a-field{display:grid;gap:7px}
    .a037 .a-pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .a037 .a-pass{display:flex;gap:8px;align-items:center}
    .a037 .a-pass input{flex:1;min-width:0}
    .a037 .a-rules{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;color:#555b65}
    .a037 .a-rules span{display:flex;gap:6px;align-items:center}
    .a037 .a-rules svg{width:14px;height:14px}
    .a037 .a-rules .valid{color:#27643c}
    .a037 .a-callout{padding:16px;border-radius:9px;background:#f4f6fa;line-height:1.6;font-size:13px}
    .a037 .a-foot{text-align:center;font-size:13px;color:#555b65}
    .a037 .a-foot button{display:inline-flex}
    .a037 .a-illustration{padding:21px;background:#eceff6;color:#162456;display:grid;place-items:center;border-radius:12px;min-height:145px}
    .a037 .a-illustration svg{width:58px;height:58px}
    .industry037{display:grid;gap:14px}
    .industry037 .ind-row{display:grid;gap:7px}
    .industry037 .ind-line{display:flex;gap:9px;align-items:center}
    .industry037 .ind-pick{position:relative;flex:1;min-width:0}
    .industry037 .ind-trigger{display:flex;width:100%;justify-content:space-between;text-align:left;min-height:44px}
    .industry037 .ind-pop{position:absolute;top:calc(100% + 5px);left:0;right:0;z-index:20;background:white;border:1px solid #dfe1e5;border-radius:9px;padding:9px;box-shadow:0 8px 26px #16245616}
    .industry037 .ind-list{max-height:190px;overflow:auto;display:grid;gap:2px;margin-top:7px}
    .industry037 .ind-list button{justify-content:space-between;text-align:left;padding:8px;border-color:transparent;font-size:13px}
    .industry037 .ind-list button:hover,.industry037 .ind-list button:focus-visible{background:#f0f2f7}
    .industry037 .ind-list small{color:#555b65}
    .industry037 .ind-remove{min-width:44px;min-height:44px}
    .industry037 .ind-custom{margin-left:0}
    .industry037 textarea{min-height:92px;resize:vertical}
    .industry037 .ind-error{font-size:13px;color:#9b2525}
  `;
  document.head.append(style);
  const scenario = () => state.scenario || '';
  const consumed = new Set();
  const btn = (id, label, cls = 'outline', disabled = false) =>
    `<button id="${id}" class="${cls}" ${disabled ? 'disabled' : ''}>${label}</button>`;
  function bind(id, fn) {
    app.querySelector('#' + id)?.addEventListener('click', fn);
  }
  function mount(title, description, body, wide = false) {
    app.innerHTML = `<section class="a037"><div class="a-head"><h1>${title}</h1><p class="muted">${description}</p></div><div class="${wide ? '' : 'a-narrow'}">${body}</div></section>`;
  }
  const nav = (id, page) => bind(id, () => go(page));
  function providerButtons(label) {
    return `<button class="a-provider" id="a-google"><span style="color:#315aa8">G</span> ${label} with Google</button><button class="a-provider" id="a-microsoft"><span style="color:#355b96">▦</span> ${label} with Microsoft</button>`;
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
    app.innerHTML = `<section class="a037"><div class="a-welcome"><h1>Build realistic synthetic datasets for your work.</h1><p>Define reusable configurations, generate data for testing and analysis, and retrieve saved results whenever you need them.</p><div class="row">${btn('a-start', 'Get Started ' + icon('arrow'), 'primary')}${btn('a-login', 'Sign in')}</div></div><div class="a-products"><article class="panel a-product">${icon('layers')}<h2>Configure</h2><p>Choose tables, relationships and business rules.</p></article><article class="panel a-product">${icon('settings')}<h2>Generate</h2><p>Review your exact version and approve a generation request.</p></article><article class="panel a-product">${icon('db')}<h2>Reuse</h2><p>Download retained datasets or create a new version.</p></article></div><p class="a-foot"><button id="a-help" class="link">Help and support</button> · Open beta uses credits for generation.</p></section>`;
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
      provider = 'Email and password';
      go('register');
    });
    bind('a-organization', () =>
      modal(
        'Organization registration',
        '<p>The organization registration journey follows the individual desktop wireframes. This screen illustrates account type selection before entry.</p><div class="actions"><button onclick="closeModal()">Return to account type</button></div>',
      ),
    );
    nav('a-login', 'login');
  }
  function registerPage() {
    if (scenario() === 'provider-missing' && provider === 'Email and password') provider = 'Microsoft';
    const external = provider !== 'Email and password';
    mount(
      'Create your individual account',
      'Start with Beta credits and a private Personal workspace.',
      `<section class="panel stack">${external ? `<div class="notice">Continue with ${esc(provider)}. Review the available identity details. Your password is managed by the provider.</div>` : `${providerButtons('Continue')}<div class="a-or">or use email</div>`}
    <div class="a-pair"><label>First name (required)<input id="a-first" required autocomplete="given-name" value="${esc(external && scenario() !== 'provider-missing' ? pending.first : '')}"></label><label>Last name (required)<input id="a-last" required autocomplete="family-name" value="${esc(external && scenario() !== 'provider-missing' ? pending.last : '')}"></label></div><label>Email (required)<input id="a-email" type="email" required autocomplete="email" value="${esc(external && scenario() !== 'provider-missing' ? pending.email : '')}"></label>${external ? '' : passwordField('a-password', true)}
    <p id="a-register-error" class="error" role="alert" hidden></p>${btn('a-register', 'Create account', 'primary')}<button id="a-type" class="link">Change account type</button></section><p class="a-foot" style="margin-top:14px">Already registered? <button id="a-login" class="link">Sign in</button></p>`,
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
    bind('a-register', () => {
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
      pending = { first, last, email };
      if (input) input.value = '';
      state.name = first + ' ' + last;
      state.email = email;
      state.provider = provider;
      state.firstTime = true;
      state.signedIn = false;
      go('verify');
    });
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
        state.signedIn = true;
        state.firstTime = true;
        state.verified = true;
        go('onboarding');
      }, 350);
    });
    nav('a-help', 'help');
  }
  function login() {
    const demoEmail = 'alex@example.com', demoPassword = 'Demo123!';
    const failure = scenario() === 'login-error' && !consumed.has('login-error');
    mount(
      'Sign in to dataConfig',
      'Access your saved configurations, datasets and Sites.',
      `<section class="panel stack">${providerButtons('Sign in')}<div class="a-or">or use email</div><div class="notice between"><div>Demo only<br><strong>${demoEmail}</strong> · <code>${demoPassword}</code></div><button id="fill-demo">Fill demo</button></div><label>Email (required)<input id="a-login-email" type="email" required autocomplete="email" value=""></label>${passwordField('a-login-password')}<p id="a-login-error" class="error" role="alert" ${failure ? '' : 'hidden'}>${failure ? 'Your email or password could not be verified. Try again or reset your password.' : ''}</p>${btn('a-sign-in', 'Sign in', 'primary')}<button id="a-forgot" class="link">Forgot your password?</button></section><p class="a-foot" style="margin-top:15px">New to dataConfig? <button id="a-start" class="link">Get Started</button></p>`,
    );
    bindPassword('a-login-password');
    bind('fill-demo', () => {
      app.querySelector('#a-login-email').value = demoEmail;
      app.querySelector('#a-login-password').value = demoPassword;
      app.querySelector('#a-sign-in').focus();
    });
    app.querySelector('#a-login-password').onkeydown = e => {
      if (e.key === 'Enter') app.querySelector('#a-sign-in').click();
    };
    function signedIn(method, email) {
      if (scenario() === 'site-invite') {
        location.href = 'WF-036.html?scenario=invite-valid#invite/demo';
        return;
      }
      state.provider = method;
      state.email = email;
      state.signedIn = true;
      state.verified = true;
      if (state.firstTime === undefined) state.firstTime = false;
      go('dashboard');
    }
    bind('a-sign-in', () => {
      const email = app.querySelector('#a-login-email'),
        pass = app.querySelector('#a-login-password');
      if (!validEmail(email.value.trim()) || !pass.value) {
        error('a-login-error', 'Enter a valid email and password.');
        (!validEmail(email.value.trim()) ? email : pass).focus();
        return;
      }
      if ((failure && !consumed.has('login-error')) || email.value.trim().toLowerCase() !== demoEmail || pass.value !== demoPassword) {
        consumed.add('login-error');
        error(
          'a-login-error',
          'Your email or password could not be verified. Try again or reset your password.',
        );
        pass.value = '';
        return;
      }
      pass.value = '';
      signedIn('Email and password', demoEmail);
    });
    bind('a-google', () => signedIn('Google', 'alex@example.com'));
    bind('a-microsoft', () => signedIn('Microsoft', 'alex@example.com'));
    nav('a-forgot', 'reset');
    nav('a-start', 'account-type');
  }
  function reset() {
    mount(
      'Reset your password',
      'Enter your login email. Instructions are shown without confirming whether an account exists.',
      `<section class="panel stack"><label>Email address (required)<input id="a-reset-email" type="email" autocomplete="email" required></label><p id="a-reset-error" class="error" role="alert" hidden></p>${btn('a-reset-send', 'Send verification link', 'primary')}<p class="small muted">Google and Microsoft passwords are managed by your sign-in provider.</p><button id="a-login" class="link">Back to sign in</button></section>`,
    );
    bind('a-reset-send', () => {
      const email = app.querySelector('#a-reset-email').value.trim();
      if (!validEmail(email)) {
        error('a-reset-error', 'Enter a valid email address.');
        return;
      }
      pending.email = email;
      go('reset-verify');
    });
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
      `<section class="panel stack">${passwordField('a-new-password', true)}<p id="a-reset-error" role="alert" class="error" hidden></p>${btn('a-reset-done', 'Reset password', 'primary')}</section>`,
    );
    bindPassword('a-new-password', true);
    bind('a-reset-done', () => {
      const p = app.querySelector('#a-new-password');
      if (!rules.every(([, fn]) => fn(p.value))) {
        error('a-reset-error', 'Meet all five beta password requirements.');
        p.focus();
        return;
      }
      p.value = '';
      toast('Password reset demonstrated. Sign in again.');
      go('login');
    });
  }
  const industries = [
    'Healthcare',
    'Finance and Banking',
    'Insurance',
    'Retail and E-commerce',
    'Manufacturing',
    'Government',
    'Accounting',
    'Pharmaceutical',
    'Utilities',
    'Construction',
    'Real Estate',
    'Energy and Natural Resources',
    'Transportation and Logistics',
    'Telecommunications',
    'Education',
    'Automotive',
    'Hospitality and Tourism',
    'Legal Services',
    'Information Technology',
    'Aerospace and Defense',
    'Food and Agriculture',
    'Media and Entertainment',
    'Human Resources and Workforce',
    'Environmental Services',
    'Nonprofit and Charitable Organizations',
  ].sort();
  const aliases = {
    'Retail and E-commerce': 'online store shop shopping retail orders',
    'Finance and Banking': 'personal finance investment budget banking',
    Healthcare: 'hospital clinic medical health',
    'Information Technology': 'software technology IT programming',
    'Hospitality and Tourism': 'hotel travel tourism',
    'Food and Agriculture': 'farm farming food',
    'Transportation and Logistics': 'delivery shipping truck',
  };
  window.mountIndustryFields = function (container, initial = {}) {
    let values = (initial.industries || []).map((name) =>
      industries.includes(name) ? { selected: name, custom: '' } : { selected: 'Custom', custom: name },
    );
    if (!values.length) values = [{ selected: '', custom: '' }];
    let description = initial.description || '',
      open = -1,
      removed = null;
    const names = () =>
      values.map((x) => (x.selected === 'Custom' ? x.custom.trim() : x.selected)).filter(Boolean);
    function show() {
      container.innerHTML = `<div class="industry037"><h2>Which industries do you work in?</h2><p class="muted small">All selections are equally weighted. Choose as many as apply, or leave them blank.</p>${values.map((v, i) => `<div class="ind-row"><label>Industry ${i + 1}</label><div class="ind-line"><div class="ind-pick"><button class="ind-trigger" data-ind-toggle="${i}" aria-expanded="${open === i}">${esc(v.selected || 'Choose or search an industry')}${icon('chevron')}</button><div class="ind-pop" data-ind-pop="${i}" ${open === i ? '' : 'hidden'}><input type="search" data-ind-search="${i}" aria-label="Search industry ${i + 1}" placeholder="Search industries"><div class="ind-list" data-ind-list="${i}"></div></div></div><button class="ind-remove" data-ind-remove="${i}" aria-label="Remove industry ${i + 1}">${icon('close')}</button></div>${v.selected === 'Custom' ? `<label class="ind-custom">Custom industry name<input data-ind-custom="${i}" value="${esc(v.custom)}" placeholder="Enter your industry"></label>` : ''}<p class="ind-error" data-ind-error="${i}" role="alert" hidden></p></div>`).join('')}<div class="row"><button class="outline" id="ind-add">${icon('plus')} Add another industry</button>${removed ? '<button class="link" id="ind-undo">Undo removal</button>' : ''}</div><label>What does your business do, or what are you building? (optional)<textarea id="ind-description" rows="3">${esc(description)}</textarea></label><p id="ind-guidance" class="muted small"></p><p class="small muted">Avoid personal data and confidential details.</p></div>`;
      const field = container.querySelector('#ind-description');
      field.oninput = () => (description = field.value);
      const guidance = container.querySelector('#ind-guidance');
      const selected = names();
      guidance.textContent =
        selected.length === 1
          ? 'Example: describe the projects and data you use in ' + selected[0] + '.'
          : selected.length > 1
            ? 'Describe how your selected industries overlap or support separate projects.'
            : 'Example: describe your project and the kind of data you need.';
      container.querySelectorAll('[data-ind-toggle]').forEach(
        (b) =>
          (b.onclick = () => {
            open = open === Number(b.dataset.indToggle) ? -1 : Number(b.dataset.indToggle);
            show();
            if (open >= 0) container.querySelector('[data-ind-search="' + open + '"]').focus();
          }),
      );
      container.querySelectorAll('[data-ind-custom]').forEach(
        (input) =>
          (input.oninput = () => {
            values[Number(input.dataset.indCustom)].custom = input.value;
          }),
      );
      container.querySelectorAll('[data-ind-remove]').forEach(
        (b) =>
          (b.onclick = () => {
            const index = Number(b.dataset.indRemove);
            removed = { index, entry: values[index] };
            values.splice(index, 1);
            if (!values.length) values.push({ selected: '', custom: '' });
            open = -1;
            show();
            container.querySelector('[data-ind-toggle="' + Math.min(index, values.length - 1) + '"]').focus();
          }),
      );
      container.querySelector('#ind-undo')?.addEventListener('click', () => {
        const r = removed;
        if (values.length === 1 && !values[0].selected) values = [];
        values.splice(r.index, 0, r.entry);
        removed = null;
        show();
        container.querySelector('[data-ind-toggle="' + r.index + '"]').focus();
      });
      container.querySelector('#ind-add').onclick = () => {
        values.push({ selected: '', custom: '' });
        open = values.length - 1;
        show();
        container.querySelector('[data-ind-search="' + open + '"]').focus();
        toast('Industry field added.');
      };
      if (open >= 0) {
        const search = container.querySelector('[data-ind-search="' + open + '"]'),
          list = container.querySelector('[data-ind-list="' + open + '"]');
        function options() {
          const q = search.value.trim().toLowerCase(),
            items = industries.filter((n) => (n + ' ' + (aliases[n] || '')).toLowerCase().includes(q));
          list.innerHTML =
            items
              .map(
                (n) =>
                  `<button data-ind-select="${esc(n)}">${esc(n)}${values.some((v, i) => i !== open && v.selected === n) ? '<small>Already selected</small>' : ''}</button>`,
              )
              .join('') +
            `<button data-ind-select="Custom"><strong>Custom</strong><small>My industry isn't listed</small></button>`;
          list.querySelectorAll('button').forEach(
            (b) =>
              (b.onclick = () => {
                const index = open,
                  name = b.dataset.indSelect;
                values[index] = { selected: name, custom: name === 'Custom' ? search.value.trim() : '' };
                open = -1;
                show();
                const target = container.querySelector(
                  name === 'Custom'
                    ? '[data-ind-custom="' + index + '"]'
                    : '[data-ind-toggle="' + index + '"]',
                );
                target.focus();
              }),
          );
        }
        search.oninput = options;
        search.onkeydown = (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            list.querySelector('button')?.focus();
          }
          if (e.key === 'Escape') {
            e.preventDefault();
            const i = open;
            open = -1;
            show();
            container.querySelector('[data-ind-toggle="' + i + '"]').focus();
          }
        };
        options();
      }
    }
    show();
    return {
      value: () => ({ industries: names(), description }),
      validate: () => {
        const seen = new Set();
        let first = null;
        values.forEach((v, i) => {
          const name = (v.selected === 'Custom' ? v.custom : v.selected).trim(),
            key = name.toLowerCase();
          let msg = '';
          if (v.selected === 'Custom' && !name) msg = 'Enter a custom industry name.';
          else if (name && seen.has(key)) msg = 'This industry is already selected.';
          if (name) seen.add(key);
          const node = container.querySelector('[data-ind-error="' + i + '"]');
          node.hidden = !msg;
          node.textContent = msg;
          if (msg && first === null) first = i;
        });
        if (first !== null) {
          container
            .querySelector('[data-ind-custom="' + first + '"],[data-ind-toggle="' + first + '"]')
            .focus();
          return false;
        }
        return true;
      },
    };
  };
  function onboarding() {
    mount(
      'Welcome, ' + esc((state.name || 'Alex').split(' ')[0]),
      'Tell us about your work to get more relevant template and Library suggestions. You can skip this setup.',
      `<section class="panel stack" style="max-width:760px;margin:auto"><div id="a-industries"></div><div class="actions">${btn('a-skip', 'Skip for now')}${btn('a-continue', 'Continue', 'primary')}</div><button id="a-onboard-help" class="link">Help with this step</button></section>`,
      true,
    );
    const industryUI = mountIndustryFields(
      app.querySelector('#a-industries'),
      state.industryProfile ||
        (scenario() === 'onboarding-custom'
          ? {
              industries: ['Retail and E-commerce', 'Digital preservation'],
              description: 'I test an online store and a small archival project.',
            }
          : {}),
    );
    bind('a-continue', () => {
      if (!industryUI.validate()) return;
      state.industryProfile = industryUI.value();
      state.firstTime = true;
      go('dashboard');
    });
    bind('a-skip', () => {
      state.firstTime = true;
      go('dashboard');
    });
    bind('a-onboard-help', () => {
      state.helpReturn = 'onboarding';
      state.industryProfile = industryUI.value();
      go('help');
    });
  }
  function renderAccess(page) {
    switch (page) {
      case 'account-type':
        return accountType();
      case 'register':
        return registerPage();
      case 'verify':
        return verify();
      case 'login':
        return login();
      case 'reset':
        return reset();
      case 'reset-verify':
        return resetVerify();
      case 'reset-password':
        return resetPassword();
      case 'onboarding':
        return onboarding();
      default:
        return welcome();
    }
  }
  window.renderAccess = renderAccess;
  register(
    'Access and registration',
    [
      ['Welcome', 'welcome'],
      ['Choose account type', 'account-type'],
      ['Email registration', 'register'],
      ['Provider missing identity fields', 'register', 'provider-missing'],
      ['Registration recovery', 'register', 'register-error'],
      ['Email verification', 'verify'],
      ['Expired verification link', 'verify', 'verify-expired'],
      ['Sign in', 'login'],
      ['Sign-in failure', 'login', 'login-error'],
      ['Password recovery', 'reset'],
      ['Reset link', 'reset-verify'],
      ['Expired reset link', 'reset-verify', 'reset-expired'],
      ['Choose a new password', 'reset-password'],
    ],
    renderAccess,
  );
  register(
    'Individual onboarding',
    [
      ['Optional industry context', 'onboarding'],
      ['Custom and multiple industries', 'onboarding', 'onboarding-custom'],
    ],
    renderAccess,
  );
})();
