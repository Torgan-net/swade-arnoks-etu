import test from "node:test";
import assert from "node:assert/strict";
import { installStubs } from "../helpers/foundry-stubs.js";

globalThis.Hooks = { on() {}, once() {}, callAll() {} };
const { migrateRelations } = await import("../../scripts/relations/relations.js");

function actor(name, flags) {
  const updates = [];
  return { name, flags, updates, update: async (u) => updates.push(u) };
}

test("recopie les flags de l'ancien module, sans écraser ni effacer", async () => {
  installStubs();
  globalThis.foundry = { utils: { deepClone: (o) => structuredClone(o) } };
  const a = actor("A", { "etu-relations": { contacts: { x: { level: 2 } } } });
  const b = actor("B", { "etu-relations": { contacts: {} }, "swade-arnoks-etu": { contacts: { y: {} } } });
  const c = actor("C", {});
  game.users = Object.assign([], { activeGM: { isSelf: true } });
  game.actors = [a, b, c];
  assert.equal(await migrateRelations(), 1);
  assert.deepEqual(a.updates, [{ "flags.swade-arnoks-etu": { contacts: { x: { level: 2 } } } }]);
  assert.equal(b.updates.length + c.updates.length, 0);
});

test("joueur ou MJ secondaire : rien", async () => {
  installStubs({ isGM: false });
  game.actors = [actor("A", { "etu-relations": { a: 1 } })];
  assert.equal(await migrateRelations(), 0);
});
