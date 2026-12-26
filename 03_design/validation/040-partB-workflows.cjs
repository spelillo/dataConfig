// Session 040 Part B — V9-06..V9-13 workflow, outcome and lifecycle checks in real Chrome.
// Run from repository root with playwright available to Node, e.g.:
//   NODE_PATH=<playwright node_modules> node 03_design/validation/040-partB-workflows.cjs
// Read-only against V8 prototypes. Writes evidence JSON/screenshots, never mutates prototypes.
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..", "..");
const outDir = path.join(root, "03_design", "evidence", "040-partB");
fs.mkdirSync(outDir, { recursive: true });

const MIME = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png" };
function startServer() {
  const server = http.createServer((req, res) => {
    let p;
    try {
      p = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    } catch {
      res.writeHead(400);
      return res.end();
    }
    if (p.endsWith("/")) p += "index.html";
    const file = path.resolve(root, "." + p);
    const rel = path.relative(root, file);
    if (rel.startsWith("..") || path.isAbsolute(rel) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404);
      return res.end("not found");
    }
    const type = MIME[file.split(".").pop()];
    if (!type || !rel.startsWith(path.join("03_design") + path.sep)) {
      res.writeHead(204);
      return res.end();
    }
    res.setHeader("content-type", type + "; charset=utf-8");
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function attachErrors(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console: " + m.text());
  });
  return errors;
}

async function readState(page) {
  return page.evaluate(() => {
    const app = document.getElementById("app");
    const sheet = document.getElementById("sheet");
    const feedback = document.getElementById("feedback");
    return {
      hash: location.hash,
      search: location.search,
      pathname: location.pathname,
      heading: document.querySelector("h1")?.innerText || "",
      feedback: feedback && !feedback.hidden ? feedback.textContent : "",
      feedbackHidden: feedback ? feedback.hidden : null,
      dialogOpen: !!(sheet && sheet.open),
      dialogTitle: sheet?.querySelector("#sheet-title")?.textContent || "",
      dialogButtons: [...(sheet?.querySelectorAll("button") || [])].map((b) => ({ id: b.id, text: b.textContent.trim() })),
      bodyText: (app?.innerText || "").replace(/\s+/g, " ").trim(),
      activeId: document.activeElement?.id || null,
      activeTag: document.activeElement?.tagName || null,
      activeName: document.activeElement?.getAttribute?.("name") || null,
    };
  });
}

