// Chrome native accessibility tree, plus keyboard checks for transient layers.
const fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const dir = "03_design/evidence/040-validation";
(async () => {
  const b = await require("playwright").chromium.launch({ channel: "chrome" });
  try {
    await Promise.all(
      ["I", "O"].map(async (t) => {
        const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
        const url = pathToFileURL(
          "03_design/prototypes/P-" + t + ".8.html",
        ).href;
        const c = await p.context().newCDPSession(p);
        await c.send("Accessibility.enable");
        await p.goto(url + "#states");
        const links = await p.evaluate(() =>
          [...document.links]
            .filter((a) => a.search.includes("scenario="))
            .map((a) => a.href),
        );
        const out = {};
        for (const [i, href] of links.entries()) {
          await p.goto(href);
          await p.evaluate(() => document.fonts.ready);
          const { nodes } = await c.send("Accessibility.getFullAXTree");
          const tree = nodes
            .filter((n) => !n.ignored)
            .map((n) => [
              n.role.value,
              n.name?.value || "",
              Object.fromEntries(
                n.properties
                  .filter((k) =>
                    [
                      "checked",
                      "expanded",
                      "disabled",
                      "required",
                      "invalid",
                      "selected",
                      "level",
                      "modal",
                      "live",
                      "focused",
                    ].includes(k.name),
                  )
                  .map((k) => [k.name, k.value.value]),
              ),
            ]);
          const row = (out[t + i] = { tree });
          if (t === "I" && [28, 30, 33, 34, 38].includes(i))
            row.symbols = await p
              .locator("#a-microsoft > span, span > i")
              .evaluateAll((es) =>
                es.map((e) => [
                  e.outerHTML,
                  getComputedStyle(e).color,
                  getComputedStyle(e).backgroundColor,
                  e.parentElement.innerText,
                ]),
              );
          const trigger = t === "O" && i === 2 ? "switch-stop" : "profile";
          if (
            (await p.locator("#" + trigger).isVisible()) &&
            !(await p.locator("dialog[open]").count())
          ) {
            const active = () => p.evaluate(() => document.activeElement.id);
            for (let k = 0; k < 40 && (await active()) !== trigger; k++)
              await p.keyboard.press("Tab");
            if ((await active()) === trigger) {
              await p.keyboard.press("Enter");
              const open = () =>
                p.evaluate(
                  () =>
                    document.querySelector("dialog[open],:popover-open")?.id,
                );
              const layer = await open(),
                initial = await active();
              await p.keyboard.press("Tab");
              const inside = await p.evaluate(
                () =>
                  !!document.activeElement.closest(
                    "dialog[open],:popover-open",
                  ),
              );
              await p.keyboard.press("Escape");
              row.keyboard = {
                trigger,
                layer,
                initial,
                inside,
                closed: !(await open()),
                restored: (await active()) === trigger,
              };
            } else row.keyboard = { trigger, unreachable: true };
          }
        }
        fs.writeFileSync(
          dir + "/" + t + "-AX.json",
          JSON.stringify(out, null, 1),
        );
      }),
    );
  } finally {
    await b.close();
  }
})();
