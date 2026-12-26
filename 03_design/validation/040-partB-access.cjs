// Independent V8 fixture checks. Run with Playwright installed and Chrome channel available.
// Only a reproduced, explicitly tracked exception may be recorded as known.
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");
const dir = path.resolve(__dirname, "../evidence/040-partB");
const rows = [],
  errors = [];
const url = (t, suffix) => pathToFileURL(path.resolve(__dirname, "../prototypes/P-" + t + ".8.html")).href + suffix;
const note = (id, source, expected, actual, ok, known) =>
  rows.push({ id, source, expected, actual, result: ok ? "pass" : known ? "known " + known : "fail" });
const guards = [
  // scenario, Site access, organization billing access
  ["base&role=owner", "Owner", true],
  ["edit&role=member", "Edit", false],
  ["read&role=admin", "Read", false],
  ["automatic-read&role=owner", "Read", true],
  ["member-empty&role=member", null, false],
  ["lost&role=member", null, false],
  ["restricted", null, false],
  ["guest", null, false],
];
async function run() {
  fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  p.setDefaultTimeout(4000);
  let source;
  p.on("pageerror", (e) => errors.push([source, e.message]));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push([source, m.text()]);
  });
  async function load(t, scenario, route) {
    const suffix = (scenario ? "?scenario=" + scenario : "") + "#" + route;
    source = t + suffix;
    await p.goto("about:blank");
    await p.goto(url(t, suffix));
    await p.waitForSelector("h1");
    await stable();
  }
  async function stable() {
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))));
  }
  async function go(route) {
    await p.evaluate((r) => {
      location.hash = r;
    }, route);
    await stable();
  }
  async function click(selector) {
    await p.locator(selector).first().click();
    await stable();
  }
  async function snap() {
    return p.evaluate(() => {
      const text = document.querySelector("#app").innerText;
      const visible = (e) => !!e.getClientRects().length;
      const controls = [...document.querySelectorAll("#app button,#app input,#app select,dialog[open] button")].filter(visible);
      return {
        hash: location.hash,
        title: document.querySelector("h1")?.innerText,
        enabled: controls
          .filter((e) => !e.disabled)
          .map((e) => e.id || e.innerText.trim())
          .filter(Boolean),
        disabled: controls.filter((e) => e.disabled).map((e) => e.id || e.innerText.trim()),
        dialog: document.querySelector("dialog[open] h2")?.innerText || "",
        messages: [...document.querySelectorAll("[data-open-msg],[data-open]")]
          .filter(visible)
          .map((e) => e.dataset.openMsg || e.dataset.open),
        unread: text.match(/\d+ unread/)?.[0],
        notice: document.querySelector("#feedback:not([hidden])")?.innerText || "",
        body: text,
      };
    });
  }
  async function check(id, expected, predicate, known) {
    const data = await snap(),
      ok = predicate(data);
    data.body = data.body.slice(0, 285);
    note(id, source, expected, data, ok, known);
  }
  try {
    for (const [scenario, access, billing] of guards) {
      const owner = access === "Owner",
        edit = owner || access === "Edit",
        guest = scenario === "guest";
      for (const route of [
        "overview",
        "site-members",
        "site-settings",
        "site-delete",
        "invite",
        "run-review",
        "dataset-details",
        "billing",
        "notifications",
      ]) {
        await load("O", scenario, route);
        const key = scenario + " / " + route;
        if (guest) {
          await check(
            key,
            "signed-out, no account or workspace content",
            (s) =>
              s.hash === "#signed-out" && s.title === "Signed out" && !s.messages.length && !/Retail QA|DS-1048/.test(s.body),
          );
        } else if (route === "billing") {
          await check(key, billing ? "organization billing" : "billing unavailable", (s) =>
            billing
              ? s.title === "Billing" && s.body.includes("Current Owner")
              : s.title === "Billing unavailable" && !s.body.includes("Billing plan"),
          );
        } else if (route === "notifications") {
          await check(
            key,
            access ? "security, support and generation" : "only account-level messages",
            (s) => s.messages.join(",") === (access ? "security,support,generation" : "security,support"),
          );
        } else if (!access) {
          await check(
            key,
            "site unavailable, no details or open dialog",
            (s) => s.hash === "#access-lost" && s.title === "Site unavailable" && !s.dialog && !/Retail QA|DS-1048/.test(s.body),
          );
        } else if (route === "overview") {
          await check(
            key,
            access + " scope and create/invite only for editors and owners",
            (s) =>
              s.title === "Retail QA" &&
              s.body.includes(access) &&
              ["Create configuration", "Invite members"].every((x) => s.enabled.includes(x) === edit),
          );
        } else if (route === "site-members") {
          await check(key, edit ? "directory, only owner may remove" : "denial without member list", (s) =>
            edit
              ? s.title === "Members" && s.enabled.includes("Invite members") && s.enabled.includes("Remove") === owner
              : s.body.includes("Member management unavailable") &&
                !s.body.includes("Jordan Lee") &&
                !s.enabled.includes("Invite members"),
          );
        } else if (route === "site-settings" || route === "site-delete") {
          await check(
            key,
            owner ? "owner settings with explicit delete confirmation on delete route" : "safe denial and Return to overview",
            (s) =>
              owner
                ? s.enabled.includes("delete-site") && !!s.dialog === (route === "site-delete")
                : !s.dialog && !s.enabled.includes("delete-site") && s.enabled.includes("Return to overview"),
          );
          if (!owner) {
            await click("#app [data-destination=overview]");
            await check(
              key + " return",
              "current site overview",
              (s) => s.hash === "#site/ST-004821/overview" && s.title === "Retail QA",
            );
          }
        } else if (route === "invite") {
          await check(key, edit ? "invite editor" : "no creation, return to overview", (s) =>
            edit
              ? s.title === "Invite members" && s.enabled.includes("Create link")
              : s.title === "Retail QA" && !s.enabled.includes("Create link"),
          );
        } else if (route === "run-review") {
          await check(
            key,
            "Generate disabled before approval, approval available only to edit/owner",
            (s) => s.disabled.includes("wb-start-run") && (edit ? s.enabled : s.disabled).includes("wb-run-approve"),
          );
          if (edit) {
            await click("#wb-run-approve");
            await check(key + " approve", "approved request permits Generate", (s) => s.enabled.includes("wb-start-run"));
          }
        } else {
          await check(
            key,
            edit ? "edit, retrieve and preview" : "no delete, retrieve or preview entitlement",
            (s) =>
              s.title === "Dataset details" &&
              ["wb-delete-dataset", "wb-preview-rows", "wb-download"].every((x) => (edit ? s.enabled : s.disabled).includes(x)),
          );
        }
      }
    }
    await load("O", "read&role=admin", "states");
    await check(
      "V9-10 index",
      "registry remains available",
      (s) => s.hash === "#states" && s.title === "Organization Sites and account",
    );
    for (const t of ["I", "O"]) {
      await load(t, "", "closure-review");
      await check(
        t + " V9-11",
        "verify identity before closure review",
        (s) =>
          s.title === "Close account" &&
          /verify your identity/i.test(s.body) &&
          !/review account closure|type delete|permanently close account/i.test(s.body) &&
          !s.enabled.some((label) => /permanently close/i.test(label)),
      );
      await load(t, "base", t === "I" ? "logout" : "account-logout");
      await click(t === "I" ? "#acct-logout-confirm" : "#signout");
      for (const page of [
        "notifications",
        "billing",
        t === "I" ? "profile" : "account-profile",
        "help-detail",
        "help-requests",
        "help-reply",
      ]) {
        await go(page);
        const expected = page.startsWith("help") ? "#help-find" : t === "I" ? "#login" : "#signed-out";
        await check(
          t + " after sign out / " + page,
          expected + " without private content",
          (s) => s.hash === expected && !s.messages.length && !/SR-K7M4Q|DS-1048|Alex Morgan/.test(s.body),
        );
      }
      const individual = t === "I",
        filter = individual ? "#acct-notification-filter" : "#notification-filter";
      await load(t, "base", "notifications");
      await p.selectOption(filter, "Unread");
      await check(
        t + " unread filter",
        "only unread entries",
        (s) => s.messages.join(",") === (individual ? "n1,n2" : "security,support,generation"),
      );
      await click(individual ? "#acct-mark-all" : "#mark-all");
      await check(
        t + " mark all",
        "empty unread list and disabled bulk action",
        (s) => s.unread === "0 unread" && !s.messages.length && s.disabled.includes(individual ? "acct-mark-all" : "mark-all"),
      );
      await p.selectOption(filter, "All");
      await check(t + " all filter", "three retained messages", (s) => s.messages.length === 3 && s.unread === "0 unread");
      await load(t, "base", individual ? "notification-preferences" : "notifications-preferences");
      await click("[data-pref=generation]");
      await click(individual ? "#acct-pref-save" : "#save-prefs");
      await go("notifications");
      await check(
        t + " generation opt-out",
        "remove only generation",
        (s) => s.messages.join(",") === (individual ? "n2,n3" : "security,support"),
      );
      await load(t, individual ? "notifications-active" : "active-run", "notifications");
      const before = await snap();
      await click(individual ? "[data-open-msg=n1]" : "[data-open=generation]");
      await check(
        t + " held while running",
        "no navigation or read-state change, run notice",
        (s) => s.hash === "#notifications" && s.unread === before.unread && /run/.test(s.notice),
      );
    }
    for (const n of ["n1", "n2", "n3"]) {
      await load("I", "notifications-revoked", "notifications");
      await click("[data-open-msg=" + n + "]");
      await check(
        "I revoked open " + n,
        "selected update removed on open, count recalculated, access notice",
        (s) =>
          s.hash === "#notifications" &&
          s.messages.length === 2 &&
          !s.messages.includes(n) &&
          s.unread === (n === "n3" ? "2 unread" : "1 unread") &&
          s.notice.includes("no longer available"),
      );
      await go("account");
      await go("notifications");
      await check(
        "I revoked revisit " + n,
        "removed update remains absent",
        (s) => s.messages.length === 2 && !s.messages.includes(n),
      );
    }
    await load("I", "notifications-error", "notifications");
    await click("#acct-notify-retry");
    await check("I retry", "three updates after recovery", (s) => s.messages.length === 3);
    await load("I", "notifications-loading", "notifications");
    await p.waitForSelector("[data-open-msg]");
    await check("I loading", "three updates after loading", (s) => s.messages.length === 3);
    await load("O", "notifications-revoked", "notifications");
    await check(
      "O revoked",
      "only account updates and explicit removal notice",
      (s) =>
        s.messages.join(",") === "security,support" &&
        s.unread === "2 unread" &&
        s.body.includes("Site update was removed") &&
        !s.body.includes("Generation completed"),
    );
    await load("O", "base", "dataset-details");
    await click("#wb-preview-rows");
    await click("details.review-controls summary");
    await click("#wb-revoke");
    await check(
      "O loss during preview",
      "no retained dataset or preview after loss",
      (s) => s.hash === "#access-lost" && !/DS-1048|ORDER_ID/.test(s.body),
    );
    await go("notifications");
    await check("O loss then notification list", "scoped item excluded", (s) => s.messages.join(",") === "security,support");
    await go("dataset-details");
    await check("O loss then prior route", "no stale dataset", (s) => s.hash === "#access-lost" && !s.body.includes("DS-1048"));
    await load("O", "edit&role=member", "overview");
    await click("details.review-controls summary");
    await click("#downgrade");
    await go("dataset-details");
    await check("O downgrade to Read", "retrieval, preview and delete disabled", (s) =>
      ["wb-delete-dataset", "wb-preview-rows", "wb-download"].every((x) => s.disabled.includes(x)),
    );
    await load("O", "revoked-billing", "billing");
    await check(
      "O billing revoked",
      "billing unavailable",
      (s) => s.title === "Billing unavailable" && !s.body.includes("Billing plan"),
    );
    for (const scenario of [
      "invite-wrong",
      "invite-not-member",
      "invite-expired",
      "invite-revoked",
      "invite-used",
      "invite-inviter-revoked",
      "invite-changed",
      "invite-deleted",
    ]) {
      await load("O", scenario, "site-invite");
      await check(
        scenario,
        "generic denial with no site name or acceptance option",
        (s) => s.title === "Site invitation unavailable" && !/Retail QA|Accept invitation|Join Site/.test(s.body),
      );
    }
    for (const scenario of ["guest", "invite-signin"]) {
      await load("O", scenario, "site-invite");
      const owner = p.locator('a[href*="role=owner"]:visible').first(),
        ownerLink = (await owner.count()) > 0;
      const before = await snap(),
        shell = await p.locator("body").innerText();
      let destination = null;
      if (ownerLink) {
        await owner.click();
        await p.waitForSelector("h1");
        destination = {
          file: path.basename(new URL(p.url()).pathname),
          query: new URL(p.url()).search,
          hash: new URL(p.url()).hash,
          heading: await p.locator("h1").first().innerText(),
        };
      }
      const ownerLabel = shell.includes("ORG-N5M8") && shell.includes("Owner");
      const mismatch =
        scenario === "invite-signin" &&
        ownerLabel &&
        destination?.query === "?role=owner" &&
        destination.hash === "#members" &&
        destination.heading === "Members";
      note(
        "O " + scenario + " identity",
        source,
        "sign-in prompt, no Owner identity or link",
        { title: before.title, ownerLabel, destination },
        before.title === "Continue to your Site invitation" && !ownerLabel && !ownerLink,
        mismatch ? "QA-02" : undefined,
      );
    }
  } finally {
    await browser.close();
  }
  const summary = {
    checks: rows.length,
    pass: rows.filter((r) => r.result === "pass").length,
    known: rows.filter((r) => r.result.startsWith("known")).map((r) => r.id),
    failures: rows.filter((r) => r.result === "fail").map((r) => r.id),
    errors,
  };
  fs.writeFileSync(
    path.join(dir, "access.json"),
    JSON.stringify({ browser: browser.version(), viewport: [1440, 900], summary, rows }, null, 2) + "\n",
  );
  console.log(summary);
  if (errors.length || summary.failures.length || summary.known.length) process.exitCode = 1;
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 2;
});