/* ---------------- V9-06 clipboard ---------------- */
async function clipboardSnapshot(page) {
  return page.evaluate(() => ({
    feedback:
      document.getElementById("feedback") && !document.getElementById("feedback").hidden
        ? document.getElementById("feedback").textContent
        : "",
    feedbackHidden: document.getElementById("feedback")?.hidden,
    fallback: document.getElementById("help-copy-fallback")?.textContent?.trim() || "",
    selectedText: window.getSelection()?.toString() || "",
    activeId: document.activeElement?.id || null,
    activeName: document.activeElement?.getAttribute?.("name") || null,
    calls: window.__clip?.calls || [],
    settled: !!window.__clip?.settled,
  }));
}
async function installClipboard(page, mode) {
  await page.evaluate((mode) => {
    window.__clip = { calls: [], settled: false };
    if (mode === "unavailable") {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
      return;
    }
    const writeText = (text) => {
      window.__clip.calls.push(text);
      if (mode === "resolve") {
        window.__clip.settled = true;
        return Promise.resolve();
      }
      if (mode === "reject") {
        window.__clip.settled = true;
        return Promise.reject(new Error("denied"));
      }
      return new Promise((resolve, reject) => {
        window.__clip.resolve = () => {
          window.__clip.settled = true;
          resolve();
        };
        window.__clip.reject = () => {
          window.__clip.settled = true;
          reject(new Error("denied"));
        };
      });
    };
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  }, mode);
}
async function helpClipboardCase(browser, base, proto, rel, mode) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = attachErrors(page);
  await page.goto(base + rel, { waitUntil: "load" });
  await page.waitForSelector('[data-help="copy"]');
  await installClipboard(page, mode);
  await page.locator('[data-help="copy"]').first().click();
  await wait(mode === "pending" ? 850 : 350);
  const pending = await clipboardSnapshot(page);
  let resolved = null;
  if (mode === "pending") {
    await page.evaluate(() => window.__clip.resolve?.());
    await wait(250);
    resolved = await clipboardSnapshot(page);
  }
  await page.close();
  const result = { mode, pending, resolved, errors };
  const success = (s) => /copied/i.test(s?.feedback || "");
  const manual = (s) =>
    /manual|unavailable|Select the reference/i.test(s?.feedback || "") || /manual|unavailable/i.test(s?.fallback || "");
  if (mode === "pending") {
    result.checks = {
      noPrematureSuccess: !success(pending),
      noPrematureManualFallback: !manual(pending),
      settledSuccess: success(resolved) && !manual(resolved),
      wroteReference: pending.calls.includes("SR-K7M4Q"),
    };
  } else if (mode === "resolve") {
    result.checks = {
      success: success(pending),
      noManualFallback: !manual(pending),
      wroteReference: pending.calls.includes("SR-K7M4Q"),
    };
  } else if (mode === "reject") {
    result.checks = {
      noSuccess: !success(pending),
      manualRecovery: manual(pending),
      wroteReference: pending.calls.includes("SR-K7M4Q"),
    };
  } else {
    result.checks = { noSuccess: !success(pending), manualRecovery: manual(pending), noWrite: pending.calls.length === 0 };
  }
  result.pass = Object.values(result.checks).every(Boolean);
  return result;
}
async function inviteClipboardCase(browser, base, mode) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = attachErrors(page);
  await page.goto(base + "P-O.8.html?scenario=base#invite", { waitUntil: "load" });
  await page.waitForSelector("#invite-form040");
  await page.fill("#invite-form040 input[name=email]", "sam@example.com");
  await page.selectOption("#invite-form040 select[name=role]", "Read");
  await page.click('#invite-form040 button[type="submit"]');
  await page.waitForSelector("#invitation-link");
  const link = await page.inputValue("#invitation-link");
  await installClipboard(page, mode);
  await page.click("#copy-invite");
  await wait(mode === "pending" ? 850 : 350);
  const pending = await clipboardSnapshot(page);
  let resolved = null;
  if (mode === "pending") {
    await page.evaluate(() => window.__clip.resolve?.());
    await wait(250);
    resolved = await clipboardSnapshot(page);
  }
  await page.close();
  const result = { mode, link, pending, resolved, errors };
  const success = (s) => /Invitation link copied/i.test(s?.feedback || "");
  const manual = (s) => /Select and copy/i.test(s?.feedback || "");
  if (mode === "pending") {
    result.checks = {
      noPrematureSuccess: !success(pending),
      noPrematureManualFallback: !manual(pending),
      settledSuccess: success(resolved),
      wroteLink: pending.calls.includes(link),
    };
  } else if (mode === "resolve") {
    result.checks = { success: success(pending), noManualFallback: !manual(pending), wroteLink: pending.calls.includes(link) };
  } else if (mode === "reject") {
    result.checks = {
      noSuccess: !success(pending),
      manualRecovery: manual(pending),
      selectsInput: pending.selectedText === link,
      activeInput: pending.activeId === "invitation-link",
      wroteLink: pending.calls.includes(link),
    };
  } else {
    result.checks = {
      noSuccess: !success(pending),
      manualRecovery: manual(pending),
      selectsInput: pending.selectedText === link,
      activeInput: pending.activeId === "invitation-link",
      noWrite: pending.calls.length === 0,
    };
  }
  result.pass = Object.values(result.checks).every(Boolean);
  return result;
}

