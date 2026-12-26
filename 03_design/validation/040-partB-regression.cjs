// Session 040 Part B — V9-04 comprehensive browser regression sweep.
// Run from repository root with playwright available to Node, e.g.:
//   NODE_PATH=<playwright node_modules> node 03_design/validation/040-partB-regression.cjs
// Read-only against V8 prototypes. Writes evidence JSON, never mutates prototypes.
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const crypto = require("node:crypto");
const cp = require("node:child_process");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..", "..");
const outDir = path.join(root, "03_design", "evidence", "040-partB");
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  html: "text/html",
  js: "text/javascript",
  css: "text/css",
  svg: "image/svg+xml",
  png: "image/png",
};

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
    const ext = file.split(".").pop();
    const type = MIME[ext];
    if (!type || !rel.startsWith(path.join("03_design") + path.sep)) {
      res.writeHead(204);
      return res.end();
    }
    res.setHeader("content-type", type + "; charset=utf-8");
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function sourceChecks() {
  const files = [
    "03_design/prototypes/P-I.8.html",
    "03_design/prototypes/P-I.8-account.js",
    "03_design/prototypes/P-I.8-help.js",
    "03_design/prototypes/P-O.8.html",
    "03_design/prototypes/P-O.8-workbench.js",
  ];
  const baseline = "259335d";
  const rows = files.map((rel) => {
    let baselineHash = null;
    try {
      baselineHash = cp.execFileSync("git", ["show", baseline + ":" + rel], { cwd: root, encoding: "utf8" }).toString();
      baselineHash = crypto.createHash("sha256").update(baselineHash).digest("hex");
    } catch {}
    const current = sha256(path.join(root, rel));
    return { file: rel, current, baselineHash, unchanged: baselineHash === current };
  });
  const validators = {};
  for (const name of ["validate-039.js", "validate-039-part2.js"]) {
    const out = cp.execFileSync(process.execPath, [path.join("03_design", "validation", name)], {
      cwd: root,
      encoding: "utf8",
    });
    const m = out.match(/SUMMARY:\s*(\d+)\s*passed,\s*(\d+)\s*failed/);
    validators[name] = {
      passed: m ? Number(m[1]) : null,
      failed: m ? Number(m[2]) : null,
      summary: (out.trim().split("\n").pop() || "").trim(),
    };
  }
  return { baseline, files: rows, validators };
}

async function inspect(page, url, entryHref, label) {
  const errors = [];
  const onErr = (e) => errors.push("pageerror: " + e.message);
  const onConsole = (m) => {
    if (m.type() === "error") errors.push("console: " + m.text());
  };
  page.on("pageerror", onErr);
  page.on("console", onConsole);
  await page.goto(url, { waitUntil: "load", timeout: 10000 });
  let actual,
    meta = {};
  try {
    await page.waitForSelector("h1", { timeout: 2500 });
  } catch {}
  actual = await page.evaluate(() => location.search + location.hash);
  meta = await page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
    const dupe = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const main = document.querySelector("main");
    const open = document.querySelector("dialog[open]");
    const scope = open || main || document;
    const controls = [...scope.querySelectorAll("a[href],button,input,textarea,select,summary")].filter(
      (e) => e.checkVisibility({ visibilityProperty: true }) && e.getClientRects().length && !e.matches(":disabled"),
    );
    return {
      heading: (document.querySelector("h1") || {}).innerText || "",
      title: document.title,
      region: open ? "dialog" : main && main.children.length ? "main" : "empty",
      mainTextLength: main ? main.innerText.trim().length : 0,
      duplicateIds: dupe,
      controls: controls.length,
      lang: document.documentElement.lang,
      skipLinks: document.querySelectorAll(".skip").length,
      railNavLinks: document.querySelectorAll("#rail nav a, #rail nav button").length,
      hasProfileTrigger: !!document.getElementById("profile"),
      hasSheet: !!document.getElementById("sheet"),
      hasFeedback: !!document.getElementById("feedback"),
    };
  });
  page.off("pageerror", onErr);
  page.off("console", onConsole);
  return { label, entryHref, actual, errors, ...meta };
}

