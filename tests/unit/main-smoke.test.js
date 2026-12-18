import test from "node:test";
import assert from "node:assert/strict";

test("main.js : alias SAE, hook ready, réglages", async () => {
  const once = {}, mod = {}, called = [], settings = {}, hooks = [];
  globalThis.Hooks = { once: (n, f) => (once[n] = f), on: (n) => hooks.push(n), callAll: (n) => called.push(n) };
  globalThis.ui = { notifications: { warn() {} } };
  globalThis.game = {
    users: {}, user: { isGM: false },
    settings: { register: (_id, k, d) => (settings[k] = d), get: () => "" },
    modules: { get: (id) => (id === "swade-arnoks-etu" ? mod : null) }
  };
  await import("../../scripts/main.js");
  once.init(); once.ready();
  assert.equal(globalThis.SAE, mod.api);
  assert.deepEqual(called, ["swade-arnoks-etu.ready"]);
  assert.equal(settings.expanded.scope, "client");
  for (const h of ["updateActor", "renderApplicationV2", "renderActorSheetV2"]) assert.ok(hooks.includes(h), h);
});
