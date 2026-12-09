---
title: "Inventaire de conservation — dossier du paradoxe des jumeaux"
date: 2026-12-09
status: editorial-inventory-draft
scope: "Scénarios, démonstrations, médias, extensions et controverses du dossier des jumeaux"
---

# Inventaire de conservation — dossier du paradoxe des jumeaux

> **Statut : brouillon documentaire, non validé.** Ce document établit une première liste de conservation à partir des audits, blueprints, articles et PR historiques disponibles. Il ne valide pas les contenus scientifiques dans leur totalité et n'autorise aucune migration des articles. Les décisions de destination restent proposées jusqu'à validation R0.

## 1. Objet et règle de conservation

Le dossier doit être réorganisé sans perte de connaissance. Une simplification de la progression ne doit pas entraîner la suppression d'un scénario, d'une démonstration, d'une source, d'une visualisation ou d'une objection qui remplit une fonction distincte.

Chaque élément est traité selon l'une des opérations suivantes :

- **Conserver** : garder le contenu et sa fonction.
- **Déplacer** : changer son emplacement pédagogique sans en changer le fond.
- **Consolider** : réunir des explications redondantes en préservant les apports distincts.
- **Réécrire** : corriger une formulation, une transition ou une hypothèse sans effacer le raisonnement.
- **Écarter** : uniquement après justification explicite et vérification qu'aucune information utile ne disparaît.

Les identités des personnages et les variantes de scénario sont des données de contenu, pas des variables interchangeables.

## 2. Parcours cible de référence

Le blueprint courant propose deux parcours liés mais autonomes :

1. **Fondations de la relativité** : événements et référentiels, synchronisation et transformations de Lorentz, intervalle de Minkowski et temps propre.
2. **Paradoxe des jumeaux** : entrée narrative autonome → application du temps propre → simultanéité → asymétrie.

Branches facultatives :
- signaux lumineux et Doppler : complément observationnel ;
- trois voyageurs : extension et transfert ;
- inertie et principe de Mach : approfondissement connexe ;
- deux satellites sur orbites circulaires opposées en Schwarzschild : étude avancée distincte du scénario standard de relativité restreinte ;
- topologie et espace-temps courbe : limites de généralisation, jamais prérequis à la résolution du cas standard.

La composition relativiste des vitesses relève des fondations, article 2, comme application secondaire des transformations de Lorentz. Elle ne doit pas être présentée comme une étape obligatoire du parcours des jumeaux.

Référence : `editorial/blueprints/twin-paradox.md` et `editorial/audits/relativity-learning-architecture-reconciliation-2026-12-09.md`.

## 3. Registre des scénarios et des identités

| ID | Élément | Provenance connue | Fonction et contenu à préserver | Destination proposée | Opération | Point de contrôle |
|---|---|---|---|---|---|---|
| SCN-CLARA-NOE | Clara–Noé | PR #97 ; première version du raisonnement sur l'asymétrie | Scénario historique : Clara reste dans le référentiel terrestre inertiel ; Noé utilise deux référentiels inertiels successifs. Les dates attribuées au demi-tour sont 1,8 puis 8,2 ans ; l'écart de 6,4 ans est une réattribution de simultanéité, pas un saut de l'horloge de Clara. | Archive de provenance ou encadré comparatif de l'audit, selon utilité après comparaison avec le scénario actuel | Conserver en tant que variante historique ; ne pas substituer silencieusement les noms | Retrouver le diff complet de PR #97 et vérifier si des éléments spécifiques ne subsistent que dans cette version |
| SCN-SIMON-KARA | Simon–Kara | Article d'entrée actuel ; PR #100 ; blueprint courant | Scénario principal actuel : Simon reste sur Terre, Kara voyage à vitesse relativiste et revient. Référence numérique standard : 4 années-lumière par trajet, 0,8c, durées propres finales 10 ans et 6 ans. | Parcours essentiel des jumeaux | Conserver comme scénario principal | Vérifier les hypothèses, unités, événements communs et cohérence de toutes les figures et explorateurs |
| SCN-SIMON-ODILE-KARA | Simon–Odile–Kara, Terre et Zartha | Article `trois-voyageurs-deux-planetes.mdx`, PR #98 et composant introduit par PR #99 | Trois lignes d'univers et trois rencontres successives ; comparaison locale des montres aux événements communs ; tableau des temps propres cumulés ; égalité d'âge final Simon/Odile et âge plus faible de Kara dans le modèle retenu. | Extension facultative après le parcours essentiel | Conserver sans fusion avec Simon–Kara | Vérifier le modèle par morceaux, les hypothèses de demi-tours instantanés et les équations de chaque rencontre |
| SCN-SATELLITES-SCHWARZSCHILD | Deux satellites en orbites circulaires opposées | Blueprint des jumeaux | Cas avancé de symétrie des temps propres dans une géométrie de Schwarzschild ; ne relève pas du scénario de Minkowski ni de la résolution élémentaire du paradoxe. | Étude avancée distincte / approfondissement | Conserver comme piste, sous réserve d'un dossier scientifique autonome | Vérifier la configuration exacte, les observateurs comparés, les hypothèses d'orbite circulaire et les expressions de temps propre |

