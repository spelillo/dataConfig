// Replay activation from a fresh local fixture per target. No live network.
const fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const dir = "03_design/evidence/040-validation";
(async () => {
  const b = await require("playwright").chromium.launch({ channel: "chrome" });
  try {
    const jobs = [],
      out = {};
    for (const t of ["I", "O"]) {
      const url = pathToFileURL("03_design/prototypes/P-" + t + ".8.html").href;
      for (const r of JSON.parse(fs.readFileSync(dir + "/" + t + ".json"))) {
        out[r.id] = [];
        r.controls.forEach((name, i) =>
          jobs.push({ url: url + r.entry[0], id: r.id, i, name }),
        );
      }
    }
    let next = 0;
    await Promise.all(
      Array.from({ length: 6 }, async () => {
        const p = await b.newPage({
          viewport: { width: 1440, height: 900 },
          acceptDownloads: false,
        });
        await p.context().route(/^https?:/, (route) => route.abort());
        p.on("popup", (popup) => popup.close().catch(() => {}));
        p.on("dialog", (d) => d.accept().catch(() => {}));
        p.on("console", (m) => {
          if (m.text().startsWith("040-KEY:")) {
            const [id, i, event] = JSON.parse(m.text().slice(8));
            out[id][i].events.push(event);
          }
        });
        while (next < jobs.length) {
          const { url, id, i, name } = jobs[next++];
          const result = (out[id][i] = { events: [] });
          try {
            await p.goto("about:blank");
            await p.goto(url, { timeout: 5000 });
            const [key, label] = await p.evaluate(
              ([id, i]) => {
                const root = document.querySelector("dialog[open]") || document;
                const e = [
                  ...root.querySelectorAll(
                    "a[href],button,input,textarea,select,summary,[tabindex],[contenteditable]",
                  ),
                ].filter(
                  (e) =>
                    e.checkVisibility({ visibilityProperty: true }) &&
                    e.getClientRects().length &&
                    !e.matches(":disabled") &&
                    e.tabIndex >= 0,
                )[i];
                const label = [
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
                  .trim();
                e.focus();
                if (document.activeElement !== e) throw Error("focus failed");
                for (const event of [
                  "click",
                  "input",
                  "change",
                  "beforeinput",
                  "keydown",
                ])
                  window.addEventListener(
                    event,
                    (ev) => {
                      if (ev.composedPath().includes(e) && ev.isTrusted)
                        console.log(
                          "040-KEY:" + JSON.stringify([id, i, event]),
                        );
                    },
                    true,
                  );
                return [
                  e.matches("select")
                    ? Array.from(e.options)
                        .find(
                          (o) =>
                            !o.disabled &&
                            !o.selected &&
                            o.text[0] !== e.selectedOptions[0]?.text[0],
                        )
                        ?.text[0]?.toLowerCase() || "ArrowDown"
                    : e.matches("input[type=checkbox],input[type=radio]")
                      ? "Space"
                      : e.matches("input,textarea")
                        ? "1"
                        : "Enter",
                  label,
                ];
              },
              [id, i],
            );
            if (label !== name) throw Error("state changed: " + label);
            result.key = key;
            await p.keyboard.press(key);
            if (key === "ArrowDown") {
              await p.keyboard.press("ArrowUp");
              await p.keyboard.press("Enter");
            }
          } catch (e) {
            result.error = e.message.slice(0, 140);
          }
          if (next % 500 === 0) console.log(next);
        }
      }),
    );
    fs.writeFileSync(dir + "/keys.json", JSON.stringify(out, null, 1));
  } finally {
    await b.close();
  }
})();
