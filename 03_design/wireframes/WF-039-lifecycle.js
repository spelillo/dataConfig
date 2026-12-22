(() => {
  'use strict';

  const fixtureStates = new Set();
  const actorMemberships = new Map();
  const names = { alex: 'Alex Morgan', marina: 'Marina Patel', jordan: 'Jordan Lee', sam: 'Sam Chen' };
  const formatOrg = () => state.org.name + ' · ' + state.org.id;
  const member = (id) => state.members.find((person) => person.id === id);
  const currentId = () => state.user.id;
  const currentOwner = () => state.members.find((person) => person.role === 'Owner');
  const button = (id, label, cls = '') => '<button id="' + id + '" type="button"' +
    (cls ? ' class="' + cls + '"' : '') + '>' + label + '</button>';
  const bind = (id, action) => app.querySelector('#' + id)?.addEventListener('click', action);
  const notice = (text) => '<p class="notice" role="status">' + esc(text) + '</p>';

  function setActor(person) {
    if (!person) return;
    if (state.user.id !== person.id) {
      actorMemberships.set(state.user.id, state.memberships.map(item => ({ ...item })));
      state.memberships = actorMemberships.get(person.id) || [{ ...state.org, role: person.role }];
    }
    state.user = { id: person.id, name: person.name, email: person.email };
    state.role = person.role;
    state.memberships = state.memberships.map(item => item.id === state.org.id ? { ...item, role: person.role } : item);
  }

  function view(title, description, content) {
    app.innerHTML = '<section class="org039 stack">' + heading(title, description) + content + '</section>';
  }

  function details(person) {
    return '<dl class="lifecycle-meta"><dt>Organization</dt><dd>' + esc(formatOrg()) + '</dd><dt>Member</dt><dd>' +
      esc(person.name) + '</dd><dt>Role</dt><dd>' + esc(person.role) + '</dd></dl>';
  }

  function exampleSites(ownerId) {
    const survivors = ['marina', 'jordan', 'sam'].filter(id => id !== ownerId && member(id));
    return [
      { name: 'Analytics QA', id: 'SITE-22', owner: ownerId, members: [survivors[0], survivors[1]].filter(Boolean),
        creator: names[ownerId] || member(ownerId)?.name || state.user.name },
      { name: 'Retail Reporting', id: 'SITE-29', owner: ownerId, members: [survivors[1], survivors[0]].filter(Boolean),
        creator: names[ownerId] || member(ownerId)?.name || state.user.name },
      { name: 'Sandbox', id: 'SITE-31', owner: ownerId, members: [], creator: names[ownerId] || state.user.name },
    ];
  }

  function successors(ownerId) {
    const owner = currentOwner();
    return exampleSites(ownerId).map(site => ({
      ...site,
      successor: member(site.members[0]) || owner,
      reason: site.members.length ? 'Longest-tenured remaining explicit Site member · joined Nov 12, 2026' : 'No remaining explicit Site members · Organization Owner',
    }));
  }

  function handoffTable(personId, recordedSites = null) {
    const sites = recordedSites || successors(personId);
    return '<section class="panel stack"><h2>Site succession</h2><p>Organization-owned resources and creator attribution are retained. Each Site is evaluated independently.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Site</th><th>Successor</th><th>Basis</th><th>Creator attribution</th></tr></thead><tbody>' +
      sites.map(site => '<tr><td>' + esc(site.name) + '<br><small>' + esc(site.id) + '</small></td><td>' +
      esc(site.successor?.name || 'Requires resolution') + '</td><td>' + esc(site.reason) + '</td><td>' +
      esc(site.creator) + '</td></tr>').join('') + '</tbody></table></div>' +
      '<p class="small muted">Automatic administrative Read alone is not Site membership. These illustrative Sites have distinct membership order.</p></section>';
  }

  function allowedRemoval(person) {
    return person && person.id !== currentId() && person.role !== 'Owner' &&
      (person.role === 'Administrator' ? isOwner() : canManage());
  }

  function finishDeparture(person, forced) {
    const handoffs = successors(person.id);
    state.lifecycle = { outcome: forced ? 'Removed' : 'Left', person: { ...person }, handoffs };
    state.members = state.members.filter(item => item.id !== person.id);
    if (Array.isArray(state.invitations)) {
      state.invitations.forEach(invitation => {
        const issuedByDeparted = invitation.creatorId
          ? invitation.creatorId === person.id
          : invitation.creator === person.name;
        const intendedForDeparted = invitation.email?.toLowerCase() === person.email.toLowerCase();
        if (invitation.status === 'Pending' && (issuedByDeparted || intendedForDeparted)) {
          invitation.status = 'Revoked';
          invitation.revokedBy = state.user.name;
        }
      });
    }
    state.selectedMemberId = null;
    if (state.transfer?.recipientId === person.id && state.transfer.status === 'Pending') {
      state.transfer.status = 'Unavailable';
    }
    if (person.id === currentId()) {
      state.departed = true;
      state.memberships = (state.memberships || []).filter(item => item.id !== state.org.id);
      state.runActive = false;
      state.preview = null;
      state.workspaceAlerts = [];
      state.workspaceFilters = {};
      go('departure');
    } else {
      toast(person.name + ' was removed. Their organization access has ended.');
      go('succession');
    }
  }

  function confirmDeparture(person, forced) {
    const title = forced ? 'Remove member?' : 'Leave organization?';
    const dialog = modal(title, '<form id="leave-confirm" class="stack">' + details(person) +
      '<p>Access to this organization and its Sites, permissions and pending invitations will end immediately. Other memberships remain intact. The organization retains its resources and creator attribution.</p>' +
      '<div class="actions"><button type="button" id="leave-cancel">Cancel</button><button class="danger" type="submit">' +
      (forced ? 'Remove member' : 'Leave organization') + '</button></div></form>');
    dialog.querySelector('#leave-cancel').onclick = closeModal;
    dialog.querySelector('#leave-cancel').focus();
    dialog.querySelector('#leave-confirm').onsubmit = event => {
      event.preventDefault();
      const latest = member(person.id);
      if (!latest || (forced ? !allowedRemoval(latest) : latest.role === 'Owner' || state.runActive)) {
        closeModal();
        toast('Membership, authority or generation status changed. Review the current state.');
        go(forced ? 'remove' : 'leave');
        return;
      }
      event.submitter.disabled = true;
      closeModal();
      finishDeparture(latest, forced);
    };
  }

  function remove() {
    const person = member(state.selectedMemberId || 'jordan');
    if (!allowedRemoval(person)) {
      view('Remove member', 'Review organization membership authority.',
        '<section class="panel stack">' + notice('You cannot remove this member with your current organization role.') +
        button('remove-back', 'Return to members') + '</section>');
      bind('remove-back', () => go('members'));
      return;
    }
    view('Review member removal', 'Remove access to the organization and its Sites.',
      '<section class="panel stack">' + details(person) +
      '<p>This action immediately revokes the member’s organization and Site access, including old links and pending Site eligibility. The organization retains all its resources and attribution.</p>' +
      (state.scenario === 'remove-forced-run' ? notice('This member has an active generation run. Forced access revocation is immediate. The disposition of the in-flight work is an unresolved policy question.') : '') +
      '<div class="actions">' + button('remove-back', 'Cancel') + button('remove-confirm', 'Remove member', 'danger') + '</div></section>' +
      handoffTable(person.id));
    bind('remove-back', () => go('members'));
    bind('remove-confirm', () => confirmDeparture(person, true));
  }

  function leave() {
    const person = member(currentId());
    if (!person || state.departed) return go('departure');
    if (person.role === 'Owner') {
      view('Leave organization', 'The current Owner must transfer organizational ownership before leaving.',
        '<section class="panel stack">' + details(person) +
        notice('Transfer ownership to an eligible current member. Once the transfer is accepted, you become a Member and can leave separately.') +
        '<div class="actions">' + button('leave-back', 'Cancel') + button('leave-transfer', 'Transfer ownership', 'primary') + '</div></section>');
      bind('leave-back', () => go('members'));
      bind('leave-transfer', () => go('transfer'));
      return;
    }
    if (state.runActive) {
      view('Generation in progress', 'Finish generation or confirm cancellation before leaving this organization.',
        '<section class="panel stack">' + details(person) +
        notice('The saved configuration stays in its Site. An interrupted run cannot resume or deliver partial results.') +
        '<div class="actions">' + button('leave-back', 'Cancel') + button('leave-return-run', 'Return to run') + button('leave-stop-run', 'Cancel generation', 'danger') + '</div></section>' +
        '<section class="panel stack"><h2>Wireframe scenario controls</h2>' + button('leave-finish-run', 'Simulate completed run') + '</section>');
      bind('leave-back', () => go('members'));
      bind('leave-return-run', () => {
        view('Generation progress', 'Your approved request is running in the current organization.',
          '<section class="panel stack">' + notice('Generation in progress') + button('leave-revisit', 'Review leave request') + '</section>');
        bind('leave-revisit', leave);
      });
      bind('leave-finish-run', () => { state.runActive = false; leave(); });
      bind('leave-stop-run', () => {
        const dialog = modal('Cancel generation?', '<p>Wait for confirmed cancellation before leaving. Your saved configuration remains in its Site.</p><div class="actions"><button id="keep-generation">Keep running</button><button class="danger" id="stop-generation">Confirm cancellation</button></div>');
        dialog.querySelector('#keep-generation').onclick = closeModal;
        dialog.querySelector('#keep-generation').focus();
        dialog.querySelector('#stop-generation').onclick = event => {
          event.currentTarget.disabled = true;
          event.currentTarget.textContent = 'Confirming stop…';
          setTimeout(() => {
            state.runActive = false;
            closeModal();
            leave();
            toast('Generation cancellation confirmed. You may review departure.');
          }, 350);
        };
      });
      return;
    }
    view('Review departure', 'Leave the organization while retaining other current memberships.',
      '<section class="panel stack">' + details(person) +
      '<p>Your organization and Site access will end, including old links and outstanding permissions. Organization-owned resources and attribution will be retained. Other memberships are unaffected.</p>' +
      '<div class="actions">' + button('leave-back', 'Cancel') + button('leave-confirm-action', 'Leave organization', 'danger') + '</div></section>' +
      handoffTable(person.id));
    bind('leave-back', () => go('members'));
    bind('leave-confirm-action', () => confirmDeparture(person, false));
  }

  function transfer() {
    const owner = currentOwner();
    const record = state.transfer;
    const eligible = state.members.filter(person => person.id !== owner?.id && ['Member','Administrator'].includes(person.role));
    if (!isOwner() && record?.status !== 'Accepted') {
      view('Transfer organization ownership', 'This action requires the current Organization Owner.',
        '<section class="panel stack">' + notice('You do not have authority to transfer ownership.') + button('transfer-back', 'Return to members') + '</section>');
      bind('transfer-back', () => go('members'));
      return;
    }
    if (record?.status === 'Pending') {
      const recipient = member(record.recipientId);
      view('Ownership transfer pending', 'The current Owner retains responsibility until the recipient accepts.',
        '<section class="panel stack"><dl class="lifecycle-meta"><dt>Organization</dt><dd>' + esc(formatOrg()) + '</dd><dt>Current Owner</dt><dd>' +
        esc(owner?.name) + '</dd><dt>Recipient</dt><dd>' + esc(recipient?.name || 'Unavailable') + '</dd><dt>Status</dt><dd>Pending</dd></dl>' +
        '<p>Billing remains visible only to the current Owner. The offer grants no spending authority.</p><div class="actions">' +
        button('transfer-back', 'Return to members') + button('transfer-cancel-offer', 'Cancel offer') + '</div></section>' +
        '<section class="panel stack"><h2>Wireframe scenario controls</h2><p>Review the offer from the intended recipient’s perspective.</p>' +
        button('transfer-preview', 'Preview recipient review', 'primary') + '</section>');
      bind('transfer-back', () => go('members'));
      bind('transfer-cancel-offer', () => {
        if (!isOwner() || currentOwner()?.id !== record.ownerId || currentId() !== record.ownerId || state.transfer !== record || record.status !== 'Pending') {
          toast('Transfer authority or offer status changed. Review the current record.');
          go('transfer');
          return;
        }
        record.status = 'Cancelled';
        transfer();
        toast('Ownership transfer offer cancelled.');
      });
      bind('transfer-preview', () => {
        setActor(recipient);
        go('transfer-recipient');
      });
      return;
    }
    if (record && ['Accepted','Declined','Cancelled','Unavailable'].includes(record.status)) {
      const recipient = member(record.recipientId);
      const accepted = record.status === 'Accepted';
      const message = accepted ? 'The successor is now sole Organization Owner. The former Owner is a standard Member and may leave separately. Billing follows the current Owner immediately.' :
        record.status === 'Unavailable' ? 'The proposed recipient is unavailable. Current ownership and billing remain unchanged. Exceptional transfer policy requires resolution.' :
        'Current ownership and billing visibility are unchanged.';
      view('Ownership transfer ' + record.status.toLowerCase(), formatOrg(),
        '<section class="panel stack">' + notice(message) + '<dl class="lifecycle-meta"><dt>Current Owner</dt><dd>' +
        esc(currentOwner()?.name || 'Requires resolution') + '</dd><dt>Proposed recipient</dt><dd>' +
        esc(recipient?.name || 'Unavailable') + '</dd></dl><div class="actions">' + button('transfer-back', 'Return to members') +
        (accepted ? (currentId() === record.ownerId ? button('transfer-leave', 'Review departure') : button('transfer-former', 'Preview former Owner')) : button('transfer-new', 'Review another eligible member', 'primary')) +
        '</div></section>');
      bind('transfer-back', () => go('members'));
      bind('transfer-leave', () => go('leave'));
      bind('transfer-former', () => {
        setActor(member(record.ownerId));
        go('transfer');
      });
      bind('transfer-new', () => { state.transfer = null; transfer(); });
      return;
    }
    if (!eligible.length) {
      view('Transfer organization ownership', 'An eligible current Member or Administrator must accept ownership.',
        '<section class="panel stack">' + notice('No eligible successor is available. Invite a member before offering an ownership transfer.') +
        '<div class="actions">' + button('transfer-back', 'Cancel') + button('transfer-invite', 'Invite a member', 'primary') + '</div></section>');
      bind('transfer-back', () => go('members'));
      bind('transfer-invite', () => go('invite'));
      return;
    }
    view('Transfer organization ownership', 'Choose a current Member or Administrator to take responsibility.',
      '<form id="transfer-form" class="panel stack"><p>' + esc(formatOrg()) + '</p><label for="transfer-person">Proposed successor (required)</label><select id="transfer-person" required><option value="">Choose a member</option>' +
      eligible.map(person => '<option value="' + esc(person.id) + '">' + esc(person.name + ' · ' + person.role) + '</option>').join('') +
      '</select><p>You remain Owner until the recipient accepts. Acceptance transfers membership oversight and billing visibility, without granting spending authority.</p>' +
      '<div class="actions">' + button('transfer-back', 'Cancel') + '<button class="primary" type="submit">Review offer</button></div></form>');
    bind('transfer-back', () => go('members'));
    app.querySelector('#transfer-form').onsubmit = event => {
      event.preventDefault();
      const recipient = member(app.querySelector('#transfer-person').value);
      if (!recipient || !isOwner() || recipient.role === 'Owner') { toast('Review current eligibility.'); return; }
      const dialog = modal('Offer organization ownership?', '<p>Organization: ' + esc(formatOrg()) + '</p><p>Recipient: ' +
        esc(recipient.name + ' · ' + recipient.role) + '</p><p>The recipient must explicitly accept. Until then you remain responsible.</p><div class="actions"><button id="transfer-cancel">Cancel</button><button id="transfer-send" class="primary">Send offer</button></div>');
      dialog.querySelector('#transfer-cancel').onclick = closeModal;
      dialog.querySelector('#transfer-cancel').focus();
      dialog.querySelector('#transfer-send').onclick = () => {
        if (!isOwner() || !member(recipient.id) || member(recipient.id).role === 'Owner') {
          closeModal(); toast('Recipient eligibility changed.'); transfer(); return;
        }
        state.transfer = { ownerId: currentOwner().id, recipientId: recipient.id, status: 'Pending' };
        closeModal();
        transfer();
      };
    };
  }

  function recipientReview() {
    const record = state.transfer;
    const owner = currentOwner();
    const recipient = record && member(record.recipientId);
    if (!record || record.status !== 'Pending' || !recipient) return go('transfer');
    if (currentId() !== recipient.id) {
      view('Ownership transfer offer', formatOrg(), '<section class="panel stack">' +
        notice('This offer can be accepted only by its intended current recipient.') +
        button('recipient-denied', 'Return to members') + '</section>');
      bind('recipient-denied', () => go('members'));
      return;
    }
    view('Review ownership transfer offer', 'Illustrative recipient perspective · ' + recipient.name,
      '<section class="panel stack"><dl class="lifecycle-meta"><dt>Organization</dt><dd>' + esc(formatOrg()) +
      '</dd><dt>Current Owner</dt><dd>' + esc(owner?.name) + '</dd><dt>Recipient</dt><dd>' + esc(recipient.name) +
      '</dd></dl><p>Accepting makes you the sole Organization Owner, responsible for membership oversight and current Owner billing visibility. Acceptance does not grant spending authority.</p><div class="actions">' +
      button('recipient-back', 'Back to sender preview') + button('recipient-decline', 'Decline offer') + button('recipient-accept', 'Accept ownership', 'primary') + '</div></section>');
    bind('recipient-back', () => { setActor(member(record.ownerId)); go('transfer'); });
    bind('recipient-decline', () => {
      const latestRecipient = member(record.recipientId);
      if (state.transfer !== record || record.status !== 'Pending' || !latestRecipient || currentId() !== latestRecipient.id ||
          currentOwner()?.id !== record.ownerId || latestRecipient.role === 'Owner') {
        toast('This offer is no longer available to your current membership.');
        go('members');
        return;
      }
      record.status = 'Declined';
      setActor(member(record.ownerId));
      go('transfer');
    });
    bind('recipient-accept', () => {
      const latestOwner = currentOwner(), latestRecipient = member(record.recipientId);
      if (state.transfer !== record || record.status !== 'Pending' || latestOwner?.id !== record.ownerId || !latestRecipient || latestRecipient.id !== currentId() || latestRecipient.role === 'Owner') {
        record.status = 'Unavailable';
        setActor(member(record.ownerId));
        go('transfer');
        return;
      }
      latestOwner.role = 'Member';
      latestRecipient.role = 'Owner';
      setActor(latestRecipient);
      record.status = 'Accepted';
      go('transfer');
      toast('Ownership transfer accepted. Billing visibility follows the current Owner.');
    });
  }

  function succession() {
    const record = state.lifecycle;
    if (state.scenario === 'succession-tied' || state.scenario === 'succession-unavailable') {
      view('Site succession requires resolution', formatOrg(),
        '<section class="panel stack">' + notice(state.scenario === 'succession-tied'
          ? 'Two explicit Site members have equal tenure. The tie-resolution policy is unresolved.'
          : 'No explicit Site member remains and the Organization Owner is unavailable. Exceptional succession policy is unresolved.') +
        '<p>Organization-owned resources and contribution attribution are retained. No invented successor is shown.</p>' +
        button('succession-back', 'Return to members') + '</section>');
      bind('succession-back', () => go('members'));
      return;
    }
    const personId = record?.person.id || 'jordan';
    view('Site ownership succession', formatOrg(),
      (record ? '<section class="panel stack">' + notice(record.person.name + ' · ' + record.outcome + '. Access revoked immediately.') + '</section>' : '') +
      handoffTable(personId, record?.handoffs) + '<section class="panel stack"><p>Succession is immediate for ordinary eligible cases. Later deletion of the former account does not initiate another transfer.</p>' +
      button('succession-back', 'Return to members') + '</section>');
    bind('succession-back', () => go('members'));
  }

  function departure() {
    const remaining = state.memberships || [];
    view('Organization access ended', 'Your previous organization membership has ended.',
      '<section class="panel stack">' + notice('Access to the previous organization and its Sites is no longer available.') +
      (remaining.length ? '<h2>Choose a current organization</h2>' + remaining.map(item => '<div class="between"><p>' + esc(item.name + ' · ' + item.id + ' · ' + item.role) +
      '</p><a class="outline" href="WF-038.html?scenario=home-member#home">Open organization</a></div>').join('') :
      '<h2>Find your organization</h2><p>Find an organization, request membership or create an organization.</p><a class="outline" href="WF-038.html?scenario=restricted-empty#restricted">Find your organization</a>') +
      '</section>');
  }

  function fixture(page) {
    const scenario = state.scenario || '';
    if (fixtureStates.has(scenario)) return;
    if (!['remove-', 'leave-', 'transfer-', 'succession-', 'departure-'].some(prefix => scenario.startsWith(prefix))) return;
    fixtureStates.add(scenario);
    if (['leave-member','leave-run','leave-last'].includes(scenario)) {
      member('alex').role = 'Member';
      member('marina').role = 'Owner';
      state.role = 'Member';
    }
    if (['leave-member','leave-run','leave-last','remove-denied'].includes(scenario)) {
      state.memberships = state.memberships.map(item => item.id === state.org.id ? { ...item, role: 'Member' } : item);
    }
    if (scenario === 'leave-run') state.runActive = true;
    if (scenario === 'remove-admin') state.selectedMemberId = 'marina';
    if (scenario === 'remove-denied') {
      member('alex').role = 'Member';
      member('marina').role = 'Owner';
      state.role = 'Member';
      state.selectedMemberId = 'jordan';
    }
    if (scenario === 'transfer-no-eligible') state.members = state.members.filter(person => person.id === 'alex');
    if (['transfer-pending','transfer-recipient','transfer-declined','transfer-accepted','transfer-unavailable'].includes(scenario)) {
      state.transfer = { ownerId: 'alex', recipientId: 'marina', status:
        scenario === 'transfer-declined' ? 'Declined' : scenario === 'transfer-accepted' ? 'Accepted' :
        scenario === 'transfer-unavailable' ? 'Unavailable' : 'Pending' };
      if (scenario === 'transfer-recipient') setActor(member('marina'));
      if (scenario === 'transfer-accepted') {
        member('alex').role = 'Member';
        member('marina').role = 'Owner';
        setActor(member('alex'));
      }
    }
    if (scenario === 'leave-last') state.memberships = [{ ...state.org, role: 'Member' }];
    if (scenario === 'departure-remaining' || scenario === 'departure-forced-run') {
      state.departed = true;
      state.memberships = [{ name: 'Deloitte — XYZ Team', id: 'ORG-X7K2', role: 'Member' }];
      if (scenario === 'departure-forced-run') state.runActive = false;
    }
    if (scenario === 'departure-last') {
      state.departed = true;
      state.memberships = [];
    }
  }

  register('Departure, transfer and succession', [
    ['Remove Member','remove','remove-member'], ['Remove Administrator','remove','remove-admin'],
    ['Removal denied','remove','remove-denied'], ['Forced removal during run','remove','remove-forced-run'],
    ['Voluntary leave','leave','leave-member'], ['Active run before leaving','leave','leave-run'], ['Owner leave requires transfer','leave','leave-owner'],
    ['Leave last membership','leave','leave-last'], ['Offer ownership transfer','transfer','transfer-offer'],
    ['Pending ownership offer','transfer','transfer-pending'], ['Recipient reviews offer','transfer-recipient','transfer-recipient'],
    ['Declined transfer','transfer','transfer-declined'], ['Accepted transfer','transfer','transfer-accepted'],
    ['No eligible successor','transfer','transfer-no-eligible'], ['Unavailable successor','transfer','transfer-unavailable'],
    ['Ordinary Site succession','succession','succession-standard'], ['Tied Site tenure','succession','succession-tied'],
    ['Unavailable fallback Owner','succession','succession-unavailable'],
    ['Departure with remaining memberships','departure','departure-remaining'], ['Forced access loss during generation','departure','departure-forced-run'], ['Last membership lost','departure','departure-last'],
  ], page => {
    fixture(page);
    ({ remove, leave, transfer, 'transfer-recipient': recipientReview, succession, departure })[page]?.();
  });
})();
