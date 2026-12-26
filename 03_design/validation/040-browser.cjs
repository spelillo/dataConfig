// Run from repository root with playwright and axe-core available to Node.
const fs = require("node:fs"),
  { chromium } = require("playwright");
const dir = "03_design/evidence/040-validation";
const { resolve } = require("node:path");
fs.mkdirSync(dir + "/components", { recursive: true });
async function inspect(p, url, id, entry) {
  const errors = [];
  const err = (e) => errors.push(e.message),
    log = (m) => {
      if (m.type() === "error") errors.push(m.text());
    };
  p.on("pageerror", err).on("console", log);
  await p.goto(url + entry[0]);
  await p.evaluate(() => document.fonts.ready);
  const tree = await p.locator("body").ariaSnapshot();
  const meta = await p.evaluate(() => {
    const scope = document.querySelector("dialog[open]") || document;
    const visible = (e) =>
      e.checkVisibility({ visibilityProperty: true }) &&
      e.getClientRects().length;
    const controls = [
      ...scope.querySelectorAll(
        "a[href],button,input,textarea,select,summary,[tabindex],[contenteditable]",
      ),
    ].filter((e) => visible(e) && !e.matches(":disabled") && e.tabIndex >= 0);
    window.audit040 = controls;
    const types = {};
    for (const e of document.querySelectorAll("body *"))
      if (
        visible(e) &&
        [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
      ) {
        const s = getComputedStyle(e),
          k = [
            s.fontSize,
            s.fontWeight,
            s.lineHeight,
            s.fontFamily.split(",")[0],
          ].join(" ");
        types[k] = (types[k] || 0) + 1;
      }
    return {
      heading: document.querySelector("h1")?.innerText,
      types,
      controls: controls.map((e) =>
        [
          e.localName,
          e.id,
          e.getAttribute("aria-label") ||
            e.innerText ||
            e.labels?.[0]?.innerText ||
            e.placeholder ||
            e.title ||
            "",
        ]
          .join(" ")
          .trim(),
      ),
      width: document.documentElement.scrollWidth,
    };
  });
  const component = p.locator("dialog[open],main").filter({ visible: true });
  const target = (await p.locator("dialog[open]").count())
    ? p.locator("dialog[open]").first()
    : component.first();
  if (await target.count())
    await target.screenshot({
      path: dir + "/components/" + id + ".png",
      timeout: 4000,
    });
  await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const axe = await p.evaluate(async () => {
    const r = await window.axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    });
    const compact = (a) =>
      a.map((x) => [
        x.id,
        x.nodes.map((n) => [n.target.join(" "), n.failureSummary]),
      ]);
    const contrast =
      r.passes.find((x) => x.id === "color-contrast")?.nodes || [];
    return {
      violations: compact(r.violations),
      incomplete: compact(r.incomplete),
      contrastPass: contrast.length,
      pairs: [
        ...new Set(
          contrast.flatMap((n) => n.any.map((a) => JSON.stringify(a.data))),
        ),
      ].map((s) => JSON.parse(s)),
    };
  });
  const focus = () =>
    p.evaluate(() => {
      const e = document.activeElement,
        s = getComputedStyle(e);
      return [
        window.audit040.indexOf(e),
        e.tagName,
        e.id,
        s.outlineStyle + " " + s.outlineWidth,
        s.boxShadow !== "none",
        e.matches(":focus-visible"),
      ];
    });
  const tabs = [await focus()],
    seen = new Set();
  for (let i = 0; i < meta.controls.length + 6; i++) {
    await p.keyboard.press("Tab");
    const row = await focus();
    tabs.push(row);
    if (row[0] >= 0) {
      if (seen.has(row[0])) break;
      seen.add(row[0]);
    }
  }
  await p.keyboard.press("Shift+Tab");
  const back = [await focus()];
  for (let i = 1; i < meta.controls.length + 3; i++) {
    await p.keyboard.press("Shift+Tab");
    back.push(await focus());
  }
  const widths = {};
  for (const width of [320, 375, 414, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    widths[width] = await p.evaluate(
      () => document.documentElement.scrollWidth,
    );
  }
  const missing = meta.controls.map((_, i) => i).filter((i) => !seen.has(i));
  p.off("pageerror", err).off("console", log);
  return {
    id,
    entry,
    actual: new URL(p.url()).search + new URL(p.url()).hash,
    errors,
    ...meta,
    tree,
    axe,
    tabs,
    back,
    widths,
    missing,
  };
}
(async () => {
  const server = require("node:http").createServer((req, res) => {
    const file = resolve(
      "03_design",
      "." + new URL(req.url, "http://localhost").pathname,
    );
    const mime = {
      html: "text/html",
      js: "text/javascript",
      css: "text/css",
      svg: "image/svg+xml",
      png: "image/png",
    };
    const type = mime[file.split(".").pop()];
    if (
      !type ||
      !file.startsWith(resolve("03_design") + "/") ||
      !fs.existsSync(file)
    ) {
      res.writeHead(204);
      res.end();
      return;
    }
    res.setHeader("content-type", type + "; charset=utf-8");
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const b = await chromium.launch({ channel: "chrome" });
  try {
    console.log(
      b.version(),
      require("axe-core").version,
      require("playwright/package.json").version,
    );
    await Promise.all(
      ["I", "O"].map(async (t) => {
        const url =
          "http://127.0.0.1:" +
          server.address().port +
          "/prototypes/P-" +
          t +
          ".8.html";
        const p = await b.newPage();
        await p.goto(url + "#states");
        const entries = await p.evaluate(() =>
          [...document.links]
            .filter((a) => a.search.includes("scenario="))
            .map((a) => [a.search + a.hash, a.innerText]),
        );
        await p.close();
        const rows = [];
        let next = 0;
        await Promise.all(
          Array.from({ length: 3 }, async () => {
            const page = await b.newPage({
              viewport: { width: 1440, height: 900 },
            });
            while (next < entries.length) {
              const i = next++;
              rows[i] = await inspect(page, url, t + i, entries[i]);
            }
          }),
        );
        fs.writeFileSync(
          dir + "/" + t + ".json",
          JSON.stringify(rows, null, 1),
        );
      }),
    );
  } finally {
    server.close();
    await b.close();
  }
})();
