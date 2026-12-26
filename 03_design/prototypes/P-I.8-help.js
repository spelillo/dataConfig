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
  const signed = () => state.signedIn;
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
  const contacts = (supportPrimary = false) =>
    '<div class="panel"><h2>Contact us</h2><p>Choose the appropriate destination.</p>' +
    actions(
      btn('Get support', 'support', supportPrimary),
      btn('Give feedback', 'feedback'),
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
      '<section class="inventory help037"><header class="intro"><h1 tabindex="-1">' +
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
      ? ['dashboard', 'usage', 'billing', 'account', 'profile', 'onboarding', 'active-run']
      : ['welcome', 'login', 'register', 'verify', 'reset'];
    navigate(allowed.includes(target) ? target : signed() ? 'dashboard' : 'help');
  };
  const css = document.createElement('style');
  css.textContent =
    '.help037{max-width:1080px;margin-inline:auto;display:grid;gap:18px}.help037 .panel{padding:24px;display:grid;gap:16px}.help037 form{display:grid;gap:16px}.help037 label{display:grid;gap:7px}.help037 input,.help037 select,.help037 textarea{width:100%;font:inherit;padding:12px;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);color:inherit}.help037 textarea{resize:vertical}.help037 button{min-height:44px}.help037 .actions{flex-wrap:wrap;gap:var(--s-2)}.help037 .help-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.help037 .help-grid button{text-align:left}.help037 dl{display:grid;grid-template-columns:145px 1fr;gap:12px;overflow-wrap:anywhere}.help037 dd{margin:0;white-space:pre-wrap}.help037 h1:focus-visible{outline:3px solid var(--brand);outline-offset:2px}.help037 .thread{border-bottom:1px solid var(--line);padding:12px 0}.help037 #help-error:empty{display:none}';
  document.head.appendChild(css);
  function renderHelp(page) {
    const scenario = state.scenario || '';
    if (page === 'help-detail' && scenario === 'thread-denied') {
      wrap(
        'Request unavailable',
        'Check the request reference or use the original verified account.',
        contacts(true),
      );
      return;
    }
    if (!signed() && page === 'help-requests') return navigate('help-find');
    if (!signed() && page === 'help-recovery-verify' && !draft.email) draft.email = 'alex@example.com';
    if (!signed() && page === 'help-review' && attempt === 'support' && (!verified || scoped))
      return navigate('help-recovery');
    if (!signed() && page === 'help-support' && scoped) return navigate('help-recovery');
    if (!signed() && page === 'help-recovery') verified = false;
    if (!state.seedStatus && ['resolved', 'closed'].includes(scenario)) {
      status = scenario === 'resolved' ? 'Resolved' : 'Closed';
      state.seedStatus = true;
    }
    const expired = scenario === 'guest-verify-expired' && !state.resent;
    if (scenario === 'reference-revoked' && !state.referenceRemoved) draft.reference = 'Dataset DS-1048';
    if (['review-example', 'reference-revoked', 'send-failed'].includes(scenario) && !draft.description)
      draft = {
        category: 'Datasets and downloads',
        subject: 'ZIP verification failed twice',
        description: 'Retry verification showed the same error. I expected the ZIP to download.',
        reference: draft.reference || 'None',
      };
    if (['reply-example', 'reply-unknown', 'reply-failed', 'reply-update'].includes(scenario) && !reply)
      reply = 'Yes, verification failed twice.';
    if (expired) verified = false;
    let submit;
    switch (page) {
      case 'help':
      case 'help-search': {
        if (scenario === 'search-empty' && !query) query = 'unmatched query';
        const results = topics.filter(
          (t) =>
            t.toLowerCase().includes(query.toLowerCase()) ||
            (t === 'Datasets' && /zip|download|verification/i.test(query)),
        );
        const failure = scenario === 'search-error' && !fixed;
        const content =
          page === 'help-search'
            ? failure
              ? notice('Help could not be loaded.') + btn('Retry', 'retry', true)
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
              btn('Search', 'search', !(page === 'help-search' && failure)) +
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
            'Choose New Configuration, then start from a template, import a schema or describe your tables. You can skip industry setup and add it later.',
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
              actions(btn('Return to task', 'return', true), btn('Back to Help', 'help')),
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
                btn('Resend', 'resend', expired),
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
              esc(signed() ? state.email : draft.email || '') +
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
        if (kind === 'support' && signed())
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
                    ? state.email
                    : draft.email || ''
                  : attempt === 'feedback'
                    ? draft.consent
                      ? state.email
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
        if (scenario === 'received') accepted = true;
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
                    btn('Return to task', 'return', true),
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
                  ? btn('Start a new request', 'support', true)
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
            if (scenario === 'reference-revoked' && !state.referenceRemoved) {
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
            if (scenario === 'send-failed' && !state.sendFailed) {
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
              if (scenario === 'reply-failed') {
                toast('Reply not sent. Your message is saved here.');
                return;
              }
              if (scenario === 'reply-update') {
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
              if (scenario === 'reply-unknown') {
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
