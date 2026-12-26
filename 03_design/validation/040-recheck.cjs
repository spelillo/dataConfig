// Native picker and same-prefix select follow-up for the three keydown-only cases.
const fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const dir = "03_design/evidence/040-validation";
(async () => {
  const b = await require("playwright").chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const states = JSON.parse(fs.readFileSync(dir + "/O.json"));
    const results = {};
    for (const [i, selector] of [
      [48, "main select[name=destination]"],
      [64, "#wb-file"],
      [72, "#wb-cardinality"],
    ]) {
      await p.goto(
        pathToFileURL("03_design/prototypes/P-O.8.html").href +
          states[i].entry[0],
      );
      const e = p.locator(selector).first();
      await e.focus();
      if (i === 64) {
        const chooser = p.waitForEvent("filechooser", { timeout: 2000 });
        await p.keyboard.press("Enter");
        results.O64 = {
          fileChooser: (await chooser).isMultiple() ? "multiple" : "single",
        };
      } else {
        const options = await e.evaluate((e) =>
          [...e.options].map((o) => [o.text, o.disabled]),
        );
        const values = [await e.inputValue()];
        for (const key of ["o", "o", "End", "Enter"]) {
          await p.keyboard.press(key);
          values.push(await e.inputValue());
        }
        results["O" + i] = { options, values };
      }
    }
    console.log(results);
    fs.writeFileSync(dir + "/recheck.json", JSON.stringify(results, null, 1));
  } finally {
    await b.close();
  }
})();
