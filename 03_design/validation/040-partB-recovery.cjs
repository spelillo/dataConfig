// Read-only browser checks against local, simulated V8 fixtures. Run with Playwright on NODE_PATH.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "evidence/040-partB/recovery.json");
const server = http.createServer((req, res) => {
  const uri = new URL(req.url, "http://localhost").pathname;
  const type = { html: "text/html", js: "text/javascript", css: "text/css", png: "image/png", svg: "image/svg+xml" }[
    uri.split(".").pop()
  ];
  if (!type || !/^\/(prototypes|wireframes)\/[\w.-]+$/.test(uri)) return res.writeHead(204).end();
  const file = path.join(root, uri);
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": type + "; charset=utf-8" });
  fs.createReadStream(file).pipe(res);
});
const cases = [];
function test(id, goal, run) {
  cases.push({ id, goal, run });
}
test("I25", "Keep the run through Help and return to progress", async (t) => {
  await t.button("Get help");
  await t.see("Return to progress");
  await t.click("#stop037");
  await t.button("Keep running");
  await t.see("Return to progress");
  await t.click('a[href="#active-run"]');
  await t.see("Generating rows");
});
test("I25", "Confirm cancellation without losing a support draft", async (t) => {
  await t.button("Get help");
  await t.button("Get support");
  const text = "Local fixture recovery review";
  await t.p.locator("textarea").fill(text);
  await t.click("#stop037");
  await t.click("#confirm037");
  await t.see("Generation cancelled");
  assert.equal(await t.p.locator("textarea").inputValue(), text);
  assert.equal(await t.p.locator(".run037").count(), 0);
});
test("I54", "Explicit stop and sign out reaches sign in", async (t) => {
  await t.see("A generation is still running");
  await t.button("Stop run and sign out");
  await t.see("Sign in to dataConfig");
});
test("I57", "Dismiss stop, then confirm it and reach gated closure review", async (t) => {
  await t.click("#acct-stop-run");
  await t.focus("#acct-stop-cancel");
  await t.click("#acct-stop-cancel");
  await t.see("Generation in progress");
  await t.click("#acct-stop-run");
  await t.click("#acct-stop-confirm");
  await t.see("Review account closure");
  await t.disabled("#acct-close-final");
});
test("I60", "Reconcile uncertain simulated closure before permitting another attempt", async (t) => {
  await t.disabled("#acct-close-final");
  await t.p.locator("#acct-delete-word").fill("DELETE");
  await t.click("#acct-close-final");
  await t.see("Check status");
  await t.disabled("#acct-close-final");
  await t.button("Check status");
  await t.see("Closure was not accepted");
  await t.disabled("#acct-close-final");
  assert.equal(await t.p.locator("#acct-delete-word").inputValue(), "");
});
for (const [id, expected] of [
  ["I3", "Current storage"],
  ["I23", "Continue Working"],
])
  test(id, "Retry failed inventory or usage load", async (t) => {
    await t.button("Retry");
    await t.see(expected);
  });
for (const [id, expected] of [
  ["I7", "More credits needed"],
  ["I12", "Generation paused"],
  ["I13", "Upload paused"],
])
  test(id, "Dismiss shortfall without leaving Usage", async (t) => {
    await t.see(expected);
    await t.button("Cancel");
    await t.noDialog();
    await t.see("Current storage");
  });
