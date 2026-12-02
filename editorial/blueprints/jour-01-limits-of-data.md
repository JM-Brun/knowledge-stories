# Story blueprint — Jour 1 : ce que les chiffres ne savent pas voir

**Statut :** blueprint v2 — référence éditoriale et pédagogique de la page publiée ; à maintenir synchronisée lors des révisions. Ce document n'est pas, à lui seul, une autorisation de publication.

**État de production (2026-11-30) :** la version dérivée de Nguyen est désormais présente dans `calendar/days/jour-01.qmd` et le manifeste `calendar/data/calendar-2026.json` la déclare `published` (destination `days/jour-01.html`). L'ancienne version consacrée aux capteurs reste archivée sous `editorial/archive/calendar-2026/jour-01/`. La page contient trois schémas SVG ; après exclusion des blocs de code, balises et URL selon `countReadableWords`, la version publiée examinée le 2026-12-02 représente 3 560 mots, soit 20 minutes à 180 mots/minute. Les affirmations principales ont été confrontées aux pages de Nguyen et de Fazelpour & Danks. La présente passe corrige l'accroche Netflix et aligne le temps annoncé ; l'inspection visuelle finale du HTML publié et l'accessibilité réelle restent à vérifier.
**Sources principales :** C. Thi Nguyen, “The Limits of Data”, *Issues in Science and Technology*, vol. XL, no. 2, Winter 2024, https://issues.org/limits-of-data-nguyen/ ; Sina Fazelpour et David Danks, “Algorithmic bias: Senses, sources, solutions”, *Philosophy Compass*, 16(8), e12760, 2021, https://doi.org/10.1111/phc3.12760
**Provenance documentaire :** le dossier de synthèse et les fiches de source détaillées sont conservés dans l'espace documentaire interne. Le présent blueprint ne publie aucun lien profond vers ces ressources ; les références publiques utilisées par l'article sont indiquées ci-dessus.

## 1. Décision éditoriale

- **Titre recommandé :** Ce que les chiffres ne savent pas voir
- **Sous-titre :** Pourquoi rendre le monde mesurable, c'est aussi choisir ce qui compte.
- **Question directrice :** Que perd-on lorsqu'on transforme une réalité complexe en données comparables, puis ces données en critères de décision ?
- **Promesse lecteur :** comprendre comment la standardisation rend les données puissantes à grande échelle, pourquoi elle filtre certains aspects du réel, et comment les indicateurs peuvent finir par redéfinir ce qu'une institution appelle une réussite.
- **Public :** lecteur curieux, sans prérequis technique.
- **Durée :** 20 minutes estimées selon le compteur partagé du site (3 560 mots à 180 mots/minute). La durée atteint le plafond éditorial de 20 minutes ; éviter d'allonger la page sans compensation.
- **Rôle dans le calendrier :** ouverture transversale ; installer une grille critique qui sera réutilisable dans les articles suivants, sans en faire un prérequis technique.
- **Ton :** enquête intellectuelle, concret, non polémique. Ne pas adopter une posture anti-data ou anti-IA.

## 2. Thèse éditoriale

Les données à grande échelle sont puissantes parce qu'elles sont portables, standardisées et agrégeables. Ces propriétés supposent des choix de collecte, de catégories et de procédures qui rendent certaines informations comparables tout en en filtrant d'autres. Quand un indicateur devient une cible institutionnelle, il peut aussi transformer la valeur qu'il devait aider à apprécier.

### Ce que l'article doit démontrer

1. La standardisation résout un vrai problème : comparer, coordonner et décider entre des contextes éloignés.
2. Ce gain a un coût : le contexte, la nuance et certaines expertises ne voyagent pas aussi facilement que les nombres.
3. Les catégories ne sont pas de simples contenants : elles fixent ce qui sera enregistré et oublié.
4. La reproductibilité d'une procédure n'assure pas qu'elle mesure le phénomène le plus pertinent.
5. Les indicateurs ne sont pas seulement des résumés : lorsqu'ils guident les ressources et les comportements, ils peuvent devenir des définitions pratiques de la réussite.
6. La réponse est d'interroger les choix et de confronter plusieurs méthodes, pas de renoncer aux données.

### Garde-fous