**Règle d'identité :** Clara–Noé, Simon–Kara et Simon–Odile–Kara ne doivent jamais être fusionnés dans un même récit par simple renommage. Toute réutilisation d'un calcul doit déclarer le scénario et les événements auxquels il s'applique.

## 4. Registre des contenus scientifiques et démonstrations

| ID | Contenu | Source actuelle | Destination proposée | Opération | Invariant à préserver |
|---|---|---|---|---|---|
| PHY-LORENTZ-VELOCITY | Addition classique puis composition relativiste des vitesses | `composition-vitesses-relativite.mdx` | Fondations, article 2 | Déplacer ; réécrire l'origine de la formule pour partir des postulats et transformations de Lorentz | Exemple train/quai, conventions de signe, restriction colinéaire, limite classique, interprétation |
| PHY-PROPER-TIME-FOUNDATION | Intervalle de Minkowski, définition différentielle et intégrale du temps propre | `temps-propre-paradoxe-jumeaux.mdx`, §§1–2 | Fondations, article 4 | Déplacer | Convention de signature, définition, paramétrisation, invariance, unités et hypothèses |
| PHY-PROPER-TIME-APPLICATION | Calcul des intégrales de Simon et Kara | Même article, §3 | Module temps propre des jumeaux | Conserver et recentrer | Calcul explicite 10/6, mêmes événements de départ et de retrouvailles, hypothèses du scénario |
| PHY-INERTIAL-MAXIMALITY | Maximalité de la ligne d'univers inertielle entre deux événements fixés | Même article, §4 ; audit mathématique de réconciliation | Fondations, article 4 | Déplacer et qualifier | Minkowski standard ; événements fixés et séparés par un intervalle de genre temps ; trajectoires futures temporelles ; pas d'identification topologique |
| PHY-ACCELERATION | Accélération propre, accélération de coordonnées, transitions de référentiels | Temps propre §5 et asymétrie §§1–4 | Article asymétrie | Consolider sans réduire | Ne pas présenter l'accélération comme une pénalité additive de vieillissement ; distinguer changement de référentiel et accélération physique |
| PHY-SYMMETRY-EXPERIMENT | Expérience de symétrie / cas où l'accélération n'explique pas à elle seule les âges | Temps propre §6 et asymétrie §5 | Article asymétrie | Consolider les doublons | Conserver les deux apports argumentatifs éventuels ; vérifier avant suppression d'une version |
| PHY-EXPERIMENTAL-TESTS | Muons, Hafele–Keating, horloges optiques | Temps propre §7 | Fondations, article 4 | Déplacer avec provenance | Sources, conditions expérimentales, limites de chaque test et lien exact avec le temps propre |
| PHY-SIMULTANEITY-FOUNDATION | Synchronisation opérationnelle, référentiels, simultanéité relative | `simultaneite-relativite-restreinte.mdx`, §§1–2 | Fondations, article 3 | Déplacer | Procédure de synchronisation, conventions, transformations et distinction coordonnées/lectures locales |
| PHY-SIMULTANEITY-APPLICATION | Dates terrestres 1,8 et 8,2 ans associées au demi-tour | Même article, §3 | Module simultanéité des jumeaux | Conserver | Calcul, signes, événements distincts et absence de saut physique de l'horloge |
| PHY-THREE-TIME-NOTIONS | Lecture locale, date attribuée par simultanéité, signal reçu | Même article, §4 ; Doppler | Définitions générales dans fondations, rappels contextualisés dans les applications | Déplacer puis réutiliser brièvement | Ne pas confondre mesure locale, coordonnée distante et réception d'un signal |
| PHY-DOPPLER | Effet Doppler relativiste et cadences reçues | `signaux-doppler-relativiste.mdx` | Complément observationnel | Conserver | Pour β=0,8, facteurs 1/3 et 3 ; distinguer les tops reçus des durées propres et des dates simultanées |
| PHY-MACH-INERTIA | Principe de Mach, origine de l'inertie, repérage astronomique | Article dédié et références associées | Approfondissement connexe hors parcours essentiel | Conserver séparément | Distinguer prédiction conditionnelle, choix de référentiel et question physique sur l'origine de l'inertie ; garder les objections et limites de la relativité générale |
| PHY-HISTORY-CONTROVERSY | Langevin (1911), Nordmann (1922), objection de Painlevé | Sources historiques mobilisées dans le dossier | Encadré historique ou approfondissement connexe | Conserver avec contextualisation | Distinguer argument physique, réception historique et objection ; ne pas transformer une source secondaire en preuve d'un consensus |
| PHY-CURVED-SPACETIME | Limites en espace-temps courbe et topologie | Blueprint et contrôle de maximalité | Encadré de limites / branche avancée | Conserver comme garde-fou | Ne pas généraliser « toute géodésique maximise toujours le temps propre » ; distinguer maximalité locale et globale |

