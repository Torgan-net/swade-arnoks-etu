# CLAUDE.md — SWADE Arnok's ETU (SAE)

Module Foundry VTT **v14** / SWADE 6.x qui réunit tout ETU : macros, relations PJ/PNJ, thème de fiche. Frère de `swade-arnoks-macros` et `swade-arnok-westmarches`, même modèle (voir leur CLAUDE.md pour les conventions : `swid`, DialogV2/ApplicationV2, ne jamais deviner un chemin SWADE, français/vouvoiement).

- Id `swade-arnoks-etu`, alias `SAE`, dépôt `Torgan-net/swade-arnoks-etu` (à créer). Sources d'origine : `monde-foundry/Macros/V14/ETU` (à geler).
- `scripts/macros/*.js` : les macros d'origine, **inchangées sauf l'enveloppe** `(async()=>{…})()` devenue `export async function run(){…}`. Elles ne sont pas testables en Node (tout est dans Foundry) : seul `node --check` les couvre.
- `scripts/relations/relations.js` : ancien etu-relations ; MOD = ID du module. Flags migrés depuis `etu-relations` (`migrateRelations`). Onglet/classe CSS `etu-relations` conservés.
- `scripts/theme/theme.js` + `styles/theme.css` : ancien etu-sheet-theme.
- Workflow : test d'abord, `npm test` + `npm run check`, version partout (`module.json`, `constants.js`, `API.md`, CHANGELOG). Tag `v*` → release.
- **Rien n'a été essayé dans Foundry.**
