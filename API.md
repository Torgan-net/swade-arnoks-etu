# API de SAE (v0.1.2)

`game.modules.get("swade-arnoks-etu").api`, alias `SAE`. Hook : `swade-arnoks-etu.ready`.

| Appel | Effet |
|---|---|
| `SAE.run("activites")` | Activités extra-scolaires du semestre |
| `SAE.run("allocation")` | Allocation semestrielle (MJ) |
| `SAE.run("signal")` | Niveau de signal cellulaire (MJ) |
| `SAE.run("batterie")` | Batterie des appareils électroniques |
| `SAE.run("examens")` | Examens de semestre |
| `SAE.relations` | `getContacts`, `getAttitude`, `linksForPj`, `linksForNpc`, `LEVELS`, `levelLabel` (onglet Relations) |
| `SAE.installer()` | Crée ou met à jour les macros dans le dossier « SWADE Arnok's ETU » (MJ) |
| `SAE.verifier()` | Vérifie les caractéristiques additionnelles SWADE (`studyfield`, `scholarship`, `etu-extracurricular`, `teacher` sur les personnages, `battery` sur les objets) : crée celles qui manquent dans le monde, puis les ajoute aux fiches des PJ, après confirmation (MJ) |
| `SAE.list()` | Clés des macros |
| `SAE.VERSION` | Version du module |

Les flags de relations sont rangés sous `flags.swade-arnoks-etu` (repris de `flags.etu-relations` au premier lancement par le MJ).