/* ---------------- V9-07 external navigation ---------------- */
// Reviewed V8 destinations, including legacy deep links.
const headings = {
  "WF-035.html": "Configurations",
  "WF-036.html": "Datasets",
  "WF-036.html#sites": "Sites",
  "WF-036.html#datasets": "Datasets",
  "WF-035.html#original/review": "Review & Generate Data",
  "WF-035.html#start/choose": "New Configuration",
  "WF-035.html?example=returning#editor/3": "Retail Orders",
  "WF-035.html?example=mixed#list": "Configurations",
  "WF-036.html#details/DS-1050": "Retail Orders v2",
  "WF-036.html#details/DS-1049": "Retail Orders v2",
  "WF-036.html#details/DS-1048": "Retail Orders v1",
  "WF-036.html#details/DS-1047": "Product Catalog v1",
  "WF-035.html?example=first-save#editor/3": "Retail Orders",
  "WF-035.html?example=save-failed#editor/3": "Retail Orders",
  "WF-035.html?example=inventory-draft#editor/3": "Inventory Management",
  "WF-035.html?example=run#run/review": "Review & Generate Data",
  "WF-035.html?example=run#run/clarify": "Clarification required",
  "WF-036.html#history/GEN-1045": "Generation History",
  "WF-034.html": "Generation History",
  "WF-035.html?example=run#run/progress": "Generation progress",
  "WF-039.html?role=owner#members": "Members",
  "WF-039.html?role=owner&scenario=leave-run#members": "Members",
  "WF-038.html?scenario=restricted-empty#restricted": "Find your organization",
  "WF-039.html?role=administrator#members": "Members",
  "WF-039.html?role=member#members": "Members",
  "WF-038.html#login": "Sign in to dataConfig",
  "WF-038.html": "Build realistic synthetic datasets for your work.",
  "WF-039.html?role=member&scenario=leave-run#members": "Members",
  "WF-039.html#transfer": "Transfer organization ownership",
};
async function discoverExternalTargets(browser, base, proto) {
  const protoUrl = base + `P-${proto}.8.html`;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(protoUrl + "#states", { waitUntil: "load" });
  const entries = await page.evaluate(() =>
    [...document.querySelectorAll("#app .state-groups a")].map((a) => ({
      label: a.textContent.trim(),
      href: a.getAttribute("href"),
    })),
  );
  await page.close();
  const seen = new Map();
  const worker = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const entry of entries) {
    await worker.goto(new URL(entry.href, protoUrl).href, { waitUntil: "load" });
    const links = await worker.evaluate(() =>
      [...document.querySelectorAll("a[href]")]
        .filter((a) => a.checkVisibility({ visibilityProperty: true }) && a.getClientRects().length)
        .map((a) => ({ text: a.textContent.trim().replace(/\s+/g, " "), href: a.getAttribute("href") }))
        .filter(
          (x) => x.href && (x.href.includes("wireframes/") || x.href.startsWith("WF-") || x.href.startsWith("../wireframes/")),
        ),
    );
    for (const l of links) {
      const target = new URL(l.href, new URL(entry.href, protoUrl)).href;
      if (!seen.has(target))
        seen.set(target, { target, hrefAttr: l.href, text: l.text, sourceEntry: entry.href, sourceLabel: entry.label });
    }
  }
  await worker.close();
  return [...seen.values()];
}
async function traverseExternal(browser, base, item, proto) {
  const sourceUrl = new URL(item.sourceEntry, base + `P-${proto}.8.html`).href;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = attachErrors(page);
  await page.goto(sourceUrl, { waitUntil: "load" });
  const source = await readState(page);
  // Find a visible anchor with this exact href attribute.
  const loc = page.locator(`a[href=${JSON.stringify(item.hrefAttr)}]`).first();
  let clicked = false;
  try {
    await loc.click({ timeout: 3000 });
    clicked = true;
  } catch (e) {
    errors.push("click: " + e.message.slice(0, 120));
  }
  let dest = null;
  if (clicked) {
    await page.waitForLoadState("load").catch(() => {});
    await wait(200);
    dest = await readState(page);
    let backOk = null;
    try {
      await page.goBack({ waitUntil: "load", timeout: 5000 });
      await wait(100);
      const back = await readState(page);
      backOk = {
        hash: back.hash,
        search: back.search,
        pathname: back.pathname,
        heading: back.heading,
        restored:
          back.pathname === source.pathname &&
          back.search === source.search &&
          back.hash === source.hash &&
          back.heading === source.heading,
      };
    } catch (e) {
      backOk = { error: e.message.slice(0, 120) };
    }
    dest.back = backOk;
  }
  await page.close();
  const expected = new URL(item.target);
  // WF-035 intentionally canonicalizes the legacy #original/review deep link to
  // its current review route (WF-035.js: route === 'original', step review).
  const aliasHash =
    expected.pathname.endsWith("/WF-035.html") && expected.hash === "#original/review" ? "#run/review" : expected.hash;
  const pass =
    clicked &&
    dest &&
    dest.pathname === expected.pathname &&
    dest.search === expected.search &&
    dest.hash === aliasHash &&
    dest.heading === headings[item.target.split("/wireframes/")[1]] &&
    dest.back?.restored === true &&
    errors.length === 0;
  return {
    target: item.target.split("/03_design/")[1],
    expectedFinalHash: aliasHash,
    aliasApplied: aliasHash !== expected.hash,
    sourceEntry: item.sourceEntry,
    sourceLabel: item.sourceLabel,
    linkText: item.text,
    pass,
    clicked,
    destination: dest
      ? {
          pathname: dest.pathname.replace(/^.*\/wireframes\//, "wireframes/"),
          search: dest.search,
          hash: dest.hash,
          heading: dest.heading,
          back: dest.back,
        }
      : null,
    errors,
  };
}

/* ---------------- V9-10/11/12 route fixtures ---------------- */
async function routeCase(browser, base, rel, opts = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = attachErrors(page);
  await page.goto(base + rel, { waitUntil: "load" });
  await wait(150);
  const before = await readState(page);
  let result = { rel, before, errors };
  if (opts.screenshot) await page.screenshot({ path: path.join(outDir, opts.screenshot), fullPage: true });
  if (opts.clickSelector) {
    await page
      .locator(opts.clickSelector)
      .first()
      .click()
      .catch((e) => errors.push("click: " + e.message.slice(0, 120)));
    await wait(300);
    result.afterClick = await readState(page);
  }
  if (opts.extra) result.extra = await opts.extra(page);
  await page.close();
  return result;
}

/* ---------------- V9-13 profile lifecycle ---------------- */
async function pState(page) {
  return page.evaluate(() => {
    const form = document.getElementById("profile-form");
    const sheet = document.getElementById("sheet");
    return {
      hash: location.hash,
      heading: document.querySelector("h1")?.innerText || "",
      dirty: typeof profileDirty !== "undefined" ? profileDirty : null,
      promptOpen: typeof discardPromptOpen !== "undefined" ? discardPromptOpen : null,
      dialogOpen: !!(sheet && sheet.open),
      openDialogs: document.querySelectorAll("dialog[open]").length,
      dialogTitle: sheet?.querySelector("#sheet-title")?.textContent || "",
      dialogButtons: [...(sheet?.querySelectorAll("button") || [])].map((b) => ({ id: b.id, text: b.textContent.trim() })),
      first: form?.querySelector("[name=first]")?.value ?? null,
      last: form?.querySelector("[name=last]")?.value ?? null,
      activeId: document.activeElement?.id || null,
      activeName: document.activeElement?.getAttribute?.("name") || null,
      activeTag: document.activeElement?.tagName || null,
      activeText: (document.activeElement?.textContent || "").trim().slice(0, 60),
      formPresent: !!form,
    };
  });
}
async function editFirst(page, value) {
  const input = page.locator("#profile-form [name=first]");
  await input.fill(value);
  await wait(50);
}
async function newProfilePage(browser, base) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = attachErrors(page);
  await page.goto(base + "P-O.8.html?scenario=base#account-profile", { waitUntil: "load" });
  await page.waitForSelector("#profile-form");
  return { page, errors };
}
async function profileLifecycle(browser, base) {
  const checks = [];
  const trace = {};
  const add = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
  const { page, errors } = await newProfilePage(browser, base);

  let s = await pState(page);
  trace.initial = s;
  add("1 profile form renders", s.formPresent && s.first === "Alex" && s.last === "Morgan", s);
  add("2 not dirty initially", s.dirty === false, s.dirty);

  await editFirst(page, "Changed");
  s = await pState(page);
  trace.dirty = s;
  add("3 dirty after edit", s.dirty === true, s.dirty);

  await page.locator('#profile-form [data-destination="account"]').click();
  await wait(150);
  s = await pState(page);
  trace.discardModal = s;
  add("4 discard modal opens", s.dialogOpen && /Discard unsaved changes\?/.test(s.dialogTitle), s.dialogTitle);
  add(
    "5 modal has keep/discard",
    s.dialogButtons.some((b) => b.id === "discard-keep") && s.dialogButtons.some((b) => b.id === "discard-discard"),
    s.dialogButtons,
  );

  // Trigger another navigation attempt while modal open.
  await page.evaluate(() => {
    const a = document.createElement("a");
    a.setAttribute("data-destination", "home");
    document.body.appendChild(a);
    a.id = "probe-other-dest";
    a.click();
  });
  await wait(120);
  s = await pState(page);
  trace.duplicateAttempt = s;
  add(
    "6 no duplicate modal",
    s.dialogOpen &&
      s.openDialogs === 1 &&
      s.dialogButtons.filter((b) => b.id === "discard-keep").length === 1 &&
      s.dialogButtons.filter((b) => b.id === "discard-discard").length === 1,
    { openDialogs: s.openDialogs, buttons: s.dialogButtons },
  );
  add("7 route unchanged while modal open", s.hash === "#account-profile", s.hash);
  add("8 still dirty while modal open", s.dirty === true, s.dirty);

  await page.locator("#discard-keep").click();
  await wait(120);
  s = await pState(page);
  trace.keep = s;
  add("9 keep closes modal", !s.dialogOpen, s.dialogOpen);
  add("10 keep preserves dirty/draft", s.dirty === true && s.first === "Changed", { dirty: s.dirty, first: s.first });
  add("11 keep restores hash", s.hash === "#account-profile", s.hash);
  trace.keepFocus = { activeId: s.activeId, activeName: s.activeName, activeTag: s.activeTag, activeText: s.activeText };

  await editFirst(page, "Alex");
  s = await pState(page);
  trace.restoredDraft = s;
  add("12 dirty clears on restore", s.dirty === false, s.dirty);

  await editFirst(page, "Changed2");
  await page.locator('#profile-form [data-destination="account"]').click();
  await wait(120);
  s = await pState(page);
  trace.secondModal = s;
  add("13 second modal opens", s.dialogOpen, s.dialogTitle);
  await page.locator("#discard-discard").click();
  await wait(300);
  s = await pState(page);
  trace.discarded = s;
  add("14 discard navigates to account", s.hash === "#account", s.hash);
  add("15 discard clears dirty", s.dirty === false, s.dirty);

  await page.locator('#rail a[href="#home"]').first().click();
  await wait(300);
  s = await pState(page);
  trace.afterDiscardNavigation = s;
  add("16 navigation works after discard", s.hash === "#home", s.hash);
  await page.close();

  // QA-01: passive dismissals (Escape and close button) and repeated navigation.
  async function passiveDismiss(kind) {
    const { page: p, errors: e } = await newProfilePage(browser, base);
    await editFirst(p, "EscapeDraft");
    await p.locator('#profile-form [data-destination="account"]').click();
    await wait(120);
    const opened = await pState(p);
    if (kind === "escape") await p.keyboard.press("Escape");
    else await p.locator("#sheet-close").click();
    await wait(120);
    const afterDismiss = await pState(p);
    // Cancel again
    await p.locator('#profile-form [data-destination="account"]').click();
    await wait(150);
    const afterCancelAgain = await pState(p);
    // Direct hash change
    await p.evaluate(() => {
      location.hash = "home";
    });
    await wait(150);
    const afterHash = await pState(p);
    await p.close();
    return { kind, opened, afterDismiss, afterCancelAgain, afterHash, errors: e };
  }
  const esc = await passiveDismiss("escape");
  const close = await passiveDismiss("close");
  trace.escape = esc;
  trace.close = close;

  // Supplemental: beforeunload guard while dirty.
  const { page: bp } = await newProfilePage(browser, base);
  await editFirst(bp, "BeforeUnload");
  const beforeUnload = await bp.evaluate(() => {
    const ev = new Event("beforeunload", { cancelable: true });
    const dispatched = window.dispatchEvent(ev);
    return { defaultPrevented: ev.defaultPrevented, returnValue: ev.returnValue, dispatched };
  });
  await bp.close();
  trace.beforeUnload = beforeUnload;

  return { checks, trace, errors, escape: esc, close };
}