- Ne pas présenter les données comme intrinsèquement fausses ou inutiles.
- Ne pas confondre biais d'échantillonnage, perte de contexte, choix de classification et capture de valeur.
- Ne pas assimiler reproductibilité, exactitude et pertinence.
- Ne pas assimiler *value capture* à Goodhart ou au gaming d'indicateurs.
- Ne pas idéaliser les méthodes qualitatives ni l'expertise locale.
- Distinguer les arguments de Nguyen, ses anecdotes, les exemples historiques rapportés et les travaux secondaires qu'il cite.

## 3. Architecture narrative recommandée

Le récit utilise une accroche courte, puis un fil d'application principal sur la définition du « succès étudiant » dans un système prédictif. Les autres exemples sont des éclairages ponctuels, pas une succession de mini-essais.

| Section de la page | Question / tension | Fonction narrative | Contenu et preuve | Volume observé |
|---|---|---|---|---:|
| Accroche artistique | Les heures d'engagement représentent-elles la qualité artistique ? | Rendre visible l'écart entre valeur et indicateur | Anecdote rapportée par Nguyen ; préciser qu'il s'agit d'une conversation avec un chercheur développant une IA créative, pas d'un audit de Netflix | 208 mots |
| Portabilité | Pourquoi les données doivent-elles voyager ? | Faire comprendre le bénéfice avant le coût | Note et commentaire professoral ; portabilité et agrégabilité | 292 mots |
| Objectivité mécanique | Une procédure identique pour tous est-elle nécessairement la plus exacte ? | Introduire la reproductibilité institutionnelle comme mécanisme de décontextualisation | Définition de Nguyen ; distinction reproductibilité/exactitude/pertinence | 191 mots |
| Classification | Qui choisit les catégories et les distinctions conservées ? | Montrer que les catégories sont aussi un filtre institutionnel | Catégories du recensement et granularité des classifications | 194 mots |
| Métriques et capture de valeur | Que se passe-t-il quand l'indicateur pilote les décisions ? | Point culminant : relier proxy, cible ML et valeur institutionnelle | Cas de réussite étudiante ; quatre objets distincts ; schéma de capture de valeur | 785 mots |
| Prédiction et intervention | Un score prédictif indique-t-il quelle action entreprendre ? | Poser la limite causale du transfert ML | Distinguer prédiction, cause et intervention | 152 mots |
| Pluralisme méthodologique | Faut-il abandonner les données ? | Résolution nuancée et grille de transfert | Questions de provenance, catégories, intérêts et méthodes complémentaires | 213 mots |
| Atelier et sources | Comment mettre la grille à l'épreuve ? | Prolonger l'apprentissage sans alourdir le récit | Lien vers l'atelier et références bibliographiques | 114 mots |

Les volumes sont ceux du fichier publié, estimés par le compteur partagé du site (180 mots/minute) ; ils incluent titres, légendes et éléments textuels des figures. Ils décrivent le contenu actuel, pas des quotas à atteindre.

## 4. Fil conducteur : le succès étudiant dans un système prédictif

L'exemple de la réussite étudiante est le meilleur lien avec les lecteurs intéressés par les données et le machine learning. Il permet de montrer que la définition de la cible précède l'entraînement du modèle. Fazelpour et Danks fournissent une analyse conceptuelle primaire du mécanisme, tandis que Nguyen en donne une illustration plus spécifique.

### Décomposition

- **Valeur visée :** permettre aux étudiants de réussir une expérience éducative riche et bénéfique.
- **Cibles institutionnelles rapportées par Nguyen :** taux de diplomation et taux d'abandon. À l'échelle individuelle, un modèle peut prendre pour cible le statut d'obtention du diplôme ou d'abandon ; un taux est ensuite un indicateur agrégé à l'échelle d'une cohorte.
- **Autres dimensions mentionnées par Nguyen :** santé mentale et richesse des expériences sociales.
- **Choix de cible :** Fazelpour et Danks montrent que les universités peuvent poursuivre plusieurs objectifs (aider les étudiants, réduire les coûts d'abandon, améliorer leur réputation, obtenir des financements) et que la traduction de « réussite » en variables cibles (notes, respect des pairs, prestige de l'employeur, salaire après diplôme) demande des arbitrages entre parties prenantes.
- **Détail rapporté par Nguyen :** des cibles administratives comme diplomation et abandon auraient été privilégiées par rapport à la santé mentale ou l'expérience sociale, et définies par les administrateurs plutôt que les étudiants. La revue de Fazelpour et Danks consultée confirme le problème général de pluralité des objectifs et de spécification des cibles, mais pas explicitement ces détails précis.
- **Conséquence algorithmique :** la cible d'apprentissage est une variable définie en amont. Dans un exemple individuel, le modèle peut estimer la probabilité d'obtenir un diplôme ; le taux de diplomation agrégé reste un indicateur distinct. Le modèle ne découvre pas une définition neutre de la réussite.
- **Risque de value capture :** si les indicateurs guident les ressources et les comportements, ils peuvent devenir la définition pratique du succès.
- **Limite supplémentaire :** une variable prédictive n'est pas nécessairement une cause sur laquelle agir ; ne pas passer d'un score de risque à une intervention sans raisonnement causal.

