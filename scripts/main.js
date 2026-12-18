import { ID, LEGACY_RELATIONS_ID, LEGACY_THEME_ID } from "./constants.js";
import { createApi } from "./api.js";
import { autoInstall } from "./services/auto-install.js";
import { initRelations, registerRelationsSettings, migrateRelations } from "./relations/relations.js";
import { verifierCaracteristiques } from "./services/caracteristiques.js";
import { initTheme } from "./theme/theme.js";

initRelations();
initTheme();

Hooks.once("init", () => {
  const api = createApi();
  game.modules.get(ID).api = api;
  globalThis.SAE = api;
  game.settings.register(ID, "installedVersion", { scope: "world", config: false, type: String, default: "" });
  registerRelationsSettings();
});

Hooks.once("ready", () => {
  autoInstall().catch((err) => console.error("SAE | installation automatique", err));
  // Un seul MJ vérifie les caractéristiques additionnelles SWADE (silencieux si tout est en place).
  if (game.user.isGM && game.users.activeGM?.isSelf) {
    verifierCaracteristiques({ quiet: true }).catch((err) => console.error("SAE | caractéristiques additionnelles", err));
  }
  migrateRelations().catch((err) => console.error("SAE | reprise des relations", err));
  // Les anciens modules posent les mêmes onglets et classes : un seul doit rester actif.
  if (game.user.isGM) {
    for (const old of [LEGACY_RELATIONS_ID, LEGACY_THEME_ID]) {
      if (game.modules.get(old)?.active) ui.notifications.warn(`SAE : le module « ${old} » est réuni dans SWADE Arnok's ETU ; désactivez-le.`, { permanent: true });
    }
  }
  Hooks.callAll(`${ID}.ready`, game.modules.get(ID).api);
});