/* ---------------- Supplemental individual profile parity ---------------- */
async function individualProfile(browser, base) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = attachErrors(page);
  await page.goto(base + "P-I.8.html?scenario=base#profile", { waitUntil: "load" });
  await page.waitForSelector("#acct-first");
  const snap = async () => {
    const s = await readState(page);
    const first = await page.evaluate(() => document.querySelector("#acct-first")?.value ?? null);
    return { ...s, first, dialogOpen: await page.locator("#sheet").evaluate((d) => d.open), dialogTitle: s.dialogTitle };
  };
  const initial = await snap();
  await page.fill("#acct-first", "Changed");
  const dirty = await snap();
  await page.click("#acct-profile-cancel");
  await wait(120);
  const prompt = await snap();
  await page.click("#acct-keep");
  await wait(120);
  const kept = await snap();
  const dismissals = [];
  for (const method of ["Escape", "Close"]) {
    await page.click("#acct-profile-cancel");
    if (method === "Escape") await page.keyboard.press("Escape");
    else await page.click("#sheet-close");
    const dismissed = await snap();
    await page.click("#acct-profile-cancel");
    const reopened = await snap();
    dismissals.push({
      method,
      dismissed,
      reopened,
      pass: !dismissed.dialogOpen && dismissed.first === "Changed" && reopened.dialogOpen && reopened.first === "Changed",
    });
    await page.click("#acct-keep");
  }
  await page.click("#acct-profile-cancel");
  await wait(120);
  const prompt2 = await snap();
  await page.click("#acct-discard");
  await wait(250);
  const discarded = await snap();
  await page.close();
  return { initial, dirty, prompt, kept, prompt2, discarded, dismissals, errors };
}