### Précautions de formulation

Ne pas inventer le dataset, les variables, le modèle, les performances ou le déploiement d'un système particulier. Le scénario étudiant de Fazelpour et Danks est un exemple analytique fil rouge, pas une étude empirique unique d'un modèle réellement déployé. Les détails « administrateurs plutôt qu'étudiants » et « santé mentale / expérience sociale » sont rapportés par Nguyen ; ils ne sont pas explicitement corroborés par la revue primaire consultée.

L'accroche artistique sert à poser le problème du proxy ; le cas étudiant sert à montrer comment le problème se prolonge jusque dans les objectifs de machine learning.

## 5. Modèle conceptuel à enseigner

### Trois filtres

1. **Décontextualisation** — rendre les observations portables et agrégeables, au prix d'une réduction du contexte et de la nuance.
2. **Classification** — transformer la complexité en catégories stables, au prix de distinctions qui ne sont pas conservées.
3. **Métriques et valeurs** — utiliser des indicateurs pour piloter l'action, avec le risque que l'indicateur devienne la valeur institutionnelle.

**Objectivité mécanique** n'est pas un quatrième filtre : c'est une exigence de reproductibilité institutionnelle liée à la décontextualisation.

### Chaîne de production de données

Réalité et pratiques locales  
→ protocole d'observation  
→ catégories et codage  
→ variables et indicateurs  
→ agrégation et comparaison  
→ décision institutionnelle.

### Boucle de capture de valeur

Valeur visée  
→ proxy mesurable  
→ adoption institutionnelle du proxy  
→ optimisation et allocation des ressources autour du proxy  
→ adaptation des comportements  
→ proxy devenu définition pratique du succès.

La chaîne de production décrit des transformations informationnelles ; la boucle de capture décrit une dynamique institutionnelle et normative. Ne pas fusionner les deux schémas.

## 6. Claims et preuves : matrice de traçabilité

| ID | Claim utilisable | Localisateur Nguyen | Statut | Section cible |
|---|---|---|---|---|
| C1 | Engagement et qualité artistique ne sont pas équivalents | Opening, lignes 19–21 | Anecdote + argument de l'auteur | Accroche |
| C2 | Portabilité et agrégabilité impliquent un compromis avec le contexte et la nuance | Decontextualization, lignes 37–48 | Argument conceptuel + exemple professoral | Partie 1 |
| C3 | L'objectivité mécanique vise des résultats reproductibles par différents opérateurs | Decontextualization, lignes 58–60 | Définition de l'auteur | Partie 2 |
| C4 | Reproductibilité et exactitude sont distinctes | Decontextualization, lignes 60–67 | Distinction conceptuelle + exemples | Partie 2 |
| C5 | Les catégories décident de ce qui sera mémorisé et oublié | The politics of classification, lignes 69–87 | Argument conceptuel + exemples rapportés | Partie 3 |
| C6 | Les métriques publiques peuvent évincer des évaluations expertes | Metrics and values, lignes 88–97 | Exemples rapportés | Partie 4, contexte |
| C7 | Value capture désigne la capture et la déformation des valeurs par les métriques institutionnelles | Metrics and values, lignes 98–100 | Définition explicite de Nguyen | Partie 4 |
| C8 | Les cibles ML reflètent les choix de ceux qui définissent le succès | Nguyen, Metrics and values, 100–107 ; Fazelpour & Danks, 3.1, 150–159 | Nguyen rapporte le détail administrateurs/étudiants ; la source primaire confirme les objectifs multiples et la spécification négociée des cibles | Partie 4 |
| C9 | Une variable prédictive ne prescrit pas à elle seule une intervention causale | Fazelpour & Danks, 3.4, 184–198 | Argument conceptuel + exemples de déploiement | Partie 4 ou 5 |
| C10 | La réponse consiste à questionner provenance/catégories/intérêts et à équilibrer les méthodes | What can we do?, lignes 108–120 | Recommandation de l'auteur | Partie 5 |

