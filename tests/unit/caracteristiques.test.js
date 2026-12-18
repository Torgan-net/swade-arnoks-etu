import test from "node:test";
import assert from "node:assert/strict";
import { installStubs } from "../helpers/foundry-stubs.js";
import { examinerMonde, completerMonde, examinerFiche, CHAMPS } from "../../scripts/rules/caracteristiques.js";
import { verifierCaracteristiques } from "../../scripts/services/caracteristiques.js";

const COMPLET = {
  actor: { studyfield: { dtype: "String" }, scholarship: { dtype: "Number" }, "etu-extracurricular": { dtype: "String" }, teacher: { dtype: "String" }, chi: { dtype: "Number" } },
  item: { battery: { dtype: "Selection" } }
};

test("monde complet : rien à créer", () => {
  assert.deepEqual(examinerMonde(COMPLET), { manquants: [], incompatibles: [] });
});

test("monde vide : cinq champs manquants ; complétion sans toucher au reste", () => {
  const { manquants } = examinerMonde(undefined);
  assert.deepEqual(manquants.map((m) => m.cle), ["studyfield", "scholarship", "etu-extracurricular", "teacher", "battery"]);
  const res = completerMonde({ actor: { chi: { dtype: "Number" } }, autre: 1 }, manquants);
  assert.ok(res.actor.chi && res.actor.scholarship && res.item.battery);
  assert.equal(res.autre, 1);
  assert.deepEqual(res.actor.scholarship, { label: "Bonus d'études", dtype: "Number", hasMaxValue: false });
  assert.deepEqual(res.item.battery, { label: "Batterie", dtype: "Selection", hasMaxValue: false, optionString: "Bonne;Faible;Vide" });
});

test("mauvais type : signalé, pas recréé", () => {
  const r = examinerMonde({ ...COMPLET, actor: { ...COMPLET.actor, scholarship: { dtype: "String" } } });
  assert.equal(r.manquants.length, 0);
  assert.match(r.incompatibles[0], /scholarship.*Number/);
});

test("fiche : seuls les champs absents sont ajoutés", () => {
  const r = examinerFiche("actor", { scholarship: { value: 3 } });
  assert.deepEqual(Object.keys(r.changes), ["system.additionalStats.studyfield", "system.additionalStats.etu-extracurricular", "system.additionalStats.teacher"]);
  assert.equal(r.changes["system.additionalStats.etu-extracurricular"].dtype, "String");
  assert.equal(examinerFiche("actor", { studyfield: {}, scholarship: {}, "etu-extracurricular": {}, teacher: {} }), null);
  assert.equal(examinerFiche("actor", undefined).changes["system.additionalStats.scholarship"].value, CHAMPS.actor.scholarship.valeur);
});

function setup(fields, actors, confirme = true) {
  const log = installStubs();
  const saved = [];
  game.users = Object.assign([], { activeGM: { isSelf: true } });
  game.actors = actors;
  game.settings = { get: () => fields, set: async (...a) => saved.push(a) };
  globalThis.foundry = { utils: { deepClone: (o) => structuredClone(o) }, applications: { api: { DialogV2: { confirm: async () => confirme } } } };
  return { log, saved };
}
const pj = (id, stats) => ({ id, name: id, type: "character", hasPlayerOwner: true, system: { additionalStats: stats } });

test("service : crée les champs du monde puis complète les fiches", async () => {
  const { log, saved } = setup({ actor: { chi: { dtype: "Number" } } }, [pj("A", {}), pj("B", { studyfield: {}, scholarship: {}, "etu-extracurricular": {}, teacher: {} })]);
  await verifierCaracteristiques();
  assert.equal(saved.length, 1);
  assert.deepEqual(Object.keys(saved[0][2].actor).sort(), ["chi", "etu-extracurricular", "scholarship", "studyfield", "teacher"]);
  assert.deepEqual(log.updates.map((u) => u._id), ["A"]);
});

test("service : refus du MJ, rien d'écrit", async () => {
  const { log, saved } = setup({}, [pj("A", {})], false);
  assert.equal(await verifierCaracteristiques(), false);
  assert.equal(saved.length + log.updates.length, 0);
});

test("service : tout en place, silencieux", async () => {
  const { log, saved } = setup(COMPLET, [pj("A", { studyfield: {}, scholarship: {}, "etu-extracurricular": {}, teacher: {} })]);
  await verifierCaracteristiques({ quiet: true });
  assert.equal(saved.length + log.updates.length + log.info.length + log.warn.length, 0);
});
