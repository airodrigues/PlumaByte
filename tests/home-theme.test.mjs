import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

for (const folder of ["website/dist", "experiments/home"]) {
  describe(folder, () => checkTheme(folder));
}

function checkTheme(folder) {
  const darkTheme = "Petrol";
  const html = readFileSync(new URL("../" + folder + "/index.html", import.meta.url), "utf8");
  const script = html.match(/<body[^>]*>\s*<script>([\s\S]*?)<\/script>/)[1];
  function openPage(dark, data = new Map()) {
    const device = { matches: dark, addEventListener(event, fn) { this[event] = fn; } };
    const button = { setAttribute() {} }, reset = {}, dataset = {};
    const localStorage = {
      getItem: key => data.get(key),
      setItem: (key, value) => data.set(key, value),
      removeItem: key => data.delete(key),
    };
    const connect = runInNewContext(script + "\nconnectTheme", {
      document: { body: { dataset } }, localStorage,
      matchMedia(query) {
        assert.equal(query, "(prefers-color-scheme: dark)");
        return device;
      },
    });
    const initial = dataset.theme;
    connect(button, reset, () => {});
    return { initial, device, button, reset, dataset };
  }

  test("Acompanha o sistema sem gravar uma preferência automática", () => {
    const data = new Map();
    const page = openPage(false, data);
    assert.equal(page.initial, "Cream");
    assert.equal(openPage(true).initial, darkTheme);
    page.device.matches = true;
    page.device.change();
    assert.equal(page.dataset.theme, darkTheme);
    assert.equal(data.size, 0);
  });

  test("A escolha manual prevalece até voltar ao modo automático", () => {
    for (const dark of [true, false]) {
      const data = new Map();
      openPage(dark, data).button.onclick();
      const page = openPage(dark, data);
      assert.equal(page.initial, dark ? "Cream" : darkTheme);
      page.device.change();
      assert.equal(page.dataset.theme, page.initial);
      assert.equal(page.reset.hidden, false);
      page.reset.onclick();
      assert.equal(page.dataset.theme, dark ? darkTheme : "Cream");
      assert.equal(openPage(dark, data).reset.hidden, true);
    }
  });

  test("A preferência antiga por Silver abre em Petrol", () => {
    const key = folder === "experiments/home" ? "plumabyte.home.theme" : "plumabyte.theme";
    const page = openPage(false, new Map([[key, "Silver"]]));
    assert.equal(page.initial, "Petrol");
    page.reset.onclick();
    assert.equal(page.dataset.theme, "Cream");
  });

  test("Sem armazenamento, permite alternar na página atual", () => {
    const page = openPage(true, null);
    page.button.onclick();
    assert.equal(page.dataset.theme, "Cream");
  });
}