Chaque claim public doit pointer vers la fiche source Wiki Knowledge, puis vers le localisateur précis de l'article. Les détails administrateurs/étudiants et santé mentale/expérience sociale restent attribués à Nguyen, puisque la revue primaire consultée confirme le mécanisme général mais pas ces détails précis.

## 7. Concepts et relations à modéliser dans Wiki Knowledge

Ne pas créer une page canonique par terme extrait. La synthèse porte le modèle transversal ; les concepts existants sont réutilisés lorsqu'ils couvrent déjà la notion.

| Nœud / notion | Décision provisoire | Relations typées |
|---|---|---|
| Observation et mesure | Réutiliser `data-observation-and-measurement` | fondement de → décontextualisation |
| Décontextualisation | Garder comme mécanisme dans la synthèse | facilite → portabilité ; réduit → sensibilité au contexte |
| Objectivité mécanique | Garder comme notion liée à la décontextualisation | favorise → reproductibilité ; ne garantit pas → exactitude |
| Régression logistique | Lien de contraste seulement ; modèle statistique prédictif distinct de la classification institutionnelle | distinction avec → politique des catégories |
| Politique des systèmes de classification | Garder dans la synthèse en attendant des sources primaires | sélectionne → distinctions mémorisées |
| Calibration probabiliste, métriques de classification et évaluation des LLM | Hors du modèle conceptuel de Nguyen ; notions techniques distinctes, à ne mobiliser qu'en contrepoint si nécessaire | Aucun lien canonique direct avec la politique des catégories ou la capture des valeurs |
| Validité de construit / proxy | Relier aux pages mesure et évaluation ; vérifier avant nouvelle page | approxime → construit |
| Value capture | Garder dans la synthèse jusqu'à ingestion complémentaire | transforme → définition pratique de la valeur |
| Pluralisme méthodologique | Conclusion transversale, pas de page autonome immédiate | complète / met en tension → méthodes quantitatives |

Les relations doivent être ajoutées aux pages canoniques uniquement après revue de leur contenu. Les tags ne remplacent pas les relations sémantiques.

## 8. Visualisations nécessaires

Limiter à trois visuels, chacun avec une question précise.

1. **Pipeline de production des données** : réalité → observation → catégories → indicateurs → agrégation → décision. Sous chaque étape, montrer le gain et l'information filtrée. Fonction : rendre visible la décontextualisation.
2. **Construit / variable / proxy / cible** : distinguer la réussite éducative, le statut individuel d'obtention du diplôme, son rôle de proxy partiel et la cible d'apprentissage (statut individuel oui/non), en distinguant la probabilité prédite et le taux agrégé à l'échelle d'une cohorte. Rappeler que le taux de diplomation est une agrégation à l'échelle d'une cohorte. Expliciter que la même variable observée peut être à la fois proxy du construit et cible du modèle : il s'agit de deux rôles, pas de deux variables. Fonction : empêcher la confusion entre construit, mesure, indicateur agrégé et cible d'apprentissage.
3. **Boucle de value capture** : valeur visée → proxy → adoption → optimisation → adaptation → proxy comme définition pratique du succès. Fonction : montrer la dynamique, pas seulement la perte d'information.

Les visuels doivent rester lisibles sur mobile, comporter une légende explicative et une alternative textuelle. Ne pas illustrer les chiffres de manière décorative.

## 9. Transfert et activité de lecture

En fin d'article, proposer un mini-audit d'un indicateur connu du lecteur (taux de diplomation, clics, temps de réponse hospitalier ou score de satisfaction).

Questions :
1. Quel construit ou quelle valeur cherche-t-on à représenter ?
2. Qui a choisi l'indicateur et les catégories ?
3. Quelles dimensions ne sont pas observées ou disparaissent à l'agrégation ?
4. Que se passe-t-il si cet indicateur devient une cible assortie de conséquences ?
5. Quelle expertise ou méthode complémentaire pourrait révéler ses angles morts ?

Ne pas donner une réponse unique aux questions ouvertes. Le corrigé doit séparer ce que la source affirme, ce qui découle du raisonnement et ce qui reste une hypothèse contextuelle.

## 10. Articulation avec le reste du calendrier

Le jour 1 doit fournir une grille générale, sans pré-enseigner les contenus des jours suivants.

