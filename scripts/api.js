import { VERSION } from "./constants.js";
import { MACROS } from "./registry.js";
import { installMacros } from "./services/installer.js";
import { verifierCaracteristiques } from "./services/caracteristiques.js";
import { relationsApi } from "./relations/relations.js";

async function guarded(label, gm, action) {
  if (gm && !game.user.isGM) return ui.notifications.warn(`${label} : réservé au MJ.`);
  try {
    return await action();
  } catch (err) {
    console.error(`SAE | ${label}`, err);
    ui.notifications.error(`${label} : erreur, voir la console (F12).`);
  }
}

export function createApi() {
  return Object.freeze({
    VERSION,
    relations: relationsApi,
    run(key, options) {
      const macro = Object.hasOwn(MACROS, key) ? MACROS[key] : null;
      if (!macro) return Promise.resolve(ui.notifications.warn(`SAE : macro « ${key} » inconnue.`));
      return guarded(macro.name, macro.gm, () => macro.run(options));
    },
    list: () => Object.keys(MACROS),
    installer: () => guarded("Installation des macros", true, installMacros),
    verifier: () => guarded("Caractéristiques additionnelles", true, verifierCaracteristiques)
  });
}
