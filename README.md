# SWADE Arnok's ETU

Module Foundry VTT v14 pour le système SWADE 6.x, dédié à la campagne **ETU : Wellspring** (Puberty Syndrom). Il regroupe tout ce qui sert à gérer la vie étudiante des personnages : vie de campus, argent, examens, contacts et apparence des fiches.

## Ce que le module apporte

### La vie du semestre

- **Activités extra-scolaires.** Chaque personnage choisit son activité du semestre (athlète, fraternité ou sororité, job à temps partiel, sessions de jeux…) dans une grille de cartes filtrée selon ses prérequis. Le module applique les bonus et malus de l'activité sur la fiche (compétences, attributs, Bonus d'études, Richesse), gère l'argent ou le dé de Richesse selon le réglage du système, et retire les effets du semestre précédent. L'Atout Polyvalent donne droit à deux activités. L'activité en cours s'affiche sur la fiche.
- **Allocation semestrielle.** En début de semestre, le MJ remet à niveau l'argent de poche (ou le dé de Richesse) d'un ou plusieurs personnages selon leur catégorie de richesse : pauvre, classe moyenne, riche, extrêmement riche. La catégorie est détectée d'après les Atouts et Handicaps, et reste modifiable avant validation. L'allocation remplace le montant actuel, elle ne s'y ajoute pas.
- **Examens de semestre.** Le module prépare le jet d'examen (compétence de filière, Bonus d'études, difficulté selon le Rang académique) et lance le vrai jet SWADE. Il gère la relance au Jeton et les bonus après jet, puis résout le résultat : échec critique, échec, réussite, réussite avec Prouesse. Une réussite donne un tirage sur la table de récompenses de la filière (scientifique, littéraire ou autre). Les récompenses sont appliquées sur la fiche (Atouts importés des compendiums, bonus chiffrés, rappels narratifs), avec leur description complète.

### Le quotidien connecté

- **Niveau de signal.** Le MJ fixe le signal cellulaire de 0 à 4 barres pour un ou plusieurs personnages. Le malus correspondant s'applique aux compétences Recherche, Piratage et Électronique, et l'effet précédent est retiré à chaque changement.
- **Batterie.** Chaque appareil électronique de l'inventaire (téléphone, laptop…) a un niveau de batterie : Bon, Faible ou Vide. On consulte le niveau, on le baisse d'un cran ou on le fixe directement. La recharge reste gérée par le MJ.

### Les relations

Un onglet **Relations** s'ajoute aux fiches de PJ et de PNJ. Chaque lien entre un PJ et un PNJ porte deux niveaux de Réaction indépendants (de Hostile à Serviable), un pour chaque sens, et peut être marqué comme relation amoureuse.

- Sur la fiche d'un PJ, le joueur ajoute un PNJ, écrit sa note et retire un lien. Le MJ règle le niveau et tient une note privée.
- Sur la fiche d'un PNJ, visible du MJ seul, la liste des PJ en relation se construit toute seule.
- Une recherche filtre la liste par nom. Les cartes sont repliées par défaut, et l'état est mémorisé par utilisateur.

### L'apparence

Le thème **Fighting Ravens** habille les fiches de PJ et de PNJ aux couleurs d'ETU (bleu marine et rouge), avec un papier ligné façon cahier d'étudiant pour les panneaux de contenu.

## Mise en place

- Les macros sont créées automatiquement par le MJ dans le dossier de macros « SWADE Arnok's ETU », avec leurs icônes. Elles sont ouvertes aux joueurs, sauf l'allocation et le signal, réservés au MJ.
- Les caractéristiques additionnelles dont les macros ont besoin (Bonus d'études, Activité extra-scolaire, Batterie) sont créées dans le monde et ajoutées aux fiches des PJ après confirmation du MJ. Le champ Batterie se coche ensuite dans la fiche de chaque appareil.
- Les relations déjà saisies avec l'ancien module `etu-relations` sont reprises au premier lancement.
- Il faut désactiver `etu-relations` et `etu-sheet-theme`, dont ce module prend la suite.

## Pour aller plus loin

- [Macros : prérequis et détail](docs/macros.md)
- [Relations : fonctionnement et limites](docs/relations.md)
- [API et appels de macros](API.md)
- [Historique des versions](CHANGELOG.md)