- **Échantillonnage et biais :** distinguer la sélection des observations du filtrage lié à la standardisation et aux catégories.
- **Statistiques descriptives :** distinguer résumé statistique et représentation exhaustive d'une population.
- **Corrélation / covariance :** rappeler qu'une relation statistique ne définit pas à elle seule le construit ou la valeur pertinente.
- **Évaluation ML :** distinguer métrique de performance technique, validité de la cible et valeur sociale de l'objectif.

Ne pas multiplier les liens dans le corps du récit ; privilégier quelques prolongements en fin d'article.

## 11. Critères de validation

### Fond scientifique et documentaire
- [x] Les trois filtres sont correctement distingués.
- [x] L'objectivité mécanique est située dans la décontextualisation, pas présentée comme une section autonome de la source.
- [x] Reproductibilité, exactitude et pertinence sont distinguées.
- [x] Les exemples sont attribués et leur statut probatoire explicité.
- [x] Le cas étudiant/ML est correctement attribué à Nguyen rapportant les travaux de Fazelpour et Danks.
- [x] *Value capture* n'est pas réduit à Goodhart ou au gaming.
- [x] Les contrepoints et la réponse nuancée de Nguyen sont présents.
- [x] Les claims ont été confrontés aux sources et localisateurs primaires/secondaires indiqués ; cette vérification documentaire n'est pas une revue indépendante par un pair.

### Progression pédagogique
- [x] L'accroche pose une question compréhensible sans prérequis.
- [x] Le bénéfice de la standardisation est expliqué avant ses coûts.
- [x] La progression relie portabilité, procédures, catégories, métriques et conséquences décisionnelles.
- [x] Le cas étudiant/ML porte la seconde moitié du récit.
- [x] La page distingue construit, variable observée, proxy et cible ; une même variable observée peut remplir les rôles de proxy et de cible.
- [x] La cible individuelle est distinguée de la probabilité prédite et du taux agrégé.
- [x] Le schéma de capture de valeur distingue le proxy individuel (statut de diplomation) de l'indicateur institutionnel agrégé (taux de diplomation).
- [x] Le transfert final propose cinq questions utilisables pour examiner un indicateur sans prérequis spécialisé.

### Édition et publication
- [x] Comptage mécanique de la page publiée : 3 560 mots, environ 20 minutes à 180 mots/minute ; la valeur affichée dans la page est synchronisée. La story est désormais au plafond éditorial de 20 minutes.
- [x] Trois visuels sont intégrés à la page publiée, avec titres, descriptions et légendes.
- [x] Rendu Quarto dédié de la version de travail dans un projet temporaire isolé ; cette validation est historique et ne remplace pas un contrôle du rendu courant.
- [x] Les contrôles DOM antérieurs ont vérifié les trois SVG, leurs titres/descriptions, les régions de défilement focusables et les ancres ; ils portaient sur la version de travail.
- [x] Contrôle statique antérieur des couples texte/fond des SVG : les contrastes testés dépassaient 4,5:1.
- [x] Les schémas ont une largeur minimale mobile de 1 200 px pour préserver la taille native des libellés, avec défilement horizontal.
- [ ] Contrôle visuel navigateur de la version courante sur desktop et mobile ; vérifier le défilement réel, le clavier et les technologies d'assistance.
- [x] Les PR #281, #282, #283, #285, #287, #288, #290, #291, #292 et #293 sont fusionnées ; l'ancienne version sur les capteurs est archivée.
- [x] Les contrôles CI et le build de validation du calendrier Quarto sont passés sur la PR #288 ; cela ne valide pas les modifications de cette passe.
- [x] Le contenu est adapté à la route publique du calendrier et le manifeste la déclare publiée.
- [x] Relire le contenu source de l'atelier `calendar/exercices/jour-01.qmd`, ses cinq exercices et son corrigé raisonné ; vérifier l'alignement avec les acquis de l'article.
- [x] Vérifier les chemins relatifs croisés entre l'article et l'atelier dans les sources Quarto (`../exercices/jour-01.html` et `../days/jour-01.html`).
- [ ] Refaire le rendu Quarto après la revue de l'atelier et inspecter les liens rendus, la durée, la navigation et les index FR/EN.
- [ ] Valider l'accessibilité réelle avant de considérer la page complètement auditée.

## 12. État de production et prochaines validations