(async () => {
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}/03_design/prototypes/`;
  const browser = await chromium.launch({ channel: "chrome" });
  const out = { generatedAt: new Date().toISOString(), browser: browser.version() };
  try {
    // V9-06
    out.clipboard = {
      I76: {},
      O130: {},
      O26: {},
    };
    for (const mode of ["pending", "resolve", "reject", "unavailable"]) {
      out.clipboard.I76[mode] = await helpClipboardCase(browser, base, "I", "P-I.8.html?scenario=received#help-receipt", mode);
      out.clipboard.O130[mode] = await helpClipboardCase(browser, base, "O", "P-O.8.html?scenario=received#help-receipt", mode);
      out.clipboard.O26[mode] = await inviteClipboardCase(browser, base, mode);
    }

    // V9-07
    const nav = { I: [], O: [], buttons: [] };
    for (const proto of ["I", "O"]) {
      const targets = await discoverExternalTargets(browser, base, proto);
      for (const item of targets) nav[proto].push(await traverseExternal(browser, base, item, proto));
    }
    async function buttonFlow(name, rel, act, expectedUrl, expectedHeading) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const errors = attachErrors(page);
      await page.goto(base + rel, { waitUntil: "load" });
      await wait(150);
      const before = await readState(page);
      await act(page);
      await page.waitForLoadState("load").catch(() => {});
      await wait(250);
      const after = await readState(page);
      await page.goBack({ waitUntil: "load" });
      await wait(200);
      const restored = await readState(page);
      const back = { url: page.url() === base + rel, heading: restored.heading === before.heading };
      await page.close();
      const expected = new URL(expectedUrl);
      const pass =
        after.pathname === expected.pathname &&
        after.search === expected.search &&
        after.hash === expected.hash &&
        after.heading === expectedHeading &&
        back.url &&
        back.heading &&
        errors.length === 0;
      return {
        name,
        back,
        expectedHeading,
        source: rel,
        from: { heading: before.heading, hash: before.hash },
        expected: expectedUrl.replace(base, ""),
        actual: { pathname: after.pathname, search: after.search, hash: after.hash, heading: after.heading },
        pass,
        errors,
      };
    }
    nav.buttons.push(
      await buttonFlow(
        "I27 account type → organization registration",
        "P-I.8.html?scenario=base#account-type",
        async (p) => p.click("#a-organization"),
        base + "../wireframes/WF-038.html#register",
        "Create your organization account",
      ),
    );
    nav.buttons.push(
      await buttonFlow(
        "I33 site invitation sign-in → invitation",
        "P-I.8.html?scenario=site-invite#login",
        async (p) => {
          await p.click("#fill-demo");
          await p.click("#a-sign-in");
        },
        base + "../wireframes/WF-036.html?scenario=invite-valid#invite/demo",
        "Join Banking Validation",
      ),
    );
    nav.buttons.push(
      await buttonFlow(
        "O1 organization switch → member home",
        "P-O.8.html?scenario=base#organizations",
        async (p) => p.click('[data-switch-org="ORG-X7K2"]'),
        base + "../wireframes/WF-038.html?scenario=home-member#home",
        "Deloitte \u2014 XYZ Team",
      ),
    );
    out.navigation = nav;

    // V9-08 preflight-blocked
    {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const errors = attachErrors(page);
      await page.goto(base + "P-O.8.html?scenario=preflight-blocked#run-review", { waitUntil: "load" });
      await page.waitForSelector("#wb-start-run");
      const data = await page.evaluate(() => {
        const get = (sel) => document.querySelector(sel);
        return {
          heading: document.querySelector("h1")?.innerText,
          notices: [...document.querySelectorAll(".notice")].map((n) => n.innerText.trim()),
          approveCheckbox: get("#wb-run-approve")
            ? { disabled: get("#wb-run-approve").disabled, checked: get("#wb-run-approve").checked }
            : null,
          generate: get("#wb-start-run")
            ? { disabled: get("#wb-start-run").disabled, text: get("#wb-start-run").textContent.trim() }
            : null,
          format: get("#wb-run-format") ? { disabled: get("#wb-run-format").disabled } : null,
          seed: get("#wb-run-seed") ? { disabled: get("#wb-run-seed").disabled } : null,
          returnButtons: [...document.querySelectorAll("button")]
            .filter((b) => /Return to versions/i.test(b.textContent))
            .map((b) => ({ text: b.textContent.trim(), disabled: b.disabled })),
          buttons: [...document.querySelectorAll("button")]
            .filter((b) => b.checkVisibility({ visibilityProperty: true }))
            .map((b) => ({ id: b.id, text: b.textContent.trim().slice(0, 40), disabled: b.disabled })),
        };
      });
      await page.screenshot({ path: path.join(outDir, "O81-preflight-blocked.png"), fullPage: true });
      await page.close();
      const pass =
        data.heading === "Review generation request" &&
        data.generate?.disabled === true &&
        data.approveCheckbox?.disabled === true &&
        data.format?.disabled === true &&
        data.seed?.disabled === true &&
        data.notices.some((n) => /Preflight check failed/i.test(n)) &&
        errors.length === 0;
      out.preflightBlocked = { pass, data, errors };
    }

    // V9-09 preview-eight
    {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const errors = attachErrors(page);
      await page.goto(base + "P-O.8.html?scenario=preview-eight#dataset-details", { waitUntil: "load" });
      await page.waitForSelector("#wb-preview-rows");
      await page.click("#wb-preview-rows");
      await page.waitForSelector("#wb-preview-result table tbody tr");
      const data = await page.evaluate(() => {
        const rows = [...document.querySelectorAll("#wb-preview-result table tbody tr")];
        return {
          heading: document.querySelector("h1")?.innerText,
          message: document.querySelector("#wb-preview-result p")?.innerText,
          headers: [...document.querySelectorAll("#wb-preview-result table thead th")].map((th) => th.innerText),
          rowCount: rows.length,
          rows: rows.map((tr) => [...tr.querySelectorAll("td")].map((td) => td.innerText)),
          previewText: document.querySelector("#wb-preview-result")?.innerText.slice(0, 800),
        };
      });
      await page.screenshot({ path: path.join(outDir, "O95-preview-eight.png"), fullPage: true });
      await page.close();
      const pass =
        data.heading === "Dataset details" &&
        data.rowCount === 8 &&
        /Showing 8 rows/i.test(data.message || "") &&
        errors.length === 0;
      out.previewEight = { pass, data, errors };
    }

    // V9-10 replaceState / redirect fixtures and V9-12 route shadowing
    out.routes = {
      readAdminStates: await routeCase(browser, base, "P-O.8.html?scenario=read&role=admin#states"),
      readAdminSiteSettings: await routeCase(browser, base, "P-O.8.html?scenario=read&role=admin#site-settings", {
        clickSelector: '[data-destination="overview"]',
        screenshot: "O46-admin-settings-denied.png",
      }),
      guestHome: await routeCase(browser, base, "P-O.8.html?scenario=guest#home"),
      restrictedHome: await routeCase(browser, base, "P-O.8.html?scenario=restricted#home"),
      guestSites: await routeCase(browser, base, "P-O.8.html?scenario=guest#sites"),
      bareSites: await routeCase(browser, base, "P-O.8.html#sites"),
      bareHelpDetail: await routeCase(browser, base, "P-O.8.html#help-detail"),
      individualBareSites: await routeCase(browser, base, "P-I.8.html#sites"),
    };
    // P-I.8 logout → home replaceState fixture (requires interaction)
    {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const errors = attachErrors(page);
      await page.goto(base + "P-I.8.html?scenario=base#logout", { waitUntil: "load" });
      await page.waitForSelector("#acct-logout-confirm");
      await page.click("#acct-logout-confirm");
      await wait(250);
      const afterLogout = await readState(page);
      await page.evaluate(() => {
        location.hash = "home";
      });
      await wait(250);
      const afterHome = await readState(page);
      await page.close();
      out.routes.individualLogoutHome = {
        afterLogout: { search: afterLogout.search, hash: afterLogout.hash, heading: afterLogout.heading },
        afterHome: { search: afterHome.search, hash: afterHome.hash, heading: afterHome.heading },
        errors,
      };
    }

    // V9-11 closure-review base route observation
    out.closureReview = {
      individualBase: await routeCase(browser, base, "P-I.8.html#closure-review"),
      individualScenario: await routeCase(browser, base, "P-I.8.html?scenario=closure-review#closure-review"),
      organizationBase: await routeCase(browser, base, "P-O.8.html#closure-review"),
      organizationScenario: await routeCase(browser, base, "P-O.8.html?scenario=closure-ready&role=member#closure-review"),
    };

    // QA-02 recheck: invite sign-in prompt retains Owner shell context.
    {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const errors = attachErrors(page);
      await page.goto(base + "P-O.8.html?scenario=invite-signin#site-invite", { waitUntil: "load" });
      await wait(150);
      const before = await page.evaluate(() => ({
        hash: location.hash,
        heading: document.querySelector("h1")?.innerText || "",
        prompt: document.querySelector("#app")?.innerText.replace(/\s+/g, " ").trim() || "",
        orgContext: document.querySelector("#rail")?.innerText.replace(/\s+/g, " ").trim() || "",
        organizationLink:
          [...document.querySelectorAll("a[href]")]
            .map((a) => ({ text: a.textContent.trim().replace(/\s+/g, " "), href: a.getAttribute("href") }))
            .find((a) => a.text === "Organization") || null,
      }));
      await page.screenshot({ path: path.join(outDir, "O31-invite-signin.png"), fullPage: true });
      const ownerLink = page.locator('a[href*="role=owner#members"]').first();
      if (await ownerLink.isVisible()) await ownerLink.click();
      await page.waitForLoadState("load").catch(() => {});
      await wait(250);
      const after = await page.evaluate(() => ({
        pathname: location.pathname.replace(/^.*\/wireframes\//, "wireframes/"),
        search: location.search,
        hash: location.hash,
        heading: document.querySelector("h1")?.innerText || "",
      }));
      await page.close();
      out.qa02 = { before, after, errors };
    }

    // V9-13 profile lifecycle
    out.profile = await profileLifecycle(browser, base);
    out.individualProfile = await individualProfile(browser, base);
  } finally {
    await browser.close();
    server.close();
  }
  const errorsPresent = (obj) =>
    obj && typeof obj === "object" && (obj.errors?.length > 0 || Object.values(obj).some(errorsPresent));
  const r = out.routes,
    c = out.closureReview,
    site = r.readAdminSiteSettings,
    ip = out.individualProfile;
  out.checks = {
    navigation:
      out.navigation.I.length === 20 &&
      out.navigation.O.length === 9 &&
      out.navigation.buttons.length === 3 &&
      Object.values(out.navigation)
        .flat()
        .every((x) => x.pass),
    preflight: out.preflightBlocked.pass,
    preview: out.previewEight.pass,
    V9_10:
      r.readAdminStates.before.hash === "#states" &&
      site.before.hash === "#site-settings" &&
      site.before.bodyText.includes("Site settings unavailable") &&
      site.afterClick.hash === "#site/ST-004821/overview" &&
      r.guestHome.before.hash === "#signed-out" &&
      r.guestSites.before.hash === "#signed-out" &&
      r.restrictedHome.before.hash === "#sites" &&
      r.individualLogoutHome.afterLogout.hash === "#login",
    V9_11:
      [c.individualBase, c.organizationBase].every(
        (x) =>
          x.before.heading === "Close account" &&
          /verify your identity/i.test(x.before.bodyText) &&
          !/review account closure|type delete|permanently close account/i.test(x.before.bodyText),
      ) &&
      [c.individualScenario, c.organizationScenario].every(
        (x) => x.before.hash === "#closure-review" && x.before.heading === "Review account closure",
      ),
    V9_12: r.bareSites.before.heading === "Sites" && r.bareHelpDetail.before.heading === "Support request SR-K7M4Q",
    profile:
      out.profile.checks.length === 16 &&
      out.profile.checks.every((x) => x.pass) &&
      out.profile.trace.beforeUnload.defaultPrevented,
    individual: ip.dismissals.every((x) => x.pass) && ip.kept.first === "Changed" && ip.discarded.hash === "#account",
    QA_01: [out.profile.escape, out.profile.close].every((x) => !x.afterDismiss.promptOpen && x.afterCancelAgain.dialogOpen),
    QA_02:
      !out.qa02.before.orgContext.includes("Owner") &&
      !out.qa02.before.organizationLink?.href?.includes("role=owner") &&
      out.qa02.after.search !== "?role=owner" &&
      out.qa02.before.prompt.includes("Sign in with your matching verified organization account"),
    QA_03: Object.values(out.clipboard).every((m) => Object.values(m).every((x) => x.pass)),
    noErrors: !errorsPresent(out),
  };
  const failed = Object.keys(out.checks).filter((k) => !out.checks[k]);
  if (failed.length) {
    console.error("Failed checks", failed);
    process.exitCode = 1;
  }
  fs.writeFileSync(path.join(outDir, "workflows.json"), JSON.stringify(out, null, 1));

  // concise console summary
  const summary = {
    clipboard: Object.fromEntries(
      Object.entries(out.clipboard).map(([id, modes]) => [
        id,
        Object.fromEntries(Object.entries(modes).map(([m, r]) => [m, r.pass])),
      ]),
    ),
    navigation: {
      I: out.navigation.I.filter((r) => r.pass).length + "/" + out.navigation.I.length,
      O: out.navigation.O.filter((r) => r.pass).length + "/" + out.navigation.O.length,
      buttons: out.navigation.buttons.map((b) => [b.name, b.pass]),
    },
    preflightBlocked: out.preflightBlocked.pass,
    previewEight: out.previewEight.pass,
    profile: {
      checks: out.profile.checks.filter((c) => c.pass).length + "/" + out.profile.checks.length,
      failed: out.profile.checks.filter((c) => !c.pass).map((c) => c.name),
      escapeDismiss: {
        afterDismiss: {
          dialogOpen: out.profile.escape.afterDismiss.dialogOpen,
          dirty: out.profile.escape.afterDismiss.dirty,
          promptOpen: out.profile.escape.afterDismiss.promptOpen,
          hash: out.profile.escape.afterDismiss.hash,
        },
        afterCancelAgain: out.profile.escape.afterCancelAgain.dialogOpen,
        afterHash: out.profile.escape.afterHash.hash,
      },
      closeDismiss: {
        afterDismiss: {
          dialogOpen: out.profile.close.afterDismiss.dialogOpen,
          dirty: out.profile.close.afterDismiss.dirty,
          promptOpen: out.profile.close.afterDismiss.promptOpen,
          hash: out.profile.close.afterDismiss.hash,
        },
        afterCancelAgain: out.profile.close.afterCancelAgain.dialogOpen,
        afterHash: out.profile.close.afterHash.hash,
      },
      keepFocus: out.profile.trace.keepFocus,
      beforeUnload: out.profile.trace.beforeUnload,
    },
  };
  console.log(JSON.stringify(summary, null, 2));
})();
