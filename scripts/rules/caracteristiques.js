/**
 * Caractéristiques additionnelles SWADE (« Caractéristiques additionnelles ») utilisées par les macros ETU.
 * Règles pures, sans Foundry.
 *
 * Structure (relevée dans le monde d'Arnok, WM 16/12/2026) :
 *   monde : game.settings.get("swade", "settingFields") = { actor: { <clé>: { label, dtype, hasMaxValue } }, item: {…} }
 *   fiche : actor.system.additionalStats.<clé> = { label, dtype, hasMaxValue, value }
 * Chaque fiche garde sa propre copie de la définition : un champ ajouté au monde n'apparaît pas
 * sur les fiches existantes. Les clés doivent correspondre exactement à celles des macros.
 */

/** Champs de personnage (cible « actor ») et d'objet (cible « item »). Définitions relevées dans le monde d'Arnok. */
export const CHAMPS = Object.freeze({
  actor: Object.freeze({
    studyfield: Object.freeze({ label: "Filière(s)", dtype: "String", hasMaxValue: false, valeur: "" }),
    scholarship: Object.freeze({ label: "Bonus d'études", dtype: "Number", hasMaxValue: false, valeur: 0 }),
    "etu-extracurricular": Object.freeze({ label: "Activité ES Semestre", dtype: "String", hasMaxValue: false, valeur: "" }),
    teacher: Object.freeze({ label: "Prof. (Semestre)", dtype: "String", hasMaxValue: false, valeur: "" })
  }),
  item: Object.freeze({
    // Type « Choix » de SWADE : dtype « Selection » + optionString (valeurs séparées par « ; »).
    battery: Object.freeze({ label: "Batterie", dtype: "Selection", hasMaxValue: false, optionString: "Bonne;Faible;Vide", valeur: "Bonne" })
  })
});

const definition = ({ label, dtype, hasMaxValue, optionString }) => ({ label, dtype, hasMaxValue, ...(optionString ? { optionString } : {}) });

/**
 * Compare le réglage du monde aux champs attendus.
 * @returns {{ manquants: {cible,cle,champ}[], incompatibles: string[] }}
 * Un champ existant d'un autre type est seulement signalé, jamais réécrit.
 */
export function examinerMonde(settingFields) {
  const manquants = [];
  const incompatibles = [];
  for (const [cible, champs] of Object.entries(CHAMPS)) {
    for (const [cle, champ] of Object.entries(champs)) {
      const present = settingFields?.[cible]?.[cle];
      if (!present) manquants.push({ cible, cle, champ });
      else if (present.dtype !== champ.dtype) {
        incompatibles.push(`« ${cle} » (${cible}) devrait être de type ${champ.dtype} (il est de type ${present.dtype ?? "inconnu"}).`);
      }
    }
  }
  return { manquants, incompatibles };
}

/** Nouveau réglage du monde : les champs manquants sont ajoutés, tout le reste est conservé. */
export function completerMonde(settingFields, manquants) {
  const res = { ...(settingFields ?? {}) };
  for (const cible of Object.keys(CHAMPS)) res[cible] = { ...(res[cible] ?? {}) };
  for (const { cible, cle, champ } of manquants) res[cible][cle] = definition(champ);
  return res;
}

/**
 * Champs à ajouter à une fiche (`cible` : « actor » ou « item »), d'après ses `additionalStats`.
 * @returns {{ changes: object, raisons: string[] } | null} null si rien ne manque.
 */
export function examinerFiche(cible, stats) {
  const changes = {};
  const raisons = [];
  for (const [cle, champ] of Object.entries(CHAMPS[cible])) {
    if (stats?.[cle]) continue;
    changes[`system.additionalStats.${cle}`] = { ...definition(champ), value: champ.valeur };
    raisons.push(`« ${champ.label} » ajouté`);
  }
  return raisons.length ? { changes, raisons } : null;
}
