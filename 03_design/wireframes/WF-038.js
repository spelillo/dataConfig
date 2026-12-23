const groups = [], routes = new Map();
const scenario = new URLSearchParams(location.search).get('scenario') || '';
const examples038 = [
  { name: 'Deloitte — XYZ Team', id: 'ORG-X7K2', role: 'Member', sites: [] },
  { name: 'Northstar Outfitters', id: 'ORG-N5M8', role: 'Owner', sites: [{ name: 'Retail QA', access: 'Owner' }] },
  { name: 'Deloitte — Audit Tools', id: 'ORG-A4R9', role: 'Administrator', sites: [{ name: 'Audit testing', access: 'Read' }] },
];
const state = {
  scenario,
  signedIn: false,
  verified: false,
  name: 'Alex Morgan',
  email: 'alex@example.com',
  memberships: [],
  active: null,
  invitePending: false,
  request: null,
  runActive: false,
  preview: null,
  notifications: { read: ['welcome'] },
};
const guestRoutes = new Set(['welcome', 'account-type', 'register', 'verify', 'login', 'reset', 'reset-verify', 'reset-password', 'expired']);
const orgRoutes = new Set(['home', 'organizations', 'sites', 'members', 'switch-run', 'run-progress', 'usage', 'billing']);
let freshNavigation = false;
function register(title, items, render) {
  groups.push({ title, items });
  for (const [label, route] of items) if (!routes.has(route)) routes.set(route, { label, render });
}
function go(route) {
  if (route === 'help' && state.page !== 'help') state.returnPage = state.page;
  freshNavigation = true;
  if (location.hash === '#' + route) refresh();
  else location.hash = route;
}
function clearIdentityScope() {
  Object.assign(state, {
    memberships: [], active: null, request: null, runActive: false, switchTarget: null,
    preview: null, notifications: { read: [] }, workspaceFilters: {}, workspaceAlerts: [],
    revokedDestination: null, returnPage: null,
  });
  state.resetDiscovery();
}
function activeOrg() {
  return state.memberships.find((org) => org.id === state.active);
}
function setExample(kind) {
  if (state.initializedExample) return;
  state.initializedExample = true;
  state.signedIn = state.verified = true;
  // Keep the active role when returning from the membership walkthrough.
  const northstarRole = new Map([
    ['northstar-owner', 'Owner'], ['northstar-admin', 'Administrator'], ['northstar-member', 'Member'],
  ]).get(scenario);
  if (northstarRole) {
    const northstar = { ...examples038[1], role: northstarRole };
    if (northstarRole !== 'Owner') {
      northstar.sites = northstarRole === 'Administrator' ? [{ name: 'Retail QA', access: 'Read' }] : [];
    }
    state.memberships = [northstar, { ...examples038[0] }];
    state.active = northstar.id;
    return;
  }
  const chosen = kind === 'owner' ? 1 : kind === 'admin' ? 2 : 0;
  state.memberships = kind === 'multi' || kind === 'run' || kind === 'revoked-switch'
    ? examples038.map((org) => ({ ...org }))
    : [{ ...examples038[chosen] }];
  state.active = state.memberships[0].id;
  if (kind === 'run') {
    state.runActive = true;
    state.memberships[0].sites = [{ name: 'Analytics QA', access: 'Edit' }];
    state.runSite = 'Analytics QA';
  }
  if (kind === 'revoked-switch') state.revokedDestination = state.memberships[1].id;
}
function shell(page) {
  const org = activeOrg();
  const guest = !state.signedIn || !state.verified || state.accountType === 'Individual' || page === 'states' || guestRoutes.has(page);
  document.body.classList.toggle('visitor', guest);
  const labels = {
    home: 'Home', organizations: 'My organizations', invite: 'Invitation', restricted: 'Find your organization',
    register: 'Register', verify: 'Verify email', login: 'Sign in', find: 'Find your organization',
    request: 'Membership request', create: 'Create an organization', 'switch-run': 'Generation in progress',
    'run-progress': 'Generation progress', account: 'Account', members: 'Organization', sites: 'Sites',
    usage: 'Usage', billing: 'Billing', help: 'Help', states: 'Review states',
  };
  const label = labels[page] || routes.get(page)?.label || 'Review states';
  document.title = label + ' · WF-038 · dataConfig';
  document.querySelector('#crumb').innerHTML = icon('users') + '<span>' +
    esc(org?.name || 'Organization account') + '</span><b class="slash">/</b>' + esc(label);
  document.querySelector('#workspace038').innerHTML = org
    ? '<button data-destination="organizations" aria-label="My organizations, current ' + esc(org.name) + '">' +
      icon('users') + '<span><strong>' + esc(org.name) + '</strong><small>' + esc(org.id) + ' · ' + esc(org.role) + '</small></span>' + icon('chevron') + '</button>'
    : '';
  const nav = org ? [
    ['Home','grid','home'], ['Sites','layers','sites'], ['Organization','users','members'], ['My organizations','layout','organizations'],
  ] : state.signedIn ? [['Find your organization','search','find'],['Create an organization','plus','create']] : [];
  document.querySelector('#rail nav').innerHTML = nav.map(([title, img, route]) =>
    '<a href="#' + route + '" ' + (page === route ? 'class="active" aria-current="page"' : '') + '>' +
    icon(img) + '<span class="nav-label">' + title + '</span></a>').join('');
  document.querySelector('#account').innerHTML =
    '<button data-destination="account">Account</button>' +
    (org ? '<button data-destination="usage">Usage</button>' : '') +
    (org?.role === 'Owner' ? '<button data-destination="billing">Billing</button>' : '');
  document.querySelector('#profile').innerHTML = esc(state.name.split(' ')[0] + ' ' + (state.name.split(' ')[1]?.[0] || '') + '.') + icon('chevron');
  document.querySelector('#profile').setAttribute('aria-label', state.name + ' account menu');
}
function refresh() {
  closeModal();
  document.querySelectorAll(':popover-open').forEach((el) => el.hidePopover());
  let page = location.hash.slice(1) || 'welcome';
  if (page !== 'states' && !routes.has(page)) page = 'welcome';
  if (!state.page && ['account', 'help'].includes(page) && /^northstar-(owner|admin|member)$/.test(scenario)) {
    setExample('northstar');
  }
  if (!state.page && scenario === 'account-verified' && page === 'account') {
    state.signedIn = state.verified = true;
  }
  if (page === 'account' && (!state.signedIn || !state.verified || state.accountType === 'Individual')) page = 'login';
  if (!state.page && orgRoutes.has(page) && scenario) {
    const kind = ({
      'home-owner':'owner','home-admin':'admin','multiple':'multi','active-run':'run','revoked-switch':'revoked-switch',
      'billing-owner':'owner','last-membership':'member','scoped-link':'multi',
    })[scenario] || (page === 'organizations' ? 'multi' : 'member');
    setExample(kind);
  }
  if (scenario === 'last-membership' && !state.lastMembershipChecked) {
    state.lastMembershipChecked = true;
    state.memberships = [];
    state.active = null;
    toast('Your previous organization membership has ended.');
  }
  const historicalOrg = !freshNavigation && history.state?.org;
  freshNavigation = false;
  if (orgRoutes.has(page) && historicalOrg && historicalOrg !== state.active && page !== 'organizations') {
    if (historicalOrg === state.revokedDestination || !state.memberships.some((org) => org.id === historicalOrg)) {
      state.memberships = state.memberships.filter(org => org.id !== historicalOrg);
      page = state.memberships.length ? 'organizations' : 'restricted';
      toast('Organization access is no longer available.');
    } else if (state.runActive) {
      state.switchTarget = historicalOrg;
      page = 'switch-run';
    } else {
      state.active = historicalOrg;
      state.preview = null;
      state.workspaceFilters = {};
      state.workspaceAlerts = [];
    }
  }
  if (orgRoutes.has(page) && (!state.signedIn || !state.verified || state.accountType === 'Individual' || !activeOrg())) {
    page = state.signedIn && state.verified ? 'restricted' : 'login';
  }
  if (page === 'billing' && activeOrg()?.role !== 'Owner') page = state.signedIn ? (activeOrg() ? 'home' : 'restricted') : 'login';
  if (orgRoutes.has(page)) history.replaceState({ org: state.active }, '', '#' + page);
  else if (page !== (location.hash.slice(1) || 'welcome')) history.replaceState(null, '', '#' + page);
  state.page = page;
  app.replaceChildren();
  if (page === 'states') {
    app.innerHTML = '<section class="org038"><h1>Organization access</h1><p>WF-038 · Desktop review states. Each link opens an independent illustrative fixture.</p><div class="state-groups">' +
      groups.map(({ title, items }) => '<section class="panel"><h2>' + esc(title) + '</h2>' +
        items.map(([label, route, sc]) => '<a href="?scenario=' + encodeURIComponent(sc || 'base') + '#' + route + '">' + esc(label) + '</a>').join('') + '</section>').join('') + '</div></section>';
    shell(page);
  } else {
    routes.get(page).render(page);
    shell(page);
  }
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-destination]');
  if (button) {
    if (button.dataset.example && activeOrg()?.id === 'ORG-N5M8' && !state.runActive) {
      location.href = workspaceExample(activeOrg().role, button.dataset.example);
      return;
    }
    if (button.dataset.destination === 'find' && state.page === 'organizations') state.findReturn = 'organizations';
    go(button.dataset.destination);
  }
});
window.addEventListener('hashchange', () => {
  refresh();
  if (!sheet.open && !app.contains(document.activeElement)) app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
function heading(title, description) {
  return '<header class="org-heading"><h1>' + esc(title) + '</h1><p>' + esc(description) + '</p></header>';
}
function switchTo(id) {
  const destination = state.memberships.find((org) => org.id === id);
  if (!destination || state.revokedDestination === id) {
    state.memberships = state.memberships.filter((org) => org.id !== id);
    if (state.active === id) state.active = null;
    toast('Organization access is no longer available. Choose a current membership.');
    go(activeOrg() ? 'organizations' : 'restricted');
    return;
  }
  if (state.active === id) return go('home');
  if (state.runActive) {
    state.switchTarget = id;
    go('switch-run');
    return;
  }
  state.active = id;
  state.preview = null;
  state.workspaceFilters = {};
  state.workspaceAlerts = [];
  state.switchTarget = null;
  go('home');
  toast('Switched to ' + destination.name + '.');
}
function orgHome() {
  const org = activeOrg();
  if (!org) return go('restricted');
  const sites = org.sites || [];
  app.innerHTML = '<section class="org038">' + heading(org.name, 'Organization home') +
    '<div class="panel org-context"><div class="between"><div class="row"><span class="org-icon">' + icon('users') +
    '</span><div><h2>' + esc(org.name) + '</h2><div class="org-meta">' + esc(org.id) +
    '<span class="org-badge">' + esc(org.role) + '</span></div></div></div><button data-destination="organizations">My organizations ' + icon('chevron') +
    '</button></div>' + (org.description ? '<p>' + esc(org.description) + '</p>' : '') + '</div>' +
    (state.runActive ? '<div class="notice between"><strong>' + esc(state.runSite || 'Retail QA') + ' · Generation in progress</strong><button data-destination="run-progress">Return to run</button></div>' : '') +
    '<section class="panel stack"><div class="between"><h2>Sites</h2><button class="primary" data-destination="sites" data-example="site-create">' + icon('plus') +
    ' Create Site</button></div>' + (sites.length ? '<div class="list038">' + sites.map((site) =>
    '<div class="between"><div class="row">' + icon('layers') + '<div class="org-list-text"><strong>' + esc(site.name) +
    '</strong><small>' + esc(site.access) + ' access · ' + esc(org.name) + '</small></div></div><button data-destination="sites" data-example="overview">Open Site</button></div>').join('') +
    '</div>' : '<div class="org-empty"><span class="org-icon">' + icon('layers') + '</span><h2>No Sites yet</h2><p class="muted">Create a Site or join a Site shared with you in this organization.</p></div>') +
    '</section><div class="organization-grid"><section class="panel org-card"><span class="org-icon">' + icon('users') +
    '</span><h2>Organization</h2><p>View your organization and membership.</p><button data-destination="members">View organization ' + icon('arrow') +
    '</button></section><section class="panel org-card"><span class="org-icon">' + icon('help') +
    '</span><h2>Help</h2><p>Get help with your organization or account.</p><button data-destination="help">Help and support ' + icon('arrow') +
    '</button></section></div></section>';
}
function organizations() {
  app.innerHTML = '<section class="org038">' + heading('My organizations', 'Select an organization to work in. You can only work in one organization at a time.') +
    '<section class="panel stack"><h2>Your organizations</h2><div class="list038">' +
    state.memberships.map((org) => '<div class="between"><div class="row"><span class="org-icon">' + icon('users') +
      '</span><div class="org-list-text"><strong>' + esc(org.name) + '</strong><small>' + esc(org.id) + ' · ' + esc(org.role) +
      '</small></div>' + (state.active === org.id ? '<span class="org-badge">Active</span>' : '') + '</div><button data-switch="' + esc(org.id) + '">' +
      (state.active === org.id ? 'Open' : 'Switch') + '</button></div>').join('') +
    '</div></section><section class="panel between"><div><h2>Join another organization</h2><p>Find a group by name or exact organization code.</p></div><button data-destination="find">Find your organization ' + icon('arrow') + '</button></section></section>';
  app.querySelectorAll('[data-switch]').forEach((button) => button.onclick = () => switchTo(button.dataset.switch));
}
function switchRun() {
  const org = activeOrg();
  const destination = state.memberships.find((item) => item.id === state.switchTarget) || state.memberships.find((item) => item.id !== org?.id);
  if (!state.runActive) return go('home');
  state.switchTarget = destination?.id || null;
  app.innerHTML = '<section class="org038">' + heading('Generation in progress', 'Finish the current run or confirm cancellation before switching organizations.') +
    '<section class="panel stack"><h2>' + esc(state.runSite || 'Retail QA') + ' · Retail Orders</h2><p>' + esc(org?.name) + ' · Run GEN-1048 · Generating</p><div class="notice">The saved configuration stays in this Site. An interrupted run cannot resume or deliver partial results.</div>' +
    '<p>' + (destination ? 'Requested destination · ' + esc(destination.name) : 'Return to the active organization when the run has finished.') +
    '</p><div class="actions"><button id="return-run">Return to run</button><button id="stop-run" class="danger">Cancel generation</button></div></section>' +
    '<section class="panel stack"><h2>Wireframe controls</h2><p>Simulate a confirmed terminal state to review the transition.</p><button id="finish-run">Simulate completed run</button></section></section>';
  document.querySelector('#return-run').onclick = () => go('run-progress');
  const terminal = (message) => {
    state.runActive = false;
    if (destination) switchTo(destination.id);
    else go('home');
    toast(message);
  };
  document.querySelector('#finish-run').onclick = () => terminal('Generation completed. You can now switch organizations.');
  document.querySelector('#stop-run').onclick = () => {
    const dialog = modal('Cancel generation?', '<p>Cancellation must be confirmed before switching. Your saved configuration will remain in this Site.</p><div class="actions"><button id="keep-run">Keep running</button><button class="danger" id="confirm-stop">Confirm cancellation</button></div>');
    dialog.querySelector('#keep-run').onclick = closeModal;
    dialog.querySelector('#keep-run').focus();
    dialog.querySelector('#confirm-stop').onclick = (event) => {
      event.currentTarget.disabled = true;
      event.currentTarget.textContent = 'Confirming stop…';
      setTimeout(() => { closeModal(); terminal('Generation cancelled. Saved configuration retained.'); }, 350);
    };
  };
}
function runProgress() {
  const org = activeOrg();
  if (!state.runActive || !org) return go('home');
  app.innerHTML = '<section class="org038">' + heading('Generation progress', org.name + ' · ' + (state.runSite || 'Retail QA')) +
    '<section class="panel stack"><div class="between"><h2>Retail Orders · GEN-1048</h2><span class="org-badge">Generating</span></div>' +
    '<p>Your approved generation request is running in the current Site. This is an illustrative, indeterminate status.</p>' +
    '<div class="notice"><strong>Generation in progress</strong><p>Finish the run or cancel it before switching to another organization.</p></div>' +
    '<div class="actions"><button data-destination="home">Return to organization home</button><button data-destination="switch-run">Review switch or cancellation</button></div></section></section>';
}
// Each document starts an independent Northstar example for this role.
function workspaceExample(role, page) {
  const fixture = { Owner: 'owner&scenario=base', Administrator: 'admin&scenario=read', Member: 'member&scenario=member-empty' }[role];
  return 'WF-040.html?role=' + fixture + '#' + page;
}
function supporting(page) {
  const org = activeOrg();
  const reviewRole = { Owner: 'owner', Administrator: 'admin', Member: 'member' }[org?.role];
  const information = {
    help: ['Help and support', 'Get help with account access, an invitation or an organization.', 'The account access and restricted reporting destinations use the existing Help journey.'],
    account: ['Account', state.name + ' · ' + state.email, 'Manage your account separately from organization membership.'],
    usage: ['Usage', org?.name || 'Organization account', 'Review usage and limits for an authorized workspace.'],
    billing: ['Billing', org?.name || '', 'Only the current Organization Owner can view billing. Commercial terms remain open.'],
    sites: ['Sites', org?.name || '', 'Explore Site access, creation and shared work in the Northstar Outfitters example.'],
    members: ['Organization', org ? org.name + ' · ' + org.role : '', 'Explore membership and permissions in the Northstar Outfitters example. This opens a separate desktop walkthrough.'],
  }[page] || ['Organization','', ''];
  app.innerHTML = '<section class="org038">' + heading(information[0], information[1]) +
    '<section class="panel stack"><h2>' + esc(information[0]) + '</h2><p>' + esc(information[2]) + '</p>' +
    (reviewRole && ['account','help','usage','billing','sites'].includes(page) ?
      '<div class="actions"><a class="primary" href="' + workspaceExample(org.role, page) +
      '">Open Northstar ' + esc(information[0]) + ' example</a></div>' : '') +
    (page === 'members' && reviewRole ? '<div class="actions"><a class="primary" href="WF-039.html?role=' +
      reviewRole + '#members">View members as ' + esc(org.role) + '</a></div>' : '') +
    (page === 'account' ? '<div class="actions"><button id="signout038">Sign out</button></div>' : '') +
    (page === 'help' ? '<div class="actions"><a class="outline" href="WF-037.html#help">Open existing Help example</a></div>' : '') +
    '<div class="actions"><button data-destination="' + (org ? 'home' : state.signedIn ? 'restricted' : 'welcome') + '">Return</button></div></section></section>';
  document.querySelector('#signout038')?.addEventListener('click', () => {
    if (state.runActive) return go('switch-run');
    state.signedIn = state.verified = false;
    clearIdentityScope();
    state.invitePending = false;
    go('login');
  });
}
register('Organization home and switching', [
  ['New member home','home','home-member'], ['Organization Owner home','home','home-owner'],
  ['Administrator home','home','home-admin'], ['Multiple organizations','organizations','multiple'],
  ['Active run before switching','organizations','active-run'], ['Revoked destination','organizations','revoked-switch'],
  ['Review active run switch','switch-run','active-run'], ['Return to active run','run-progress','active-run'], ['Last membership lost','home','last-membership'],
], (page) => ({ home: orgHome, organizations, 'switch-run': switchRun, 'run-progress': runProgress }[page]()));
register('Related destinations', [
  ['Help','help'], ['Account','account','account-verified'], ['Sites handoff','sites','home-owner'],
  ['Membership handoff','members','home-owner'], ['Usage handoff','usage','home-member'],
  ['Owner billing handoff','billing','billing-owner'], ['Member billing access denied','billing','home-member'],
], supporting);