(async () => {
  const server = await startServer();
  const baseUrl = `http://127.0.0.1:${server.address().port}/03_design/prototypes/`;
  const browser = await chromium.launch({ channel: "chrome" });
  const result = {
    generatedAt: new Date().toISOString(),
    browser: browser.version(),
    playwright: require("playwright/package.json").version,
    source: sourceChecks(),
    prototypes: {},
  };
  try {
    for (const t of ["I", "O"]) {
      const protoUrl = baseUrl + `P-${t}.8.html`;
      const registryPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await registryPage.goto(protoUrl + "#states", { waitUntil: "load" });
      const registry = await registryPage.evaluate(() => ({
        heading: document.querySelector("h1")?.innerText || "",
        groups: document.querySelectorAll("#app .state-groups > section").length,
        links: [...document.querySelectorAll("#app .state-groups a")].map((a) => ({
          label: a.textContent.trim(),
          href: a.getAttribute("href"),
          count: document.querySelectorAll("#app .state-groups > section").length,
        })),
      }));
      await registryPage.close();

      const entries = registry.links;
      const rows = [];
      let next = 0;
      await Promise.all(
        Array.from({ length: 4 }, async () => {
          const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
          while (next < entries.length) {
            const i = next++;
            const e = entries[i];
            const target = new URL(e.href, protoUrl).href;
            rows[i] = await inspect(page, target, e.href, e.label);
          }
          await page.close();
        }),
      );
      const baselineRows = JSON.parse(fs.readFileSync(path.join(outDir, "..", "040-validation", t + ".json"), "utf8"));
      const inventoryMatches =
        rows.length === (t === "I" ? 94 : 148) &&
        rows.length === baselineRows.length &&
        rows.every(
          (r, i) =>
            new URL(r.entryHref, protoUrl).href === new URL(baselineRows[i].entry[0], protoUrl).href &&
            r.heading === baselineRows[i].heading,
        );
      const failures = rows.filter(
        (r) =>
          r.errors.length ||
          r.duplicateIds.length ||
          !r.heading ||
          r.region === "empty" ||
          r.actual !== new URL(new URL(r.entryHref, protoUrl).href).search + new URL(new URL(r.entryHref, protoUrl).href).hash,
      );
      result.prototypes[t] = {
        registry: {
          heading: registry.heading,
          groups: registry.groups,
          links: entries.length,
        },
        inventoryMatches,
        statesRendered: rows.length,
        headingsPresent: rows.filter((r) => !!r.heading).length,
        emptyRegions: rows.filter((r) => r.region === "empty").length,
        urlMismatches: rows
          .filter((r) => {
            const u = new URL(new URL(r.entryHref, protoUrl).href);
            return r.actual !== u.search + u.hash;
          })
          .map((r) => ({ label: r.label, expected: r.entryHref, actual: r.actual })),
        consoleOrPageErrors: rows.reduce((n, r) => n + r.errors.length, 0),
        duplicateIdStates: rows.filter((r) => r.duplicateIds.length).length,
        shellPresent: {
          skip: rows.filter((r) => r.skipLinks >= 1).length,
          railNav: rows.filter((r) => r.railNavLinks >= 1).length,
          profile: rows.filter((r) => r.hasProfileTrigger).length,
          sheet: rows.filter((r) => r.hasSheet).length,
          feedback: rows.filter((r) => r.hasFeedback).length,
        },
        failures: failures.map((r) => ({
          label: r.label,
          href: r.entryHref,
          heading: r.heading,
          actual: r.actual,
          errors: r.errors,
          duplicateIds: r.duplicateIds,
        })),
        rows,
      };
    }
  } finally {
    await browser.close();
    server.close();
  }
  fs.writeFileSync(path.join(outDir, "regression.json"), JSON.stringify(result, null, 1));
  const summary = {
    sourceValidators: result.source.validators,
    baselineUnchanged: result.source.files.every((f) => f.unchanged),
    I: {
      states: result.prototypes.I.statesRendered,
      groups: result.prototypes.I.registry.groups,
      headings: result.prototypes.I.headingsPresent,
      errors: result.prototypes.I.consoleOrPageErrors,
      urlMismatches: result.prototypes.I.urlMismatches.length,
      duplicateIdStates: result.prototypes.I.duplicateIdStates,
      failures: result.prototypes.I.failures.length,
    },
    O: {
      states: result.prototypes.O.statesRendered,
      groups: result.prototypes.O.registry.groups,
      headings: result.prototypes.O.headingsPresent,
      errors: result.prototypes.O.consoleOrPageErrors,
      urlMismatches: result.prototypes.O.urlMismatches.length,
      duplicateIdStates: result.prototypes.O.duplicateIdStates,
      failures: result.prototypes.O.failures.length,
    },
  };
  if (
    !summary.baselineUnchanged ||
    Object.values(result.prototypes).some((r) => !r.inventoryMatches || r.failures.length) ||
    Object.values(result.source.validators).some((r) => r.failed)
  )
    process.exitCode = 1;
  console.log(JSON.stringify(summary, null, 2));
})();
