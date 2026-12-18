# Changelog

## 0.1.2 — 18/12/2026
- Caractéristiques additionnelles : ajout de `studyfield` (Filière(s), Texte) et `teacher` (Prof. (Semestre), Texte) pour les personnages ; libellé de `etu-extracurricular` : « Activité ES Semestre » ; `battery` devient un champ Choix (`Bonne;Faible;Vide`). La macro `batterie` utilise « Bonne » au lieu de « Bon ».

## 0.1.0 — 18/12/2026
- Première version : tout ce qui existait pour ETU dans un seul module.
- Macros `activites`, `allocation`, `signal`, `batterie`, `examens` : code repris tel quel des macros autonomes, exporté en module (`export async function run()`), installées automatiquement par le MJ dans le dossier « SWADE Arnok's ETU » (icônes `assets/icons/<clé>.png`).
- Onglet Relations PJ/PNJ : reprise d'etu-relations 0.3.0. Les flags passent de `flags.etu-relations` à `flags.swade-arnoks-etu` (Foundry exige un package actif comme scope) ; recopie unique par le MJ au `ready`, anciens flags conservés.
- Thème de fiche Fighting Ravens : reprise d'etu-sheet-theme 1.0.35.
- Avertissement du MJ si `etu-relations` ou `etu-sheet-theme` reste actif (déclarés en conflit).
- Caractéristiques additionnelles SWADE : au démarrage, le MJ actif vérifie que `scholarship` (Bonus d'études, Nombre), `etu-extracurricular` (Activité extra-scolaire, Texte) et `battery` (Batterie, Texte, objets) existent dans le réglage `swade.settingFields` ; les manquantes sont créées après confirmation, puis ajoutées aux fiches des PJ qui ne les ont pas. Les fiches d'objets ne sont pas modifiées (le champ Batterie se coche dans la fiche de l'objet). Un champ de mauvais type est seulement signalé. Vérification manuelle : `SAE.verifier()`.

## 0.1.1 — 18/12/2026
- `batterie` : sans objet éligible, la macro affiche un message d'information (aucun appareil du personnage n'a la caractéristique « Batterie ») au lieu d'un avertissement ; elle n'ajoute rien aux objets, le MJ active le champ sur les objets concernés.