test("I77", "Check uncertain support request before retry", async (t) => {
  await t.see("confirm receipt");
  await t.button("Check status");
  await t.see("Support request received");
});
test("I83", "Check uncertain reply without another Send command", async (t) => {
  await t.button("Send reply");
  await t.see("Delivery is uncertain");
  await t.button("Check status");
  await t.see("In progress");
});
test("O2", "Keep run blocks switch, confirmed cancellation releases chooser", async (t) => {
  await t.click("#switch-stop");
  await t.focus("#keep-run");
  await t.click("#keep-run");
  await t.noDialog();
  await t.see("Return to run");
  await t.click("#switch-stop");
  await t.click("#confirm-stop");
  await t.p.waitForURL(/#organizations$/);
  await t.noDialog();
  await t.see("My organizations");
});
test("O105", "Sign-out requires explicit cancellation before leaving", async (t) => {
  await t.click("#signout");
  await t.focus("#keep-run");
  await t.click("#keep-run");
  await t.noDialog();
  await t.see("A generation is still running");
  await t.click("#signout");
  await t.click("#cancel-run");
  await t.p.waitForURL(/#signed-out$/);
  await t.p.getByRole("heading", { name: "Signed out", exact: true }).waitFor();
  await t.absent("A generation is still running");
});
test("O114", "Active run blocks closure until explicit stop", async (t) => {
  await t.click("#closure-stop");
  await t.focus("#keep-run");
  await t.click("#keep-run");
  await t.noDialog();
  await t.see("Active generation");
  await t.click("#closure-stop");
  await t.click("#cancel-run");
  await t.see("Type DELETE");
});
test("O85", "Return preserves progress, confirm cancellation ends delivery", async (t) => {
  await t.click("#wb-cancel");
  await t.focus("#wb-keep");
  await t.click("#wb-keep");
  await t.noDialog();
  await t.see("Complete Check-All");
  await t.click("#wb-cancel");
  await t.click("#wb-stop");
  await t.see("No partial delivery");
  await t.disabled("#wb-cancel");
  await t.absent("Download ZIP");
});
for (const [id, start] of [
  ["O86", "Review revised request"],
  ["O90", "Return to run settings"],
])
  test(id, "Review again without automatic run authorization", async (t) => {
    await t.button(start);
    await t.disabled("#wb-start-run");
    assert.equal(await t.p.locator("#wb-run-approve").isChecked(), false);
  });
test("O87", "Reconcile unknown status without starting another run", async (t) => {
  const run = await t.runID();
  await t.button("Check status");
  await t.see("Generating");
  assert.equal(await t.runID(), run);
});
for (const id of ["O88", "O89"])
  test(id, "Repair or retry on existing run, gate delivery on ZIP verification", async (t) => {
    const run = await t.runID();
    await t.absent("Download ZIP");
    if (id === "O88") {
      await t.button("Repair and recheck");
      await t.see("Repairing");
      await t.button("Complete Check-All");
      await t.button("Verify packaging");
    } else await t.button("Retry packaging");
    await t.see("Accept verified ZIP");
    await t.absent("Download ZIP");
    assert.equal(await t.runID(), run);
    await t.button("Accept verified ZIP");
    await t.see("Download ZIP");
    await t.see(run);
  });
async function exercise(browser, base, { id, goal, run }) {
  const entry = require(path.join(root, "evidence/040-validation", id[0] + ".json"))[Number(id.slice(1))];
  assert.equal(entry.id, id);
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  p.setDefaultTimeout(2600);
  const record = { id, goal, entry: entry.entry[0], steps: [], errors: [] };
  p.on("pageerror", (e) => record.errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") record.errors.push(m.text());
  });
  const snap = async (action) =>
    record.steps.push({
      action,
      ...(await p.evaluate(() => ({
        route: location.search + location.hash,
        heading: document.querySelector("h1")?.innerText,
        focus: document.activeElement.id || document.activeElement.tagName,
        dialog: document.querySelector("dialog[open]")?.innerText.replace(/\s+/g, " "),
        text: document.body.innerText.replace(/\s+/g, " ").slice(-1250),
        disabled: [...document.querySelectorAll("button:disabled")]
          .filter((b) => b.getClientRects().length)
          .map((b) => b.innerText),
      }))),
    });
  const t = {
    p,
    button: async (name) => {
      await p.getByRole("button", { name, exact: true }).click();
      await snap("Click " + name);
    },
    click: async (selector) => {
      await p.locator(selector).click();
      await snap("Click " + selector);
    },
    see: async (text) => {
      await p.waitForFunction((s) => document.body.innerText.toLowerCase().includes(s.toLowerCase()), text);
      await snap("Visible " + text);
    },
    absent: async (text) => assert(!(await p.locator("body").innerText()).includes(text)),
    disabled: async (selector) => {
      await p.locator(selector).waitFor();
      assert(await p.locator(selector).isDisabled());
      await snap("Disabled " + selector);
    },
    focus: async (selector) => assert(await p.locator(selector).evaluate((el) => el === document.activeElement)),
    noDialog: async () => p.locator("dialog[open]").waitFor({ state: "hidden" }),
    runID: async () => (await p.locator("#app").innerText()).match(/GEN-\d+/)[0],
  };
  try {
    await p.goto(base + "/prototypes/P-" + id[0] + ".8.html" + record.entry);
    await p.locator("h1").first().waitFor();
    await snap("Entry");
    await run(t);
    await snap("Exit");
    assert.deepEqual(record.errors, []);
    record.pass = true;
  } catch (e) {
    record.pass = false;
    record.reason = e.message;
    await snap("Failure");
  } finally {
    await p.close();
  }
  return record;
}
(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome" });
    const records = [];
    for (const scenario of cases) {
      const r = await exercise(browser, "http://127.0.0.1:" + server.address().port, scenario);
      records.push(r);
      console.log(r.id, r.pass ? "pass" : r.reason);
    }
    const passed = records.filter((r) => r.pass).length;
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(
      output,
      JSON.stringify(
        {
          chrome: browser.version(),
          playwright: require("playwright/package.json").version,
          viewport: "1440x900",
          transport: "loopback HTTP",
          passed,
          total: records.length,
          scope:
            "Isolated desktop V8 fixture transitions only. No backend, persistence, concurrent updates, real delivery, reload, network interruption or exhaustive navigation checks. Entry IDs reference the Part A manifest.",
          records,
        },
        null,
        2,
      ) + "\n",
    );
    if (passed !== records.length) process.exitCode = 1;
  } finally {
    await browser?.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
