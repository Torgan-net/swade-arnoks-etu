import test from "node:test";
import assert from "node:assert/strict";
import { installStubs } from "../helpers/foundry-stubs.js";

globalThis.Hooks = { on() {}, once() {}, callAll() {} };
const { createApi } = await import("../../scripts/api.js");

test("run : clé inconnue signalée", async () => {
  const log = installStubs();
  await createApi().run("nimporte");
  assert.match(log.warn[0], /inconnue/);
});

test("signal, allocation, installer : réservés au MJ", async () => {
  const log = installStubs({ isGM: false });
  const api = createApi();
  await api.run("signal");
  await api.run("allocation");
  await api.installer();
  assert.equal(log.warn.length, 3);
  assert.match(log.warn[0], /réservé au MJ/);
});

test("list : les cinq macros ; API relations exposée", () => {
  const api = createApi();
  assert.equal(typeof api.verifier, "function");
  assert.deepEqual(api.list(), ["activites", "allocation", "signal", "batterie", "examens"]);
  assert.equal(typeof api.relations.getContacts, "function");
});
