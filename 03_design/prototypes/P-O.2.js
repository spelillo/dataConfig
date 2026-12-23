const app = document.getElementById('app');
const sheet = document.getElementById('sheet');
function esc(v){ return String(v).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const groups = [],
  routes = new Map(),
  params = new URLSearchParams(location.search);
const scenario = params.get('scenario') || 'base';
const org = 'Northstar Outfitters';
const orgId = 'ORG-N5M8';
const roles = { owner: 'Owner', admin: 'Administrator', administrator: 'Administrator', member: 'Member' };
const initialRole =
  scenario === 'revoked-billing'
    ? 'Member'
    : roles[params.get('role')?.toLowerCase()] ||
      (['member-empty', 'edit', 'restricted', 'closure-ready', 'closure-run', 'closure-unknown'].includes(
        scenario,
      )
        ? 'Member'
        : scenario === 'read'
          ? 'Administrator'
          : 'Owner');
const roster = [
  { name: 'Alex Morgan', email: 'alex@example.com', joined: 'Dec 3, 2026' },
  { name: 'Marina Patel', email: 'marina@example.com', joined: 'Dec 4, 2026' },
  { name: 'Jordan Lee', email: 'jordan@example.com', joined: 'Dec 8, 2026' },
  { name: 'Sam Chen', email: 'sam@example.com', joined: 'Dec 12, 2026' },
];
function siteFixture(id, name, owner, access, description, automatic = false) {
  return {
    id,
    name,
    owner,
    creator: owner,
    access,
    automatic,
    description,
    downloadAllowed: access !== 'Read',
    members: [
      { ...roster.find((person) => person.name === owner), role: 'Owner' },
      ...(access && !automatic && owner !== 'Alex Morgan' ? [{ ...roster[0], role: access }] : []),
      ...(owner !== 'Jordan Lee' ? [{ ...roster[2], role: 'Edit' }] : []),
    ],
    invitations: [],
    empty: false,
  };
}
const fixtureRead =
  ['read', 'automatic-read', 'download-denied'].includes(scenario) || initialRole === 'Administrator';
const fixtureEdit = scenario === 'edit' || scenario.startsWith('edit-');
const mainAccess = ['member-empty', 'invite-valid'].includes(scenario)
  ? null
  : fixtureEdit
    ? 'Edit'
    : fixtureRead
      ? 'Read'
      : initialRole === 'Owner'
        ? 'Owner'
        : 'Edit';
const sites = [
  siteFixture(
    'ST-004821',
    'Retail QA',
    mainAccess === 'Owner' ? 'Alex Morgan' : 'Marina Patel',
    mainAccess,
    'Validate checkout totals, discounts and order data before release.',
    fixtureRead || scenario === 'automatic-read',
  ),
  siteFixture(
    'ST-004822',
    'Seasonal QA',
    'Jordan Lee',
    initialRole === 'Owner' || fixtureEdit ? 'Edit' : initialRole === 'Administrator' ? 'Read' : null,
    'Test promotional campaigns and seasonal sales.',
    initialRole === 'Administrator',
  ),
  siteFixture(
    'ST-004823',
    'Inventory Testing',
    'Marina Patel',
    initialRole === 'Member' ? null : 'Read',
    'Review stock movement and product catalog scenarios.',
    initialRole !== 'Member',
  ),
];
const state = {
  scenario,
  role: initialRole,
  signedIn: !scenario.startsWith('guest'),
  verified: !scenario.startsWith('guest'),
  org: { name: org, id: orgId },
  user: { name: 'Alex Morgan', email: 'alex@example.com' },
  activeOrg: scenario === 'restricted' || scenario.startsWith('guest') ? null : orgId,
  memberships:
    scenario === 'restricted' || scenario.startsWith('guest')
      ? []
      : [
          { name: org, id: orgId, role: initialRole },
          { name: 'Deloitte — XYZ Team', id: 'ORG-X7K2', role: 'Member' },
        ],
  sites,
  activeSite:
    params.get('site') ||
    (scenario === 'snapshot-direct' || scenario.startsWith('replicate-') ? 'ST-004822' : 'ST-004821'),
  siteAccess: mainAccess,
  runActive: ['active-run', 'site-delete-active', 'closure-run', 'logout-active'].includes(scenario),
  runStatus: 'Running',
  runSite: 'ST-004821',
  accountNotifications: [],
  preview: null,
  requestedDestination: null,
};
if (scenario === 'lost') {
  sites[0].access = null;
  sites[0].downloadAllowed = false;
}
if (scenario === 'site-empty') sites[0].empty = true;
if (scenario === 'member-empty')
  sites.forEach((site) => {
    site.access = null;
    site.automatic = false;
  });
if (scenario === 'download-denied') sites[0].downloadAllowed = false;
if (scenario === 'same-name') sites[1].name = sites[0].name;
if (scenario === 'no-destination')
  sites.slice(1).forEach((site) => {
    site.access = 'Read';
    site.automatic = true;
  });
function currentSite() {
  return state.signedIn && state.activeOrg === orgId
    ? state.sites.find((site) => site.id === state.activeSite && site.access && !site.deleted) || null
    : null;
}
function canEdit() {
  return ['Edit', 'Owner'].includes(currentSite()?.access);
}
function canDownload() {
  return !!currentSite()?.downloadAllowed;
}
function siteOwner() {
  return currentSite()?.access === 'Owner';
}
function lost() {
  const site = currentSite();
  if (site) {
    site.access = null;
    site.downloadAllowed = false;
  }
  state.siteAccess = null;
  state.preview = null;
  closeModal();
  sheet.replaceChildren();
  app.replaceChildren();
  go('access-lost');
}
function register(title, items, render) {
  groups.push({ title, items });
  for (const [label, route] of items) if (!routes.has(route)) routes.set(route, { label, render });
}
const accountRoutes =
  /^(account(?:-.*)?|usage|billing|help(?:-.*)?|notifications(?:-.*)?|closure(?:-.*)?|signed-out|states|home|sites|site-create|organizations|switch-run|access-lost|site-invite(?:-.*)?)$/;
function isScoped(route) {
  return !accountRoutes.test(route);
}
function go(route) {
  if (route === 'run-progress' && state.runActive && state.runSite)
    route = 'site/' + state.runSite + '/run-progress';
  if (isScoped(route) && !route.startsWith('site/') && state.activeSite)
    route = 'site/' + state.activeSite + '/' + route;
  if (location.hash === '#' + route) refresh();
  else location.hash = route;
}
function enterSite(id, route = 'overview') {
  go('site/' + id + '/' + route);
}
const heading = (title, description = '') =>
  '<header class="org-heading"><h1>' +
  esc(title) +
  '</h1>' +
  (description ? '<p class="muted">' + esc(description) + '</p>' : '') +
  '</header>';
const badge040 = (value) => '<span class="badge">' + esc(value) + '</span>';
function view040(title, description, content) {
  app.innerHTML = '<section class="workspace040">' + heading(title, description) + content + '</section>';
}
function renderStates040() {
  const count = groups.reduce((total, group) => total + group.items.length, 0);
  view040(
    'Organization Sites and account',
    'WF-040 · ' + count + ' desktop review fixtures. Each link starts an independent walkthrough.',
    '<div class="state-groups">' +
      groups
        .map(
          ({ title, items }) =>
            '<section class="panel"><h2>' +
            esc(title) +
            '</h2>' +
            items
              .map(
                ([label, route, fixture, role]) =>
                  '<a href="WF-040.html?scenario=' +
                  encodeURIComponent(fixture || 'base') +
                  (role ? '&amp;role=' + encodeURIComponent(role) : '') +
                  '#' +
                  esc(route) +
                  '">' +
                  esc(label) +
                  '</a>',
              )
              .join('') +
            '</section>',
        )
        .join('') +
      '</div>',
  );
}
function shell040(page) {
  const guest = page === 'states' || !state.signedIn;
  const site = currentSite();
  document.body.classList.toggle('visitor', guest);
  const scoped = isScoped(page) && !!site;
  const title =
    {
      sites: 'Sites',
      'closure-review': 'Account closure',
      'site-invite': 'Site invitation',
      'site-delete': 'Delete Site',
      'site-create': 'Create Site',
      'run-review': 'Run settings',
      copy: 'Copy to Site',
      configs: 'Workbench',
      overview: 'Overview',
      'site-members': 'Members',
      'site-settings': 'Site settings',
      'run-progress': 'Generation progress',
      'dataset-details': 'Dataset Details',
      history: 'Generation History',
    }[page] ||
    routes.get(page)?.label ||
    'Review states';
  document.title = title + ' · WF-040 · dataConfig';
  const nav = (label, route, image, active) =>
    '<a href="#' +
    (isScoped(route) && site ? 'site/' + site.id + '/' : '') +
    route +
    '"' +
    (active ? ' class="active" aria-current="page"' : '') +
    '>' +
    icon(image) +
    '<span class="nav-label">' +
    esc(label) +
    '</span></a>';
  const workspace = document.getElementById('workspace038');
  workspace.innerHTML = state.activeOrg
    ? '<button data-destination="organizations" aria-label="My organizations">' +
      icon('users') +
      '<span><strong>' +
      org +
      '</strong><small>' +
      orgId +
      ' · ' +
      esc(state.role) +
      '</small></span>' +
      icon('chevron') +
      '</button>'
    : '';
  const activeWorkbench =
    /^(configs|configuration|create-config|template|schema-import|scratch|calibration|sample-review|profile|editor-|review|run-|results|history|versions|copy|replicate)/.test(
      page,
    );
  document.querySelector('#rail nav').innerHTML = state.activeOrg
    ? nav(scoped ? 'All Sites' : 'Sites', 'sites', 'layers', page === 'sites') +
      (scoped
        ? '<div class="site-nav"><h2 class="nav-label">' +
          esc(site.name) +
          '</h2>' +
          nav('Overview', 'overview', 'grid', page === 'overview') +
          nav('Workbench', 'configs', 'layers', activeWorkbench) +
          nav('Datasets', 'datasets', 'db', page === 'datasets' || page === 'dataset-details') +
          (!site.automatic ? nav('Members', 'site-members', 'users', page === 'site-members') : '') +
          (siteOwner() ? nav('Settings', 'site-settings', 'settings', page === 'site-settings') : '') +
          '</div>'
        : '') +
      nav('Organization home', 'home', 'grid', page === 'home') +
      '<a href="WF-039.html?role=' +
      encodeURIComponent(state.role.toLowerCase()) +
      (state.runActive ? '&amp;scenario=leave-run' : '') +
      '#members">' +
      icon('users') +
      '<span class="nav-label">Organization</span></a>' +
      nav('My organizations', 'organizations', 'layout', page === 'organizations')
    : '<a href="WF-038.html?scenario=restricted-empty#restricted">' +
      icon('users') +
      '<span class="nav-label">Find or create organization</span></a>';
  document.getElementById('crumb').innerHTML =
    icon('users') +
    '<span>' +
    esc(state.activeOrg ? org : 'Organization account') +
    '</span>' +
    (scoped
      ? '<b class="slash">/</b><strong>' +
        esc(site.name) +
        '</strong><small>Shared Site · ' +
        esc(site.access) +
        (site.automatic ? ' (automatic)' : '') +
        '</small>'
      : '') +
    '<b class="slash">/</b><span>' +
    esc(title) +
    '</span>';
  document.getElementById('profile').innerHTML =
    esc(state.user.name.split(' ')[0] + ' ' + (state.user.name.split(' ')[1]?.[0] || '') + '.') +
    icon('chevron');
  document.getElementById('profile').setAttribute('aria-label', state.user.name + ' account menu');
  document.getElementById('account').innerHTML =
    '<button data-destination="account">Account</button>' +
    (state.activeOrg ? '<button data-destination="usage">Usage</button>' : '') +
    (state.activeOrg && state.role === 'Owner' ? '<button data-destination="billing">Billing</button>' : '');
}
function refresh() {
  closeModal();
  sheet.replaceChildren();
  document.querySelectorAll(':popover-open').forEach((p) => p.hidePopover());
  let raw = location.hash.slice(1) || 'sites';
  if (raw.startsWith('site/')) {
    const [, id, ...parts] = raw.split('/');
    if (state.activeSite !== id) state.preview = null;
    state.activeSite = id;
    raw = parts.join('/') || 'overview';
  }
  let page = raw;
  if (!routes.has(page) && page !== 'states') page = 'sites';
  const guestAllowed = /^(states|signed-out|help(?:-.*)?|site-invite(?:-.*)?)$/;
  if (!state.signedIn && !guestAllowed.test(page)) page = 'signed-out';
  if (!state.activeOrg && page === 'home') page = 'sites';
  if (!state.activeOrg && isScoped(page)) page = 'access-lost';
  if (isScoped(page) && !currentSite()) page = 'access-lost';
  if (
    (page === 'site-members' && currentSite()?.automatic) ||
    (['site-settings', 'site-delete'].includes(page) && !siteOwner())
  )
    page = 'overview';
  if (page !== raw)
    history.replaceState(
      null,
      '',
      '#' + (isScoped(page) && currentSite() ? 'site/' + state.activeSite + '/' : '') + page,
    );
  state.siteAccess = currentSite()?.access || null;
  state.page = page;
  app.replaceChildren();
  if (page === 'states') renderStates040();
  else routes.get(page)?.render(page);
  shell040(state.page);
}
document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-destination]');
  if (!target) return;
  event.preventDefault();
  const popover = target.closest('[popover]');
  if (popover) popover.hidePopover();
  go(target.dataset.destination);
});
window.addEventListener('hashchange', () => {
  refresh();
  if (!sheet.open && !app.contains(document.activeElement)) app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
function organizations040() {
  view040(
    'My organizations',
    'Work in one organization at a time.',
    '<section class="panel stack">' +
      state.memberships
        .map(
          (item) =>
            '<div class="between"><div class="row"><span class="site-tile">' +
            icon('users') +
            '</span><div><strong>' +
            esc(item.name) +
            '</strong><p class="muted">' +
            esc(item.id) +
            ' · ' +
            esc(item.role) +
            '</p></div></div>' +
            (item.id === state.activeOrg
              ? badge040('Active')
              : '<button data-switch-org="' + esc(item.id) + '">Switch</button>') +
            '</div>',
        )
        .join('') +
      '</section>',
  );
  app.querySelectorAll('[data-switch-org]').forEach(
    (button) =>
      (button.onclick = () => {
        state.requestedDestination = button.dataset.switchOrg;
        if (state.runActive) go('switch-run');
        else completeSwitch040();
      }),
  );
}
function completeSwitch040() {
  state.preview = null;
  state.activeSite = null;
  state.siteAccess = null;
  state.activeOrg = null;
  // The selected destination uses the already reviewed WF-038 workspace fixture.
  location.href = 'WF-038.html?scenario=home-member#home';
}
function switchRun040() {
  view040(
    'Generation in progress',
    'Resolve the active run before voluntarily switching organizations.',
    '<section class="panel stack"><div class="notice"><strong>' +
      esc(currentSite()?.name || 'Retail QA') +
      ' · Generation in progress</strong><p>Finish or explicitly confirm cancellation before you switch. Your saved configuration stays in its original Site.</p></div>' +
      '<div class="actions"><button data-destination="run-progress">Return to run</button><button id="switch-stop" class="danger">Cancel generation</button></div></section>' +
      '<section class="panel review-controls stack"><h2>Review fixture</h2><p>Simulate confirmed completion, then reopen the organization chooser.</p><button id="switch-complete">Simulate completed run</button></section>',
  );
  document.querySelector('#switch-complete').onclick = () => {
    state.runActive = false;
    state.runStatus = 'Completed';
    window.wb040Terminate?.('Completed');
    toast('Run completed. You can now switch.');
    go('organizations');
  };
  document.querySelector('#switch-stop').onclick = () => {
    const dialog = modal(
      'Cancel generation?',
      '<p>Confirm stopping the active run. Its saved configuration remains in its original Site. No partial data will be delivered.</p><div class="actions"><button id="keep-run">Keep running</button><button class="danger" id="confirm-stop">Confirm cancellation</button></div>',
    );
    dialog.querySelector('#keep-run').onclick = closeModal;
    dialog.querySelector('#keep-run').focus();
    dialog.querySelector('#confirm-stop').onclick = (e) => {
      e.currentTarget.disabled = true;
      e.currentTarget.textContent = 'Confirming…';
      setTimeout(() => {
        state.runActive = false;
        state.runStatus = 'Cancelled';
        window.wb040Terminate?.('Cancelled');
        closeModal();
        toast('Generation cancelled. You can now switch.');
        go('organizations');
      }, 300);
    };
  };
}
register(
  'Organization navigation and access',
  [
    ['Organization home', 'home'],
    ['My organizations', 'organizations'],
    ['Active run switch guard', 'switch-run', 'active-run'],
    ['Lost Site access', 'access-lost', 'lost'],
  ],
  (page) => {
    if (page === 'home') {
      view040(
        org,
        'Organization home',
        '<section class="panel stack"><div class="between"><div class="row"><span class="site-tile">' +
          icon('users') +
          '</span><div><h2>' +
          org +
          '</h2><p>' +
          orgId +
          ' · ' +
          esc(state.role) +
          '</p></div></div><button data-destination="organizations">My organizations</button></div>' +
          '<p>Shared synthetic data workflows for the Northstar team.</p></section><div class="site-grid"><button class="site-stat panel" data-destination="sites">' +
          icon('layers') +
          '<strong>' +
          state.sites.filter((s) => s.access && !s.deleted).length +
          '</strong><span>All Sites ' +
          icon('arrow') +
          '</span></button>' +
          '<a class="site-stat panel" href="WF-039.html?role=' +
          encodeURIComponent(state.role.toLowerCase()) +
          (state.runActive ? '&amp;scenario=leave-run' : '') +
          '#members">' +
          icon('users') +
          '<strong>Organization</strong><span>View organization membership ' +
          icon('arrow') +
          '</span></a></div>',
      );
    } else if (page === 'organizations') organizations040();
    else if (page === 'switch-run') switchRun040();
    else if (page === 'access-lost')
      view040(
        'Site unavailable',
        'Your current access has changed.',
        '<section class="panel site-empty"><span class="site-tile">' +
          icon('info') +
          '</span><h2>Access is no longer available</h2><p>Return to Sites to open an authorized workspace. Protected previews, downloads and actions are cleared.</p><button class="primary" data-destination="sites">Return to Sites</button></section>',
      );
  },
);

function closeModal(){ if (sheet && sheet.open) sheet.close(); }
window.closeModal = closeModal;