La version publiée est `calendar/days/jour-01.qmd`. Le manifeste public `calendar/data/calendar-2026.json` identifie l'entrée `day-01`, sa date, son statut `published`, son titre bilingue, son résumé et sa destination. L'ancienne histoire consacrée aux capteurs reste conservée dans `editorial/archive/calendar-2026/jour-01/` ; elle n'est pas supprimée du corpus.

La présente révision corrige la description de l'anecdote Netflix : Nguyen rapporte un échange avec un chercheur développant une IA créative, et non un système de classement opéré par Netflix. Elle rend aussi le schéma initial plus explicite sur le rôle de la portabilité, des catégories et des métriques. La durée annoncée est recalculée à partir du compteur partagé (180 mots/minute), plutôt que déduite du nombre de schémas ou de la longueur brute du fichier.

Les validations précédentes des PR #288, #291 et #293 sont conservées comme historique de travail. Elles ne prouvent pas que la version actuelle de `calendar/days/jour-01.qmd` a été inspectée visuellement après sa mise à jour. L'URL publique est déclarée publiée dans le manifeste, mais son rendu HTML n'a pas pu être inspecté dans un navigateur pendant cette passe.

Restent à effectuer, dans cet ordre :

1. **Rendu et inspection visuelle** : reconstruire le calendrier Quarto et vérifier les trois schémas, les équations, les ancres et la navigation sur desktop et mobile.
2. **Accessibilité** : tester le parcours clavier, les régions défilables, les descriptions SVG, les contrastes et l'usage avec un lecteur d'écran ; les contrôles statiques ne remplacent pas ces essais.
3. **Relecture éditoriale finale** : vérifier les transitions, la précision des exemples et la cohérence entre la promesse, les acquis annoncés et l'atelier.
4. **Intégration** : vérifier les fragments générés, les vues FR/EN et le lien vers le jour 2. Le contenu de l'exercice du jour 1 a été relu ; son rendu reste à contrôler. Le manifeste ne doit pas être enrichi d'une seconde ontologie.
5. **Calendrier complet** : les autres journées ne sont pas considérées comme prêtes. Elles nécessitent leurs propres audits de sources, de progression, de rendu et d'accessibilité.

La ligne éditoriale reste inchangée : une accroche courte et fidèle à Nguyen, le bénéfice de la standardisation avant ses coûts, puis le cas étudiant comme fil conducteur vers la capture de valeur et une grille de transfert.

L'atelier associé est `calendar/exercices/jour-01.qmd` (8–10 minutes). Sa revue de contenu confirme cinq exercices progressifs et un corrigé raisonné : opérationnalisation artistique, cible de réussite étudiante, classification, prédiction versus intervention, puis audit d'un indicateur choisi par le lecteur. Les liens source entre l'article et l'atelier sont cohérents ; le rendu HTML et l'accessibilité de l'élément de correction restent à vérifier.

## 13. Modélisation documentaire et éditoriale

La séparation des métadonnées est volontaire et doit être préservée :

| Couche | Objet canonique | Métadonnées attendues | Ce qu'elle ne doit pas porter |
|---|---|---|---|
| Wiki Knowledge | Fiches de sources et synthèse documentaire | Identifiants sémantiques, type, langue, cycle de vie, URL canonique, métadonnées bibliographiques, provenance, tags, topics, relations et références | Statut de publication du calendrier ou navigation du site |
| Knowledge Stories — manifeste | Entrée `day-01` | Identifiant de jour, numéro, date, statut de publication, titres, destination, résumé et appartenance aux thèmes via `themes[].days` | Concepts canoniques, claims, IDs privés ou graphe de preuves |
| Knowledge Stories — page Quarto | `calendar/days/jour-01.qmd` | Front matter éditorial : titre, sous-titre et description ; sources et limites citées dans le corps | Copie des identifiants internes ou second registre de concepts |
| Knowledge Stories — blueprint | Ce document | Question, public, objectifs, progression, garde-fous, sources publiques et liens vers les objets documentaires | Autorité sur les faits source ou remplacement des registres |

La chaîne de traçabilité est donc : **source primaire Nguyen + source complémentaire Fazelpour & Danks → synthèse documentaire Wiki Knowledge → blueprint pédagogique → page publiée du jour 1**. La synthèse Wiki Knowledge pointe désormais vers la page publiée ; le blueprint conserve la justification éditoriale et les relations utiles. Les liens conceptuels canoniques restent dans Wiki Knowledge.

