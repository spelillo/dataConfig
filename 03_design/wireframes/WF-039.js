const groups = [], routes = new Map(), params = new URLSearchParams(location.search);
const scenario = params.get('scenario') || '';
const roles = { owner:'Owner', admin:'Administrator', administrator:'Administrator', member:'Member' };
const startRole = roles[params.get('role')?.toLowerCase()] || 'Owner';
const state = {
  scenario,
  role: startRole,
  org: { name:'Northstar Outfitters', id:'ORG-N5M8' },
  user: { id:'alex', name:'Alex Morgan', email:'alex@example.com' },
  members: [
    { id:'alex', name:'Alex Morgan', email:'alex@example.com', role:startRole },
    { id:'marina', name:'Marina Patel', email:'marina@example.com', role:startRole === 'Owner' ? 'Administrator' : 'Owner' },
    { id:'jordan', name:'Jordan Lee', email:'jordan@example.com', role:'Member' },
    { id:'sam', name:'Sam Chen', email:'sam@example.com', role:'Member' },
  ],
  memberships: [
    { name:'Northstar Outfitters', id:'ORG-N5M8', role:startRole },
    { name:'Deloitte — XYZ Team', id:'ORG-X7K2', role:'Member' },
  ],
  nameDiscovery: scenario === 'settings-on',
  departed: false,
  runActive: false,
  selectedMemberId: null,
};
function canManage() { return !state.departed && ['Owner','Administrator'].includes(state.role); }
function isOwner() { return !state.departed && state.role === 'Owner'; }
function setFixtureRole(role) {
  state.role = role;
  state.members.find((member) => member.id === 'alex').role = role;
  state.members.find((member) => member.id === 'marina').role = role === 'Owner' ? 'Administrator' : 'Owner';
  const membership = state.memberships.find((item) => item.id === state.org.id);
  if (membership) membership.role = role;
}
function register(title, items, render) {
  groups.push({ title, items });
  for (const [label, route] of items) if (!routes.has(route)) routes.set(route, { label, render });
}
function go(route) {
  if (location.hash === '#' + route) refresh();
  else location.hash = route;
}
function heading(title, description) {
  return '<header class="org-heading"><h1>' + esc(title) + '</h1>' +
    (description ? '<p class="muted">' + esc(description) + '</p>' : '') + '</header>';
}
// Each document starts an independent Northstar example for this role.
function workspaceExample(role, page) {
  const fixture = { Owner: 'owner&scenario=base', Administrator: 'admin&scenario=read', Member: 'member&scenario=member-empty' }[role];
  return 'WF-040.html?role=' + fixture + '#' + page;
}
function orgHomeUrl(route = 'home') {
  if (route === 'sites') return workspaceExample(state.role, route);
  const role = state.role === 'Owner' ? 'northstar-owner' : state.role === 'Administrator' ? 'northstar-admin' : 'northstar-member';
  return 'WF-038.html?scenario=' + role + '#' + route;
}
function shell(page) {
  const guest = page === 'states';
  document.body.classList.toggle('visitor', guest);
  const labels = {
    members:'Members', invite:'Invite member', 'invite-review':'Review invitation', invitations:'Pending invitations',
    'invitation-status':'Invitation status', 'revoke-invitation':'Revoke invitation',
    requests:'Join requests', 'request-review':'Review join request', 'admission-audit':'Admission history',
    promote:'Promote member', remove:'Remove member', leave:'Leave organization', transfer:'Ownership transfer', 'transfer-recipient':'Review transfer offer',
    departure:'My organizations', succession:'Site succession', settings:'Organization settings',
    billing:'Billing', account:'Account', usage:'Usage',
  };
  const title = labels[page] || routes.get(page)?.label || 'Review states';
  document.title = title + ' · WF-039 · dataConfig';
  document.querySelector('#crumb').innerHTML = icon('users') + '<span>' +
    esc(state.departed ? 'Organization account' : state.org.name) + '</span><b class="slash">/</b>' + esc(title);
  document.querySelector('#workspace038').innerHTML = state.departed ? '' :
    '<button data-destination="organizations" aria-label="My organizations, current ' + esc(state.org.name) + '">' +
    icon('users') + '<span><strong>' + esc(state.org.name) + '</strong><small>' + esc(state.org.id) + ' · ' + esc(state.role) +
    '</small></span>' + icon('chevron') + '</button>';
  const nav = state.departed ? [
    ['My organizations','layout','departure'], ['Find your organization','search','find']
  ] : [
    ['Home','grid','home'], ['Sites','layers','sites'], ['Organization','users','members'], ['My organizations','layout','organizations'],
  ];
  document.querySelector('#rail nav').innerHTML = nav.map(([title, image, route]) => {
    const path = route === 'members' ? '#members' : route === 'departure' ? '#departure' :
      route === 'organizations' ? orgHomeUrl('organizations') :
      route === 'find' ? (state.memberships.length ? 'WF-038.html?scenario=find-another#find' : 'WF-038.html?scenario=restricted-empty#restricted') : orgHomeUrl(route);
    const active = !state.departed && route === 'members';
    return '<a href="' + path + '"' + (active ? ' class="active" aria-current="page"' : '') + '>' +
      icon(image) + '<span class="nav-label">' + title + '</span></a>';
  }).join('');
  const account = document.querySelector('#account');
  account.innerHTML = '<button data-destination="account">Account</button>' +
    (!state.departed ? '<button data-destination="usage">Usage</button>' : '') +
    (isOwner() ? '<button data-destination="billing">Billing</button>' : '');
  document.querySelector('#profile').innerHTML = esc(state.user.name.split(' ')[0] + ' ' + (state.user.name.split(' ')[1]?.[0] || '') + '.') + icon('chevron');
  document.querySelector('#profile').setAttribute('aria-label', state.user.name + ' account menu');
}
function membershipNav(page) {
  if (state.departed) return '';
  const active = ({ invite:'invitations', 'invite-review':'invitations', 'invitation-status':'invitations', 'revoke-invitation':'invitations',
    'request-review':'requests', promote:'members', remove:'members', succession:'members', leave:'settings', transfer:'settings',
    'transfer-recipient':'settings' })[page] || page;
  const links = [['Members','members']];
  if (canManage()) links.push(['Pending invitations','invitations'],['Join requests','requests']);
  if (isOwner()) links.push(['Admission history','admission-audit']);
  links.push(['Settings','settings']);
  return '<nav id="membership-nav" class="subnav" aria-label="Organization sections">' + links.map(([label, route]) =>
    '<a href="#' + route + '"' + (active === route ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>').join('') + '</nav>';
}
function renderIndex() {
  app.innerHTML = '<section class="org039 org038"><h1>Organization membership and authority</h1><p>WF-039 · Desktop review states. Each link opens an independent illustrative fixture.</p><div class="state-groups">' +
    groups.map(({ title, items }) => '<section class="panel"><h2>' + esc(title) + '</h2>' +
    items.map(([label, route, sc]) => '<a href="?scenario=' + encodeURIComponent(sc || 'base') + '#' + route + '">' + esc(label) + '</a>').join('') + '</section>').join('') + '</div></section>';
}
function refresh() {
  closeModal();
  document.querySelectorAll(':popover-open').forEach((el) => el.hidePopover());
  let page = location.hash.slice(1) || 'members';
  if (page !== 'states' && !routes.has(page)) page = 'members';
  if (state.departed && !['departure','states','account','help'].includes(page)) page = 'departure';
  if (page !== (location.hash.slice(1) || 'members')) history.replaceState(null, '', '#' + page);
  state.page = page;
  app.replaceChildren();
  if (page === 'states') renderIndex();
  else routes.get(page).render(page);
  decorateView();
}
function decorateView() {
  const page = state.page;
  if (!page) return;
  const body = app.querySelector('section');
  if (body) {
    body.classList.add('org039');
    if (['members','invite','invite-review','invitation-status','invitations','revoke-invitation','requests','request-review','admission-audit','promote','remove','leave','transfer','transfer-recipient','succession','settings'].includes(page) && !body.querySelector('#membership-nav')) {
      const header = body.querySelector(':scope > header');
      if (header) header.insertAdjacentHTML('afterend', membershipNav(page));
      else body.insertAdjacentHTML('afterbegin', membershipNav(page));
    }
  }
  shell(page);
}
new MutationObserver(decorateView).observe(app, { childList: true });
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-destination]');
  if (!button) return;
  const route = button.dataset.destination;
  if (route === 'organizations') location.href = orgHomeUrl('organizations');
  else if (route === 'home' || route === 'sites') location.href = orgHomeUrl(route);
  else if (route === 'find') location.href = state.memberships.length ? 'WF-038.html?scenario=find-another#find' : 'WF-038.html?scenario=restricted-empty#restricted';
  else go(route);
});
window.addEventListener('hashchange', () => {
  refresh();
  if (!sheet.open && !app.contains(document.activeElement)) app.focus({ preventScroll: true });
  window.scrollTo(0,0);
});
function settings() {
  if (!state.settingsFixtureApplied) {
    state.settingsFixtureApplied = true;
    if (scenario === 'settings-member') setFixtureRole('Member');
    if (scenario === 'settings-admin') setFixtureRole('Administrator');
  }
  const owner = isOwner(), on = state.nameDiscovery;
  app.innerHTML = '<section class="org039">' + heading('Organization settings', state.org.name + ' · ' + state.org.id) +
    '<section class="panel stack"><h2>Organization information</h2><dl><dt>Organization name</dt><dd>' + esc(state.org.name) +
    '</dd><dt>Organization ID</dt><dd>' + esc(state.org.id) + '</dd><dt>Your role</dt><dd>' + esc(state.role) + '</dd></dl></section>' +
    (owner ? '<section class="panel stack"><h2>Discovery</h2><div class="setting-row"><div><h3>Find by organization name</h3>' +
      '<p>Allow verified organization customers to find your display name and short organization ID by name. They must request membership or receive an invitation before they can join.</p></div>' +
      '<label class="row"><input id="name-discovery" type="checkbox" ' + (on ? 'checked' : '') + '>Enabled</label></div>' +
      '<p id="discovery-status" role="status" class="notice">' + (on ? 'Name search is enabled.' : 'Name search is off. People can locate this organization by exact organization code.') + '</p>' +
      '<div class="code-row"><label for="organization-code">Organization code</label><input id="organization-code" value="' + esc(state.org.id) + '" readonly><button id="copy-org-code" type="button">' + icon('link') + ' Copy code</button></div>' +
      '<p class="small muted">An organization code locates this workspace. It does not grant membership or Site access.</p></section>' : '') +
    '<section class="panel stack"><h2>Ownership and membership</h2>' +
    (owner ? '<p>As Organization Owner, you must transfer ownership to a current Member or Administrator before leaving.</p><div class="actions"><button data-destination="transfer">Transfer ownership</button></div>' :
    '<p>Leaving immediately removes your organization and Site access after any required run completion or cancellation.</p>') +
    '<div class="actions"><button data-destination="leave" class="outline">Leave organization</button></div></section></section>';
  document.querySelector('#name-discovery')?.addEventListener('change', (event) => {
    if (!isOwner()) return refresh();
    state.nameDiscovery = event.currentTarget.checked;
    document.querySelector('#discovery-status').textContent = state.nameDiscovery ? 'Name search is enabled.' : 'Name search is off. People can locate this organization by exact organization code.';
    toast('Organization discovery updated.');
  });
  document.querySelector('#copy-org-code')?.addEventListener('click', async () => {
    if (!isOwner()) return refresh();
    const input = document.querySelector('#organization-code');
    try {
      if (scenario === 'settings-copy-failed') throw new Error();
      await navigator.clipboard.writeText(input.value);
      toast('Organization code copied.');
    } catch (error) {
      input.focus(); input.select(); toast('Copy the selected organization code.');
    }
  });
}
function related(page) {
  const titles = { account:'Account', usage:'Usage', billing:'Billing', help:'Help and support' };
  const blocked = page === 'billing' && !isOwner();
  const title = blocked ? 'Billing unavailable' : titles[page];
  app.innerHTML = '<section class="org039">' + heading(title, state.departed || page === 'account' ? 'Organization account' : state.org.name + ' · ' + state.org.id) +
    '<section class="panel stack"><h2>' + esc(title) + '</h2><p>' + (blocked ? 'Billing is available only to the current Organization Owner.' :
    page === 'billing' ? 'You have current Owner billing visibility. Review the illustrative billing summary.' :
    page === 'help' ? 'Help and account support continue in the existing Help experience.' :
    'Review your account and authorized usage in the desktop walkthrough.') +
    '</p><div class="actions">' +
    (!blocked && !state.departed ? '<a class="primary" href="' + workspaceExample(state.role, page) +
      '">Open ' + esc(title) + ' example</a>' : '') +
    '<button data-destination="' + (state.departed ? 'departure' : 'members') + '">Return</button></div></section></section>';
}
register('Organization settings', [
  ['Owner settings · discovery off','settings','settings-off'], ['Owner settings · discovery on','settings','settings-on'],
  ['Copy organization code fallback','settings','settings-copy-failed'], ['Administrator settings','settings','settings-admin'],
  ['Member settings','settings','settings-member'],
], settings);
register('Authority handoff destinations', [
  ['Owner billing','billing','billing-owner'], ['Account','account'], ['Usage','usage'], ['Help','help']
], related);
