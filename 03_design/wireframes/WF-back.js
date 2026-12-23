(() => {
  if (window.wfBack) return;
  const style = document.createElement('style');
  style.id = 'wf-back-style';
  style.textContent = `
    .wf-back {
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      gap: 7px;
      width: auto;
      min-height: 0;
      margin: 0;
      padding: 5px 0;
      border: 0;
      border-radius: 5px;
      background: transparent;
      color: #555b65;
      font-family: Inter, Arial, sans-serif;
      font-size: 13px;
      font-weight: 550;
      line-height: 1.4;
      text-align: left;
      text-decoration: none;
      cursor: pointer;
      justify-self: start;
      align-self: start;
      flex: none;
    }
    .wf-back:hover {
      color: #162456;
      background: transparent;
      text-decoration: underline;
    }
    .wf-back:focus-visible {
      outline: 3px solid #162456;
      outline-offset: 3px;
    }
    .wf-back svg {
      width: 16px;
      height: 16px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    main > .wf-back {
      margin-bottom: 12px;
    }
  `;
  document.head.appendChild(style);

  const arrow =
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12H4M10 6L4 12L10 18"/></svg>';

  function fallbackFor() {
    const name = decodeURIComponent((location.pathname.split('/').pop() || '').toLowerCase());
    const hash = location.hash.slice(1);
    const parts = hash.split('/').filter(Boolean);
    const page = parts[0] || '';
    const params = new URLSearchParams(location.search);

    if (name === 'wf-030.html') return 'WF-035.html#list';
    if (name === 'wf-031.html') return 'WF-032.html';
    if (name === 'wf-032.html') return 'WF-037.html#dashboard';
    if (name === 'wf-033.html') return 'WF-036.html#datasets';
    if (name === 'wf-034.html') return 'WF-035.html#list';

    if (name === 'wf-035.html') {
      if (page === 'list') return 'WF-032.html';
      if (page === 'versions' || page === 'start' || page === 'editor' || page === 'run')
        return 'WF-035.html#list';
      if (page === 'states') return 'WF-032.html';
      return 'WF-032.html';
    }

    if (name === 'wf-036.html') {
      if (page === 'site') {
        const id = parts[1];
        const sub = parts[2] || 'overview';
        const base = 'WF-036.html#site/' + id + '/';
        if (sub === 'overview') return 'WF-036.html#sites';
        if (sub === 'details') return base + 'datasets';
        if (sub === 'datasets' || sub === 'workbench' || sub === 'members' || sub === 'settings')
          return base + 'overview';
        if (['configuration', 'copy', 'replicate', 'history'].includes(sub)) return base + 'workbench';
        return 'WF-036.html#sites';
      }
      const id = parts[1];
      if (!page || page === 'datasets' || page === 'workbench' || page === 'sites' || page === 'states')
        return 'WF-032.html';
      if (page === 'details') return 'WF-036.html#datasets';
      if (page === 'history' || page === 'configuration') return 'WF-036.html#workbench';
      if (page === 'copy' || page === 'replicate')
        return id ? 'WF-036.html#configuration/' + id : 'WF-036.html#workbench';
      if (page === 'invite') return 'WF-036.html#sites';
      return 'WF-032.html';
    }

    if (name === 'wf-037.html') {
      const visitors = new Set([
        'welcome',
        'login',
        'register',
        'account-type',
        'verify',
        'reset',
        'reset-verify',
        'reset-password',
        'retention-closed',
        'closed',
        'retention-warning',
        'retention-reminder',
        'expired',
      ]);
      if (!page || page === 'dashboard' || page === 'welcome') return 'WF-032.html';
      if (visitors.has(page)) return 'WF-037.html#welcome';
      if (page === 'profile') return 'WF-037.html#account';
      return 'WF-037.html#dashboard';
    }

    if (name === 'wf-038.html') {
      const visitors = new Set([
        'welcome',
        'account-type',
        'register',
        'verify',
        'login',
        'reset',
        'reset-verify',
        'reset-password',
        'expired',
      ]);
      if (!page || page === 'welcome' || page === 'organizations') return 'WF-032.html';
      if (visitors.has(page)) return 'WF-038.html#welcome';
      if (page === 'states' || page === 'restricted') return page === 'states' ? 'WF-032.html' : 'WF-038.html#organizations';
      if (page === 'home') return 'WF-038.html#organizations';
      if (['find', 'create', 'request'].includes(page)) return 'WF-038.html#organizations';
      return 'WF-038.html#home';
    }

    if (name === 'wf-039.html') {
      const role = (params.get('role') || '').toLowerCase();
      const fixture =
        role === 'member'
          ? 'northstar-member'
          : role === 'admin' || role === 'administrator'
            ? 'northstar-admin'
            : 'northstar-owner';
      const orgHome = 'WF-038.html?scenario=' + fixture + '#home';
      if (!page || page === 'members' || page === 'states') return orgHome;
      if (page === 'departure') return 'WF-038.html?scenario=northstar-member#organizations';
      return 'WF-039.html#members';
    }

    if (name === 'wf-040.html') {
      if (page === 'site') {
        const id = parts[1];
        const sub = parts.slice(2).join('/') || 'overview';
        const base = 'WF-040.html#site/' + id + '/';
        if (sub === 'overview') return 'WF-040.html#sites';
        if (sub === 'configs') return base + 'overview';
        if (
          /^(configuration|create-config|template|schema-import|scratch|calibration|sample-review|profile|editor-|review|run-|results|history|versions|copy|replicate)/.test(
            sub,
          )
        )
          return base + 'configs';
        if (sub === 'dataset-details') return base + 'datasets';
        if (sub === 'datasets' || sub === 'site-members' || sub === 'site-settings' || sub === 'site-delete')
          return base + 'overview';
        return 'WF-040.html#sites';
      }
      const scenario = params.get('scenario') || '';
      if (!page || page === 'states') return 'WF-040.html#sites';
      if (page === 'signed-out' || /^guest/.test(scenario)) return 'WF-038.html#welcome';
      if (page === 'sites' || page === 'site-create' || page === 'site-invite' || page === 'access-lost')
        return 'WF-040.html#home';
      if (page === 'home') return 'WF-040.html#organizations';
      if (page === 'organizations' || page === 'switch-run') return 'WF-040.html#sites';
      return 'WF-040.html#sites';
    }

    return '';
  }

  function goBack() {
    const fallback = fallbackFor();
    if (history.length > 1) {
      let settled = false;
      const settle = () => {
        settled = true;
        window.removeEventListener('popstate', settle);
        window.removeEventListener('hashchange', settle);
      };
      window.addEventListener('popstate', settle);
      window.addEventListener('hashchange', settle);
      history.back();
      window.setTimeout(() => {
        window.removeEventListener('popstate', settle);
        window.removeEventListener('hashchange', settle);
        if (settled || !fallback) return;
        const target = new URL(fallback, location.href).href;
        if (target !== location.href) location.href = target;
      }, 320);
      return;
    }
    if (!fallback) return;
    const target = new URL(fallback, location.href).href;
    if (target !== location.href) location.href = target;
  }

  function makeBack() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wf-back';
    button.dataset.wfBack = '';
    button.setAttribute('aria-label', 'Go back to previous page');
    button.innerHTML = arrow + '<span>Back</span>';
    button.addEventListener('click', goBack);
    return button;
  }

  function decorate() {
    const main = document.querySelector('main');
    if (!main) return;
    const h1 = main.querySelector('h1');
    if (!h1) return;
    let root = h1;
    while (root.parentElement && root.parentElement !== main) root = root.parentElement;
    if (!root || root === main) return;
    if (main.id === 'app') {
      if (root.querySelector(':scope > [data-wf-back]')) return;
      main.querySelectorAll('[data-wf-back]').forEach((node) => node.remove());
      root.prepend(makeBack());
    } else {
      const existing = main.querySelector(':scope > [data-wf-back]');
      if (existing && existing.nextElementSibling === root) return;
      if (existing) existing.remove();
      main.insertBefore(makeBack(), root);
    }
  }

  const main = document.querySelector('main');
  if (main) {
    new MutationObserver(decorate).observe(main, { childList: true, subtree: true });
    decorate();
  } else {
    document.addEventListener('DOMContentLoaded', decorate);
  }
  window.wfBack = { decorate, fallbackFor };
})();
