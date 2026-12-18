import test from "node:test";
import assert from "node:assert/strict";
import { installStubs } from "../helpers/foundry-stubs.js";
import { installMacros } from "../../scripts/services/installer.js";

const ID = "swade-arnoks-etu";

test("crée le dossier et les cinq macros avec appel et icône", async () => {
  const log = installStubs();
  await installMacros();
  assert.equal(log.createdFolders[0].name, "SWADE Arnok's ETU");
  assert.deepEqual(log.createdMacros.map((m) => m.flags[ID].key), ["activites", "allocation", "signal", "batterie", "examens"]);
  const m = log.createdMacros[0];
  assert.equal(m.command, `game.modules.get("${ID}")?.api.run("activites");`);
  assert.equal(m.img, `modules/${ID}/assets/icons/activites.png`);
});

test("macros MJ sans ownership ouvert, les autres Observateur", async () => {
  const log = installStubs();
  await installMacros();
  const by = (k) => log.createdMacros.find((m) => m.flags[ID].key === k);
  assert.deepEqual(by("examens").ownership, { default: 2 });
  assert.equal(by("signal").ownership, undefined);
});

test("déjà à jour : rien d'écrit", async () => {
  const log = installStubs();
  await installMacros();
  const again = installStubs({ macros: log.createdMacros.map((m, i) => ({ id: `M${i}`, ...m })) });
  await installMacros();
  assert.equal(again.createdMacros.length + again.updatedMacros.length, 0);
});
