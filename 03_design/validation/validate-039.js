#!/usr/bin/env node
'use strict';

/*
 * Session 039 Part 1 — A.5 / P-I.8 portable source-level validation.
 * No npm dependencies. Run from anywhere: node 03_design/validation/validate-039.js
 *
 * Scope: HTML/JS integrity, asset references, state/route coverage, key wiring,
 * preserved A.1–A.4 improvements, A.5 visual-foundation corrections and
 * historical file integrity. This is NOT browser rendering, usability or
 * accessibility-tree validation.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const cp = require('child_process');

const root = path.resolve(__dirname, '..', '..');
const protoDir = path.join(root, '03_design', 'prototypes');
const proto = path.join(protoDir, 'P-I.8.html');
const md = path.join(protoDir, 'P-I.8.md');
const sessionRecord = path.join(root, '03_design', '039-part1-a5-audit.md');

let passed = 0;
let failed = 0;
const lines = [];

function check(name, condition, detail = '') {
  if (condition) {
    passed++;
    lines.push(`PASS  ${name}${detail ? ' — ' + detail : ''}`);
  } else {
    failed++;
    lines.push(`FAIL  ${name}${detail ? ' — ' + detail : ''}`);
  }
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function stripRawBlocks(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

check('P-I.8.html exists', fs.existsSync(proto));
check('P-I.8.md exists', fs.existsSync(md));
check('Session 039 Part 1 record exists', fs.existsSync(sessionRecord));
if (!fs.existsSync(proto)) {
  console.log(lines.join('\n'));
  process.exit(1);
}

const html = fs.readFileSync(proto, 'utf8');

/* 1. HTML tag balance (static shell; script/style bodies removed). */
const markup = stripRawBlocks(html).replace(/<!--[\s\S]*?-->/g, '');
const voidTags = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);
const stack = [];
const tagErrors = [];
const tagRe = /<\/?([a-zA-Z][\w:-]*)(?:\s[^<>]*?)?\/?>/g;
let m;
while ((m = tagRe.exec(markup))) {
  const raw = m[0];
  const name = m[1].toLowerCase();
  if (raw.startsWith('</')) {
    const last = stack.pop();
    if (last !== name) tagErrors.push(`closing </${name}> does not match <${last || 'none'}>`);
  } else if (!raw.endsWith('/>') && !voidTags.has(name)) {
    stack.push(name);
  }
}
for (const unclosed of stack) tagErrors.push(`unclosed <${unclosed}>`);
check('HTML tag balance (static markup)', tagErrors.length === 0, tagErrors.slice(0, 5).join('; ') || '0 errors');

/* 2. Scripts and styles. */
const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(
  (x) => x[1],
);
const externalScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)].map(
  (x) => x[1],
);
let inlineSyntaxOk = 0;
const inlineErrors = [];
inlineScripts.forEach((code, i) => {
  try {
    new vm.Script(code, { filename: `P-I.8.html:inline-script-${i + 1}` });
    inlineSyntaxOk++;
  } catch (e) {
    inlineErrors.push(`block ${i + 1}: ${e.message}`);
  }
});
check(
  'Inline JavaScript syntax',
  inlineScripts.length > 0 && inlineSyntaxOk === inlineScripts.length,
  `${inlineSyntaxOk}/${inlineScripts.length} inline blocks parse`,
);

let externalSyntaxOk = 0;
const externalErrors = [];
for (const src of externalScripts) {
  const target = path.resolve(protoDir, src);
  if (!fs.existsSync(target)) {
    externalErrors.push(`${src} missing`);
    continue;
  }
  try {
    new vm.Script(fs.readFileSync(target, 'utf8'), { filename: target });
    externalSyntaxOk++;
  } catch (e) {
    externalErrors.push(`${src}: ${e.message}`);
  }
}
check(
  'External script syntax and existence',
  externalScripts.length > 0 && externalSyntaxOk === externalScripts.length,
  `${externalSyntaxOk}/${externalScripts.length} external scripts parse`,
);