Le fichier `calendar/data/README.md` confirme que le manifeste est un contrat public minimal de publication et de navigation, distinct de l'ontologie. Le gabarit `calendar/templates/day-template.qmd` confirme que le front matter public reste éditorial et que les identifiants et relations conceptuelles vivent dans Wiki Knowledge. Il ne faut donc pas ajouter arbitrairement `sources`, `concepts` ou des identifiants privés au manifeste ou au front matter de la page.


## 14. Revue comparative de la modélisation source et de la story

La modélisation de Nguyen dans Wiki Knowledge doit rester fidèle à l'architecture argumentative de l'article original : décontextualisation et portabilité, politique des classifications, métriques et valeurs, puis pluralisme méthodologique. La synthèse ajoute une reconstruction explicative en trois filtres, une chaîne de production des données et une boucle de *value capture*. Ces schémas sont des outils de synthèse et d'enseignement ; ils ne doivent pas être attribués à Nguyen comme des modèles formels qu'il aurait lui-même proposés.

La distinction entre classification institutionnelle et classification statistique est essentielle pour un lectorat data/ML. Chez Nguyen, la classification désigne d'abord le choix institutionnel des catégories qui déterminent ce qui sera enregistré, regroupé ou oublié. La régression logistique, les métriques de classification et la calibration probabiliste relèvent d'autres problèmes techniques. Elles peuvent fournir des contrepoints, mais ne sont pas des concepts canoniques directement mobilisés pour représenter la politique des catégories.

La story reprend le cas de la métrique publique de Charity Navigator : le ratio de frais généraux peut rendre les organisations comparables, mais risque de pénaliser des investissements internes utiles à leur mission. Cet exemple renforce le propos de Nguyen sur la tension entre indicateur public simple et jugement expert. Il ne faut pas en déduire que tout indicateur de frais généraux est inutile ou que toutes les organisations sont affectées de la même façon.

Fazelpour et Danks complètent Nguyen sur la pluralité des objectifs institutionnels, la spécification des cibles et la distinction entre prédiction et intervention. Les détails relatifs aux administrateurs, à la santé mentale et à l'expérience sociale restent attribués à Nguyen lorsqu'ils ne sont pas explicitement corroborés par la revue primaire consultée.

La page publique ne doit pas reprendre les identifiants internes du Wiki. Les noms des notions suffisent dans le blueprint ; les identifiants canoniques, relations et preuves restent gérés dans Wiki Knowledge.


## 15. Addendum — attribution et comparaison à la source originale (2026-12-02)

### Statut intellectuel de la publication

La page publiée est une **adaptation pédagogique substantielle** de C. Thi Nguyen, « The Limits of Data » (*Issues in Science and Technology*, vol. XL, no. 2, Winter 2024). Les idées structurantes, les distinctions et plusieurs exemples proviennent de cet essai. La page doit donc être présentée comme une déclinaison pédagogique de Nguyen, et non comme un article autonome dont le cadre aurait été conçu indépendamment.

La page porte désormais cette attribution dès son ouverture, avec un lien direct vers l'essai original et une formulation explicite de la dette intellectuelle. L'accroche de l'essai — l'anecdote rapportée par Nguyen sur l'usage des heures d'engagement Netflix pour opérationnaliser la « bonne » œuvre — est restituée et clairement attribuée. La formulation précise qu'il s'agit d'un échange raconté par Nguyen, pas d'un audit de Netflix ni d'une description d'un système de classement de la plateforme.

### Correspondance entre l'essai et la story

| Source originale de Nguyen | Déclinaison dans la story | Statut |
|---|---|---|
| Ouverture, lignes 19–36 : engagement et qualité artistique ; limites structurelles des données | Accroche Netflix, puis question du proxy artistique | Paraphrase attribuée et contextualisée |
| « Decontextualization », lignes 37–68 : portabilité, agrégation, perte de contexte, objectivité mécanique | Note/commentaire, portabilité, reproductibilité et exactitude | Argument repris et réorganisé |
| « The politics of classification », lignes 69–87 : catégories et oubli institutionnel | Classification institutionnelle et exemple ICD | Argument repris ; exemple source attribué à Nguyen/Bowker/Star |
| « Metrics and values », lignes 88–107 : métriques publiques, Charity Navigator, value capture et cibles ML | Ratio de frais généraux, exemple fictif des urgences, réussite étudiante, construit/proxy/cible | Mélange explicite d'exemples de Nguyen, d'un scénario pédagogique original et d'une formalisation ML |
| « What can we do? », lignes 108–120 : provenance, intérêts, pluralisme méthodologique | Cinq questions de transfert et complémentarité des méthodes | Reprise de la réponse méthodologique |

