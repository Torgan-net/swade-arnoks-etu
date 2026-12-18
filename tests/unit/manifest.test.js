import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { MACROS } from "../../scripts/registry.js";
import { VERSION } from "../../scripts/constants.js";

const read = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), "utf8");
const m = JSON.parse(read("module.json"));
const REPO = "https://github.com/Torgan-net/swade-arnoks-etu";

test("manifeste : liens et version cohérents", () => {
  assert.equal(m.id, "swade-arnoks-etu");
  assert.equal(m.version, VERSION);
  assert.equal(m.url, REPO);
  assert.equal(m.manifest, `${REPO}/releases/latest/download/module.json`);
  assert.equal(m.download, `${REPO}/releases/download/v${m.version}/module.zip`);
});

test("fichiers référencés présents (scripts, styles, icônes)", () => {
  for (const f of [...m.esmodules, ...m.styles]) assert.ok(existsSync(new URL(`../../${f}`, import.meta.url)), f);
  for (const key of Object.keys(MACROS)) assert.ok(existsSync(new URL(`../../assets/icons/${key}.png`, import.meta.url)), key);
});

test("l'archive de release embarque styles et assets", () => {
  assert.match(read(".github/workflows/release.yml"), /zip -r module\.zip module\.json scripts styles assets /);
});