## 5. Registre des médias et interactions

| ID | Élément | Provenance connue | Destination proposée | Opération | Vérifications requises |
|---|---|---|---|---|---|
| UI-TWINS-EXPLORER | `TwinsExplorer` | Article d'entrée des jumeaux ; mentionné dans la réconciliation | Article simultanéité, après la démonstration des dates attribuées | Déplacer, ne pas supprimer | Vérifier fichier réel, props, état initial, clavier, focus, annonces accessibles, mobile et calculs |
| UI-THREE-TRAVELLERS | `ThreeTravellersExplorer.astro` | PR #99 | Article trois voyageurs | Conserver | Curseur temporel, sélecteur de vitesse (0,6c, 0,8c, 0,9c), positions, calculs dynamiques, rencontres et comparaison locale |
| UI-CONCEPT-DIAGRAMS | `TwinsConceptDiagrams` | Article d'entrée et audit de réconciliation | Redistribuer les diagrammes dans les articles qui enseignent les notions correspondantes ou dans une synthèse post-parcours | Décomposer sans perte | Identifier chaque diagramme, son texte alternatif, ses légendes, sa fonction cognitive et son usage mobile |
| UI-PERSON-NAME | `PersonName` | PR #100 | Conserver dans les articles/scénarios concernés | Conserver | Contraste, cohérence du code couleur, redondance textuelle, accessibilité sans couleur |
| UI-THREE-TRAVELLER-COLORS | Couleurs distinctes Simon, Odile et Kara | PR #100 | Extension trois voyageurs | Conserver | Les identités doivent rester compréhensibles en monochrome et pour les lecteurs d'écran |
| UI-TWIN-DIAGRAMS | Diagrammes de composition, temps propre et lignes d'univers | Audit de réconciliation | Fondations, application temps propre, simultanéité et synthèse | Redistribuer | Inventaire figure par figure ; ne pas déplacer un visuel sans ses dépendances et son explication |

L'emplacement exact des fichiers composants et l'inventaire exhaustif des figures ne sont pas encore confirmés dans cette version. Ils constituent un contrôle obligatoire avant migration, pas une permission de les supprimer.

## 6. Idées fausses et objectifs cognitifs à préserver

L'audit `editorial/twin-paradox-misconceptions-audit-2026-11-25.md` recense des idées fausses M01 et suivantes. La règle est de traiter chaque idée là où la compréhension se construit, plutôt que de créer un article par confusion.

Les familles à couvrir explicitement sont :

- **Temps et mesure** : temps propre invariant le long d'une ligne d'univers ; temps coordonné dépendant du référentiel ; lecture locale distincte d'une date attribuée ou d'un signal reçu.
- **Réciprocité** : réciprocité des descriptions sur des segments inertiels ne signifie pas équivalence des trajectoires complètes entre les mêmes événements.
- **Demi-tour** : accélération propre, changement de référentiel et simultanéité relative sont trois objets distincts ; aucune horloge ne saute physiquement.
- **Géométrie** : intervalle de Minkowski, ligne d'univers et hypothèses de maximalité doivent être explicités ; ne pas généraliser abusivement au cas courbe.
- **Observation** : le Doppler et les signaux reçus ne donnent pas directement les dates simultanées ni le temps propre total.
- **Scénarios avancés** : le résultat ne se réduit pas à « le voyageur est toujours plus jeune » ; la comparaison dépend des lignes d'univers et des événements communs.