Les trois filtres et les schémas de production/capture restent des reconstructions pédagogiques de la story et de la synthèse Wiki Knowledge ; ils ne sont pas présentés comme une taxonomie formelle publiée telle quelle par Nguyen. L'objectivité mécanique reste correctement située dans la décontextualisation.

### Sources complémentaires et séparation de provenance

L'étude de Yoshimura, Krebs et Ratti sur les signaux Bluetooth au Louvre est un **exemple empirique indépendant** ajouté pour illustrer les limites d'une durée de présence. Elle n'est ni un exemple de Nguyen ni une preuve de son argument général. Sa fiche est enregistrée dans Wiki Knowledge sous `src-yoshimura-krebs-ratti-louvre-bluetooth-2017` et reliée à la fiche Nguyen comme source complémentaire. La composition de John Cage, auparavant citée comme détour illustratif, a été retirée de la story afin de resserrer l'accroche autour de la source principale.

Fazelpour et Danks restent une source complémentaire pour la spécification des cibles et les enjeux algorithmiques. Les détails du cas administrateurs/étudiants et santé mentale/expérience sociale restent attribués à Nguyen, car la revue de Fazelpour et Danks ne les corrobore pas explicitement.

### Durée et métadonnées

- Le compteur partagé du site donne **3 560 mots / 20 minutes** à 180 mots/minute ; le repère visible de la page a été synchronisé.
- La durée est ramenée au plafond éditorial de 20 minutes. Ne pas l'arrondir à la baisse : le compteur partagé donne 3 560 mots.
- Le front matter Quarto reste éditorial. Le manifeste public conserve son contrat minimal de publication et de navigation.
- La fiche source Nguyen conserve ses métadonnées bibliographiques ; la fiche Yoshimura est ajoutée au registre Wiki Knowledge. La synthèse reste `draft` tant que son propre cycle de validation documentaire n'est pas clos.

### Travail restant

1. Préserver la limite de 20 minutes lors des prochaines révisions sans supprimer les distinctions construit/variable/proxy/cible, ni la distinction prédiction/intervention.
2. Reconstruire Quarto et vérifier le rendu publié, la navigation, les liens et les schémas.
3. Conserver l'inspection desktop/mobile et les essais d'accessibilité comme validations distinctes du build.


## Addendum éditorial — distinguer dette intellectuelle et reprise des exemples (2026-12-02)

La relation à C. Thi Nguyen doit être décrite avec précision, sans faire de l'essai un gabarit narratif. La story reprend fortement son cadre argumentatif et plusieurs distinctions centrales ; cette dette intellectuelle justifie l'attribution visible dès l'ouverture et une référence bibliographique complète. Elle n'implique pas de reprendre ses anecdotes, études de cas ou l'ordre de son exposition.

La version révisée privilégie des exemples autonomes : étude empirique indépendante sur les temps de présence au Louvre (Yoshimura, Krebs & Ratti, 2017) ; scénarios construits autour d'un réseau de transport pour la classification, la définition d'un proxy et la prédiction ; bibliothèque pour la capture de valeur ; service d'urgences pour illustrer l'effet du dénominateur. Ces cas doivent être identifiés comme étude indépendante ou comme exemples construits, et ne jamais être attribués à Nguyen.

Les exemples repris directement de l'essai (Netflix, ICD, Charity Navigator et le cas de réussite étudiante) ont été retirés du parcours public. L'objectivité mécanique, la décontextualisation, les catégories, la *value capture* et le pluralisme méthodologique restent attribués à Nguyen, car ce sont les apports conceptuels qui structurent la story. Les schémas sont des reconstructions pédagogiques ; ils ne sont pas présentés comme des figures originales de Nguyen.

Règle éditoriale pour la suite : **attribuer les idées empruntées, mais choisir les situations pédagogiques pour leur valeur propre**. Une reprise d'exemple n'est justifiée que si elle est indispensable à la compréhension ou à la discussion critique, et doit alors être explicitement attribuée. Ne pas confondre fidélité intellectuelle et reproduction illustrative.


### Vérification après adaptation des exemples (2026-12-02)

Le compteur partagé `countReadableWords` donne **3 522 mots**, soit **20 minutes** à 180 mots/minute. Le repère public reste donc à 20 min. Ce comptage porte sur le texte de la story et ne remplace pas un nouveau contrôle après rendu Quarto.
