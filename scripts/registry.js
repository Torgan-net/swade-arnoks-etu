import { run as activites } from "./macros/activites.js";
import { run as allocation } from "./macros/allocation.js";
import { run as signal } from "./macros/signal.js";
import { run as batterie } from "./macros/batterie.js";
import { run as examens } from "./macros/examens.js";

/** Une entrée par macro : la clé sert à SAE.run() et au nom de l'icône (assets/icons/<clé>.png). */
export const MACROS = {
  activites: { name: "ETU — Activités extra-scolaires", gm: false, run: activites },
  allocation: { name: "ETU — Allocation semestrielle", gm: true, run: allocation },
  signal: { name: "ETU — Niveau de signal", gm: true, run: signal },
  batterie: { name: "ETU — Batterie", gm: false, run: batterie },
  examens: { name: "ETU — Examens de semestre", gm: false, run: examens }
};