**À faire avant clôture :** recopier les identifiants Mxx et leurs formulations exactes depuis l'audit source, puis les relier à une section cible et à un critère observable. La liste ci-dessus est une synthèse de familles, pas un remplacement de la matrice M01+.

## 7. Provenance historique des modifications

| PR | État observé dans GitHub | Apport | Conséquence de conservation |
|---|---|---|---|
| #97 | Fusionnée | Asymétrie Clara–Noé ; dates 1,8/8,2 ; changement de simultanéité ; accélération propre vs accélération de coordonnées | Conserver le scénario historique et son explication ; vérifier le diff avant archivage |
| #98 | Fusionnée | Expérience Simon–Odile–Kara et deux planètes ; tableau de temps propres et démonstration | Conserver comme expérience distincte |
| #99 | Fusionnée | Explorateur interactif des trois voyageurs ; curseur, vitesses, calcul dynamique et événements de rencontre | Conserver le composant ; validations visuelles et clavier à vérifier sur l'état courant |
| #100 | Fusionnée | Progression classique/relativiste, noms Simon/Kara, code couleur, conservation de l'expérience à trois voyageurs et réparations LaTeX | Préserver ces choix ; la PR rapporte tests, check et build réussis à l'époque, sans remplacer une validation du rendu actuel |
| #126 | Fusionnée | Socle géométrique du temps propre et développement des notions | Conserver la provenance des ajouts et leurs sources |
| #370 | Fusionnée | Refonte/migration antérieure du dossier | Comparer les diffs si un élément historique semble absent |
| #372 | Fusionnée | Arbitrage éditorial R0 | Source de décision pour la progression, sous réserve des réconciliations ultérieures |
| #432 | Fusionnée | Réconciliation de l'architecture pédagogique | Préserver le partage fondations / application |
| #433 | Fusionnée | Complément de la matrice de partage du temps propre, simultanéité et asymétrie | Référence actuelle pour les destinations section par section |
| #431 | Fermée sans fusion | Proposition prématurée touchant `twins-series.ts` | Ne pas la traiter comme état canonique ni source de décision |
| #569 (Wiki Knowledge) | Fusionnée | Séparation du nœud fondations et de l'application temps propre | Préserver la distinction dans le graphe de connaissances |

Les états ci-dessus sont ceux relevés le 9 décembre 2026. Les PR historiques prouvent la provenance d'une modification, pas que chaque détail est encore présent dans le contenu publié.

## 8. Registre des vérifications et critères de clôture

| ID de contrôle | Travail attendu | Résultat requis | Statut |
|---|---|---|---|
| AUD-01 | Relire intégralement l'audit article par article et le blueprint courant | Tous les constats et destinations sont reportés sans contradiction | Partiellement fait ; audit complet relu, blueprint relu |
| AUD-02 | Extraire les identifiants exacts M01+ | Matrice complète idée fausse → emplacement → preuve/activité | À faire |
| AUD-03 | Retrouver le diff complet des PR #97–#100 | Vérifier ce qui a été ajouté, modifié ou conservé, au-delà des descriptions de PR | À faire |
| AUD-04 | Inventorier les composants Astro et leurs imports | Chemins réels, props, dépendances, états et tests documentés | À faire |
| AUD-05 | Inventorier les diagrammes et figures article par article | Chaque média possède une destination et une alternative textuelle | À faire |
| AUD-06 | Vérifier les articles actuels et leurs sections | Chaque section source possède exactement une destination ou une justification de duplication | Partiellement fait ; matrice des cinq articles dans l'audit de réconciliation |
| AUD-07 | Vérifier les calculs des trois scénarios | Calculs associés aux bons personnages, événements, unités et hypothèses | Partiellement fait ; calcul Simon–Kara et tableau trois voyageurs documentés |
| AUD-08 | Réconcilier les sources avec Wiki Knowledge | Chaque claim déplacé garde source, localisateur et statut | À faire avec le dossier Wiki |
| AUD-09 | Valider R0 humainement | Décisions de conservation et destinations acceptées | Bloquant |
| AUD-10 | Migrer les contenus et métadonnées | Aucun contenu perdu, liens et slugs stables ou redirigés | Bloqué jusqu'à AUD-09 |
| AUD-11 | Valider rendu, clavier, mobile et accessibilité | Tests exécutés sur le site rendu ; aucune conformité revendiquée sans preuves | À faire après migration |