const stylesheets = [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi)].map(
  (x) => x[1],
);
const missingAssets = [];
for (const href of stylesheets) {
  if (/^(https?:)?\/\//i.test(href) || href.startsWith('data:')) continue;
  if (!fs.existsSync(path.resolve(protoDir, href))) missingAssets.push(href);
}
for (const src of externalScripts) {
  if (/^(https?:)?\/\//i.test(src)) continue;
  if (!fs.existsSync(path.resolve(protoDir, src))) missingAssets.push(src);
}
check('Local stylesheet/script asset references exist', missingAssets.length === 0, missingAssets.join(', ') || 'all resolve');

/* 3. Registration reconciliation (inline + version-specific modules). */
const accountPath = path.join(protoDir, 'P-I.8-account.js');
const helpPath = path.join(protoDir, 'P-I.8-help.js');
const sources = [
  ['P-I.8.html', html],
  ['P-I.8-account.js', fs.readFileSync(accountPath, 'utf8')],
  ['P-I.8-help.js', fs.readFileSync(helpPath, 'utf8')],
];
function extractRegistrations(src) {
  const found = [];
  let idx = 0;
  while ((idx = src.indexOf('register(', idx)) !== -1) {
    let i = idx + 'register('.length;
    while (/\s/.test(src[i])) i++;
    if (src[i] !== "'" && src[i] !== '"') {
      idx += 9;
      continue;
    }
    const quote = src[i++];
    let title = '';
    while (i < src.length && src[i] !== quote) {
      if (src[i] === '\\') {
        title += src[i + 1];
        i += 2;
      } else title += src[i++];
    }
    i++;
    while (i < src.length && src[i] !== '[') i++;
    if (src[i] !== '[') {
      idx += 9;
      continue;
    }
    const start = i + 1;
    let depth = 0;
    let inQuote = '';
    for (; i < src.length; i++) {
      const ch = src[i];
      if (inQuote) {
        if (ch === '\\') i++;
        else if (ch === inQuote) inQuote = '';
      } else if (ch === "'" || ch === '"' || ch === '`') inQuote = ch;
      else if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) break;
      }
    }
    found.push({ title, body: src.slice(start, i) });
    idx = i + 1;
  }
  return found;
}
const itemRe = /\[\s*'([^']+)'\s*,\s*'([^']+)'(?:\s*,\s*'([^']+)')?\s*\]/g;
const groups = [];
const states = [];
for (const [sourceName, src] of sources) {
  for (const reg of extractRegistrations(src)) {
    const title = reg.title;
    const items = [];
    let it;
    itemRe.lastIndex = 0;
    while ((it = itemRe.exec(reg.body))) {
      const state = { group: title, label: it[1], page: it[2], scenario: it[3] || 'base', source: sourceName };
      items.push(state);
      states.push(state);
    }
    groups.push({ title, count: items.length, source: sourceName });
  }
}
const expectedGroups = {
  'Usage and billing': 9,
  Storage: 5,
  'Personal dashboard': 10,
  'Session and return': 2,
  'Access and registration': 13,
  'Individual onboarding': 2,
  'Account and profile': 14,
  'Closure and retention': 10,
  'Help and support': 29,
};
const actualGroups = Object.fromEntries(groups.map((g) => [g.title, g.count]));
const groupMismatch = Object.keys(expectedGroups).filter((k) => actualGroups[k] !== expectedGroups[k]);
const extraGroups = Object.keys(actualGroups).filter((k) => !(k in expectedGroups));
check(
  'Registration groups reconcile to 9 groups / 94 examples',
  groups.length === 9 && states.length === 94 && groupMismatch.length === 0 && extraGroups.length === 0,
  `${groups.length} groups, ${states.length} examples, counts ${JSON.stringify(actualGroups)}`,
);
const routes = new Set(states.map((s) => s.page));
check('Unique page routes reconcile to 41', routes.size === 41, `${routes.size} unique routes`);
const stateKeys = states.map((s) => `${s.page}|${s.scenario}`);
const duplicateStateKeys = stateKeys.filter((k, i) => stateKeys.indexOf(k) !== i);
check('No duplicate page/scenario registration keys', duplicateStateKeys.length === 0, duplicateStateKeys.join(', ') || '0 duplicates');

/* 4. Version strings and scope boundaries. */
check('No stale P-I.7 references in P-I.8.html', !/P-I\.7/.test(html), `P-I.7=${(html.match(/P-I\.7/g) || []).length}`);
check(
  'P-I.8 version markers present',
  html.includes('<title>P-I.8 · Individual account — dataConfig</title>') &&
    html.includes("title + ' · P-I.8 · dataConfig'") &&
    html.includes("<p>P-I.8 · '"),
  `P-I.8 refs=${(html.match(/P-I\.8/g) || []).length}`,
);
check('P-O.8 artifact exists (Part 2 deliverable)', fs.existsSync(path.join(protoDir, 'P-O.8.html')));

/* 5. Preserved A.1–A.3 improvements (across P-I.8 sources). */
const combined = sources.map(([, s]) => s).join('\n');
const preservedTokens = [
  // A.1
  '<div class="group"><span>Personal</span>',
  '<div class="group"><span>Support</span>',
  'Storage limit reached',
  'state.helpReturn',
  'id="credit-summary"',
  'data-destination="help"',
  // A.2
  'Skip to main content',
  'href="#app"',
  'event.preventDefault()',
  '<dialog id="sheet" aria-labelledby="sheet-title">',
  'sheet.showModal()',
  '#sheet-close',
  "guest ? 'Home' : 'Personal'",
  'aria-current="page"',
  'ux-state-search',
  ':focus-visible',
  '#crumb [aria-current="page"]',
  'Find a prototype example',
  // A.3
  '0 of 5 password requirements met',
  'unmetRules',
  'Send reset link',
  'Continue to review',
  'providerExplicit',
  'bindEnter',
  'aria-controls',
  'A.2: visible keyboard focus',
  'A.3: shared form recovery',
  'Clipboard unavailable',
  'acct-mark-all',
];
const missingPreserved = preservedTokens.filter((t) => !combined.includes(t));
check(
  'Preserved A.1–A.3 source tokens present',
  missingPreserved.length === 0,
  missingPreserved.join(', ') || `${preservedTokens.length}/${preservedTokens.length} present`,
);
check('Old reset-label copy removed', !html.includes('Send verification link'));

/* 6. A.4 corrections preserved in source. */
const a4Tokens = [
  'shortfall: 5',
  "'storage-generate': 99",
  "'storage-upload': 99",
  'used >= 90 ? managePrimary : manage',
  "This upload needs more space than the 1 MB available. The exact shortfall is unknown.",
  "This generation needs more space than the 1 MB available. The exact shortfall is unknown.",
  'Return to editor',
  'Start a new configuration',
  'const creating = state.firstTime',
  "['first', 'save-failed', 'empty-after'].includes(s)",
  'if (!creating)',
  'A.4: single-primary focus',
  "The example link expired. Request a fresh link to enable it.",
  "expired ? 'primary' : 'outline'",
  "expired ? 'outline' : 'primary'",
  "page === 'help-topic'",
  "['closed', 'thread-denied'].includes(state.scenario)",
  "p.textContent.includes('Notification entry placement remains a design decision')",
  "P-I.8 · '",
  "' state examples. Each opens with independent sample data.",
];
const uniqueA4 = [...new Set(a4Tokens)];
const missingA4 = uniqueA4.filter((t) => !html.includes(t));
check('A.4 correction tokens present', missingA4.length === 0, missingA4.join(', ') || `${uniqueA4.length}/${uniqueA4.length} present`);
check('Duplicate loading h1 removed', !/s === 'inventory-loading'[\s\S]{0,200}<h1>Personal dashboard<\/h1>/.test(html));
check('Footer duplicate Help links removed', !html.includes('id="a-help"'));

/* 7. A.5 visual-foundation corrections present in source. */
const a5Tokens = [
  'A.5: refactoring-ui visual foundation',
  '--s-1: 4px',
  '--s-6: 24px',
  '--s-16: 64px',
  '--text-xs: 12px',
  '--text-4xl: 36px',
  '--lh-tight: 1.2',
  '--lh-relaxed: 1.75',
  '--ink: #111827',
  '--ink-600: #4b5563',
  '--ink-400: #6b7280',
  '--brand: #162456',
  '--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)',
  '--shadow-xl: 0 20px 25px rgba(0,0,0,0.10)',
  '--radius: 10px',
  '.text-xs',
  '.text-3xl',
  '.fw-semibold',
  '.leading-relaxed',
  '.text-ink-600',
  '.max-w-prose',
  '.p-16',
  '.gap-6',
  '.shadow-sm',
  '.shadow-xl',
  'text-transform:uppercase',
  '.primary{background:var(--brand)',
  '.outline:hover{border-color:var(--brand)',
  '[aria-invalid=\'true\']{border-color:var(--error)',
  'dialog{',
  '#sheet-close',
  '.empty-state',
  '.loading-state',
  '.error-state',
];
const missingA5 = a5Tokens.filter((t) => !html.includes(t));
check('A.5 correction tokens present', missingA5.length === 0, missingA5.join(', ') || `${a5Tokens.length}/${a5Tokens.length} present`);

/* 8. Navigation/interaction wiring tokens. */
const wiringTokens = [
  'function register(',
  'function go(page)',
  'function refresh()',
  "window.addEventListener('hashchange'",
  'data-destination',
  'item.render(page)',
  "if (page === 'states')",
  '?scenario=',
  "location.hash.slice(1)",
  "location.hash = page",
  'function dashboard()',
  'function usage(page)',
  'function renderAccess(page)',
  '../wireframes/WF-035.html',
  '../wireframes/WF-036.html',
  '../wireframes/WF-038.html',
  '../wireframes/WF-034.html',
  'data-help="support"',
  'MutationObserver(post)',
];
const missingWiring = wiringTokens.filter((t) => !html.includes(t));
check('Navigation and interaction wiring tokens present', missingWiring.length === 0, missingWiring.join(', ') || `${wiringTokens.length}/${wiringTokens.length} present`);

/* R4/R5: no hardcoded colors that bypass the visual foundation.
   Check HTML plus version-specific JS modules (including dynamically
   injected CSS via style.textContent). */
const hardcodedColors = ['#315bb5', '#9b2525', '#9ca3af', '#2563eb', '#555b65', '#1e40af'];
const jsSources = sources.map(([, s]) => s).join('\n');
const foundHardcodedHtml = hardcodedColors.filter((c) => html.includes(c));
const foundHardcodedJs = hardcodedColors.filter((c) => jsSources.includes(c));
check('No hardcoded focus-ring/error/contrast/brand colors in HTML bypassing CSS variables', foundHardcodedHtml.length === 0, foundHardcodedHtml.length ? foundHardcodedHtml.join(', ') : 'none found');
check('No hardcoded focus-ring/error/contrast/brand colors in version-specific JS modules bypassing CSS variables', foundHardcodedJs.length === 0, foundHardcodedJs.length ? foundHardcodedJs.join(', ') : 'none found');
check('Focus ring uses var(--brand)', html.includes('outline:3px solid var(--brand)'));
check('Notice text uses var(--brand)', html.includes('.notice{display:block;padding:13px 16px;border-radius:9px;background:var(--brand-bg);color:var(--brand);'));

/* R4/R5: no outline:none on focusable elements in HTML or injected CSS. */
check('No outline:none or outline:0 suppressing focus indicators', !/outline:\s*(none|0)\b/.test(html) && !/outline:\s*(none|0)\b/.test(jsSources));

/* 9. Static shell IDs unique and present. */
const staticMarkup = stripRawBlocks(html);
const ids = [...staticMarkup.matchAll(/\bid=["']([^"']+)["']/g)].map((x) => x[1]);
const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
check('Static shell IDs unique', duplicateIds.length === 0, duplicateIds.join(', ') || `${ids.length} ids`);
const requiredIds = ['rail', 'topbar', 'crumb', 'profile', 'account', 'app', 'sheet', 'feedback', 'credit-summary'];
const missingIds = requiredIds.filter((id) => !ids.includes(id));
check('Required shell landmarks/controls present', missingIds.length === 0, missingIds.join(', ') || requiredIds.join(', '));

/* 10. Docs contain required A.5 audit output sections. */
if (fs.existsSync(md)) {
  const audit = fs.readFileSync(md, 'utf8');
  const requiredDoc = [
    'Executive summary',
    'Quick Diagnostic',
    '94',
    'A.5',
  ];
  const missingDoc = requiredDoc.filter((t) => !audit.toLowerCase().includes(t.toLowerCase()));
  check('P-I.8.md contains required A.5 output sections', missingDoc.length === 0, missingDoc.join(', ') || 'required headings present');
}

/* 11. Historical/shared file integrity vs pinned baseline commit 287951c (Part 1B baseline).
   Comparing against HEAD cannot detect unauthorized changes already committed.
   Pinned baseline: 287951c — pre-V8 state of all historical prototypes and shared assets. */
const BASELINE_COMMIT = '287951c';
const protectedPaths = [
  '03_design/prototypes/P-I.6.html',
  '03_design/prototypes/P-I.6.md',
  '03_design/prototypes/P-I.7.html',
  '03_design/prototypes/P-I.7.md',
  '03_design/prototypes/P-O.6.html',
  '03_design/prototypes/P-O.6.md',
  '03_design/prototypes/P-O.6-workbench.js',
  '03_design/prototypes/P-O.7.html',
  '03_design/prototypes/P-O.7.md',
  '03_design/prototypes/P-O.7-workbench.js',
  '03_design/wireframes/WF-037-account.js',
  '03_design/wireframes/WF-037-help.js',
  '03_design/prototypes/P-I.2.css',
  '03_design/wireframes/WF-035.css',
];
const gitProbe = cp.spawnSync('git', ['-C', root, 'rev-parse', '--is-inside-work-tree'], { encoding: 'utf8' });
if (gitProbe.status === 0 && gitProbe.stdout.trim() === 'true') {
  const diff = cp.spawnSync('git', ['-C', root, 'diff', '--quiet', BASELINE_COMMIT, '--', ...protectedPaths], { encoding: 'utf8' });
  const untracked = protectedPaths.filter((p) => !fs.existsSync(path.join(root, p)));
  check(
    `Historical P-I.6/P-I.7/P-O.6/P-O.7 and shared assets unchanged vs ${BASELINE_COMMIT}`,
    diff.status === 0 && untracked.length === 0,
    untracked.length ? 'missing: ' + untracked.join(', ') : `git diff clean vs ${BASELINE_COMMIT} for protected paths`,
  );
  for (const p of protectedPaths) {
    if (fs.existsSync(path.join(root, p))) lines.push(`HASH  ${p} sha256=${sha256(path.join(root, p))}`);
  }
  lines.push(`BASELINE  pinned historical comparison commit: ${BASELINE_COMMIT}`);
} else {
  lines.push('SKIP  Git integrity comparison (git unavailable)');
}

/* Summary. */
lines.push('');
lines.push(`SUMMARY: ${passed} passed, ${failed} failed`);
console.log(lines.join('\n'));
process.exitCode = failed ? 1 : 0;