## 9. Séquence de réalisation

1. **Compléter l'inventaire** : PR historiques, identifiants Mxx, composants, figures et sources.
2. **Réconcilier avec Wiki Knowledge** : vérifier que les claims, sources, localisateurs et limites suivent chaque bloc scientifique.
3. **Faire valider R0** : décider les destinations, les consolidations et les variantes de scénarios.
4. **Préparer la migration éditoriale** : une opération traçable par groupe de contenu, sans réécriture opportuniste.
5. **Migrer les articles et métadonnées** : uniquement après R0, en conservant les slugs autant que possible.
6. **Contrôler le rendu et les interactions** : build/check nécessaires, puis tests visuels, responsive, clavier et lecteur d'écran.
7. **Clore le chantier** : tous les éléments du registre ont un statut final ; les contrôles bloquants sont satisfaits ; les liens entre les deux parcours sont suivables depuis les pages publiques.

## 10. Garde-fous

- Ne pas créer un backlog parallèle : les issues existantes restent les unités de travail ; ce document est un registre de conservation et de traçabilité.
- Ne pas modifier les MDX, frontmatters, slugs, séries ou composants avant validation R0.
- Ne pas lancer de CI privée ou de build coûteux uniquement pour produire un signal documentaire ; exécuter les contrôles au moment où ils valident une modification concrète.
- Ne pas déclarer l'accessibilité ou le responsive validés sur la base de l'inspection du code.
- Ne pas remplacer une source scientifique par le seul descriptif d'une PR.
- Ne pas transformer les cas avancés en prérequis du paradoxe standard.


## 11. Compléments avancés déjà présents dans l'article sur l'inertie

La lecture de `src/content/articles/inertie-referentiels-principe-mach.mdx` confirme que les limites de généralisation ne sont pas seulement des pistes abstraites du blueprint. Deux cas avancés y sont déjà documentés et doivent être préservés :

| ID | Cas | Source déjà citée | Ce qu'il illustre | Garde-fou |
|---|---|---|---|---|
| ADV-COMPACT-TOPOLOGY | Espace-temps localement plat avec une direction spatiale périodique ; deux horloges inertielles peuvent se retrouver après un tour avec des temps propres différents | Barrow & Levin (2001), *Twin paradox in compact spaces*, Phys. Rev. A 63, 044104 | Un effet global de topologie peut modifier la comparaison, sans accélération propre le long des trajectoires | Ce n'est pas le scénario usuel de Minkowski non compact ; ne pas le mélanger à la preuve standard de maximalité |
| ADV-CURVED-GEODESICS | Deux horloges en chute libre suivent des géodésiques distinctes entre les mêmes événements et accumulent des temps propres différents | Henrique Gomes (2026), *Boomeranging through the Earth: When free fall doesn't maximize proper time* | Une accélération propre nulle ne garantit pas l'égalité des temps propres en espace-temps courbe | La maximalité locale/globale d'une géodésique dépend de la géométrie ; ne pas généraliser la preuve de Minkowski |

Ces cas doivent rester dans l'article avancé sur l'inertie ou dans un approfondissement dédié, et non être importés dans le parcours essentiel. Ils sont distincts du cas des deux satellites sur orbites circulaires opposées en Schwarzschild, qui reste une piste mentionnée par le blueprint et dont le dossier détaillé doit encore être retrouvé/validé.

Le même article distingue déjà :
- le calcul conditionnel des temps propres dans Minkowski ;
- la mesure locale de l'accélération propre ;
- l'identification empirique d'un repère inertiel à partir d'axes astronomiques ;
- la question physique de l'origine de l'inertie et les différentes formulations du principe de Mach.

Cette séparation doit être conservée dans la migration. Les débats Bernard / Livres et Science, la proposition relationnelle et la transformation géométrique sont des arguments distincts ; ils ne doivent pas être réduits à une opposition simpliste sur le résultat du paradoxe.
