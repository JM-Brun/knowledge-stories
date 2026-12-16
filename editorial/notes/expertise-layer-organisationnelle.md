# Dossier éditorial — Transformer l'expertise organisationnelle en couche de connaissance pour l'IA

> **Statut :** ingestion exploratoire, non validée. Ce dossier conserve une première lecture de la source et propose un angle éditorial ; il ne constitue ni une validation scientifique du cadre présenté, ni un article prêt à publier.
>
> **Source principale :** Janna Lipenkova, « Turn Company Knowledge Into an AI Advantage With a 5-Level Expertise Layer », *Towards Data Science*, 14 décembre 2026.  
> URL : https://towardsdatascience.com/turn-company-knowledge-into-an-ai-advantage-with-a-5-level-expertise-layer/

## 1. État de l'accès et qualité documentaire

L'URL de l'article original n'a pas pu être ouverte lors de cette ingestion. Les éléments accessibles sont des notices et reprises secondaires :

- Muck Rack identifie l'autrice, la date et donne un contexte introductif : la valeur des entreprises repose de plus en plus sur des actifs immatériels et l'expertise métier est rarement capturée par les usages courants de l'IA.
- Les notices de syndication résument la proposition comme une couche d'expertise en cinq niveaux, construite en trois phases — *encode, align, compound* — avec une métrique associée à chaque niveau.
- Une reprise secondaire décrit les cinq catégories comme institution, processus, jugement, intuition et culture. Cette nomenclature est **provisoire** tant que le texte original n'a pas été consulté.

**Conséquence éditoriale :** ne pas présenter cette nomenclature, les métriques, ni les recommandations de l'autrice comme intégralement vérifiées. Retrouver l'article complet avant toute rédaction substantielle et relever les définitions exactes, exemples, métriques, conditions et limites. Les résumés secondaires servent à orienter l'enquête, pas à remplacer la source.

## 2. Résumé provisoire

La proposition générale est de ne pas limiter la connaissance exploitable par l'IA aux documents formels. Une part de l'expertise d'une organisation se trouve dans les procédures, les arbitrages, les exceptions, les heuristiques acquises par l'expérience et les normes collectives.

L'idée d'une « expertise layer » consiste à transformer cette expertise en un actif explicite, structuré et réutilisable par plusieurs systèmes d'IA, plutôt que de la réencoder indépendamment dans chaque prompt, application ou agent.

La construction est présentée en trois mouvements :

1. **Encode** — rendre l'expertise explicite et représentable.
2. **Align** — relier cette représentation aux besoins, décisions et usages de l'organisation.
3. **Compound** — permettre à l'actif de s'enrichir et de produire une valeur cumulative au fil des usages.

Le texte semble également défendre une progression en cinq niveaux d'expertise, depuis les artefacts documentaires jusqu'à des formes plus tacites de jugement. Les intitulés précis et leur ordre restent à confirmer.

## 3. Reconstruction conceptuelle à vérifier

La taxonomie rapportée par une source secondaire peut être utilisée comme hypothèse de travail :

| Niveau provisoire | Type de connaissance | Exemple à rechercher dans l'article | Difficulté de formalisation |
|---|---|---|---|
| 1. Institution | Règles, politiques, principes et référentiels explicites | Politique de conformité, définition officielle d'un indicateur | Faible à moyenne |
| 2. Processus | Séquences opératoires, dépendances et exceptions | Procédure de traitement d'un incident | Moyenne |
| 3. Jugement | Arbitrages contextualisés et critères de décision | Pourquoi une règle a été écartée dans un cas particulier | Élevée |
| 4. Intuition | Heuristiques expertes, reconnaissance de signaux faibles | Indices qui conduisent un spécialiste à approfondir un dossier | Très élevée |
| 5. Culture | Normes collectives, conventions implicites et compréhension partagée | Ce qui est considéré comme acceptable, risqué ou prioritaire | Très élevée |

Cette grille ne doit pas être interprétée comme une échelle universelle de maturité, ni comme une hiérarchie de valeur. Les niveaux peuvent se chevaucher ; certains domaines sont fortement réglementés et documentés, d'autres reposent davantage sur l'expérience située. Une organisation peut être experte dans un domaine sans avoir besoin de formaliser chaque forme de savoir.

## 4. Question éditoriale proposée

**Comment une organisation peut-elle transmettre à ses systèmes d'IA non seulement ce qu'elle sait, mais aussi pourquoi elle agit, arbitre et reconnaît les situations inhabituelles ?**

Promesse : comprendre la différence entre une base documentaire consultable et une représentation gouvernée de l'expertise, puis examiner ce qu'il faut capturer, comment le valider et comment mesurer son utilité sans confondre volume de connaissances et qualité des décisions.

Public : praticiens de la Data Science, ingénieurs IA, responsables de systèmes d'information et lecteurs intéressés par la gestion des connaissances.

Format recommandé : article autonome, sous réserve d'une documentation suffisante. Le sujet peut être relié à une série sur l'ingénierie du contexte et les architectures de mémoire, mais ne justifie pas encore une nouvelle série.

## 5. Progression pédagogique envisagée

1. **Le document ne contient pas toute la décision.** Partir d'un cas où deux équipes lisent la même procédure mais prennent des décisions différentes parce que le contexte, les exceptions et les arbitrages ne sont pas explicités.
2. **Distinguer données, information, connaissance et expertise.** Poser des définitions opérationnelles et éviter d'employer ces termes comme synonymes.
3. **Présenter les cinq niveaux rapportés.** Reconstituer les catégories exactes à partir de la source primaire ; montrer ce qu'elles capturent et ce qu'elles laissent de côté.
4. **Suivre le cycle encode → align → compound.** Identifier les opérations, les acteurs, les artefacts et les boucles de retour associées à chaque phase.
5. **Construire un exemple fil rouge.** Par exemple, le traitement d'un incident de production : procédure, contexte, décision d'escalade, signaux faibles et conventions de l'équipe.
6. **Expliquer l'architecture technique sans fétichiser l'outil.** Distinguer stockage, indexation, récupération, graphe de relations, mémoire, règles, modèles et orchestration. Une « couche » logique ne suppose pas nécessairement un produit ou une base unique.
7. **Mesurer la valeur réelle.** Relier chaque niveau à une métrique de qualité ou d'usage, mais vérifier les métriques proposées par l'autrice. Compléter par des mesures de résultat : exactitude contextualisée, taux d'escalade pertinent, temps de résolution, cohérence inter-équipes, fraîcheur et coût de maintenance.
8. **Traiter les risques.** Connaissances périmées, exceptions sur-généralisées, désaccords effacés, biais d'autorité, confidentialité, droits d'accès, données personnelles et injection d'instructions hostiles dans les corpus.
9. **Conclure sur les conditions de réussite.** La couche d'expertise est un dispositif socio-technique gouverné, pas une simple opération d'ingestion documentaire.

## 6. Distinctions à préserver

- **Document ≠ connaissance complète.** Un document est un artefact ; sa signification dépend de son contexte, de sa version, de son auteur et de son statut.
- **Procédure ≠ pratique réelle.** Les pratiques peuvent diverger de la procédure officielle, parfois pour de bonnes raisons, parfois non.
- **Décision ≠ justification rétrospective.** Une explication formulée après coup peut rationaliser un choix sans restituer les raisons effectivement mobilisées.
- **Expertise ≠ intuition infaillible.** Les heuristiques peuvent être utiles, mais aussi biaisées, obsolètes ou propres à un contexte.
- **Culture ≠ consensus.** Une organisation contient des sous-cultures, des conflits d'objectifs et des connaissances distribuées.
- **Récupération pertinente ≠ réponse correcte.** Un système peut retrouver le bon document mais mal interpréter la situation ou appliquer une règle hors de son domaine de validité.
- **Réutilisation ≠ autorisation universelle.** Une connaissance accessible à un agent n'est pas nécessairement accessible à tous les utilisateurs ou à tous les systèmes.
- **Accumulation ≠ capitalisation.** Une couche qui grossit sans dépréciation, provenance, arbitrage et maintenance peut dégrader les décisions.

## 7. Exemple fil rouge à développer

Un service informatique doit décider si un incident doit être escaladé immédiatement.

- **Institution :** politique de sécurité et définition des niveaux de gravité.
- **Processus :** procédure d'analyse et d'escalade.
- **Jugement :** arbitrage antérieur sur un incident ambigu et raisons de cet arbitrage.
- **Intuition :** combinaison de signaux faibles qui a alerté un expert avant que les seuils soient franchis.
- **Culture :** norme d'équipe qui encourage à signaler tôt une anomalie plutôt qu'à attendre une certitude.

Questions expérimentales possibles :

1. Un assistant qui n'a accès qu'à la procédure répond-il comme un assistant disposant aussi des décisions passées ?
2. La récupération d'un cas analogue améliore-t-elle la décision ou induit-elle une analogie trompeuse ?
3. L'ajout d'une heuristique experte augmente-t-il le rappel des incidents graves au prix de faux positifs ?
4. La qualité se maintient-elle lorsque le contexte change ou que la procédure est mise à jour ?

Ces expériences doivent être conçues avec des cas synthétiques ou autorisés, des critères d'évaluation définis à l'avance et une revue humaine indépendante.

## 8. Critique et limites à instruire

### Risque de réification

La métaphore de « couche » peut donner l'impression que l'expertise est un objet stable que l'on extrait, stocke et sert à la demande. En réalité, une partie de l'expertise est relationnelle, située, contestée et évolutive. Il faut représenter les conditions d'application, les désaccords et les incertitudes, pas seulement les réponses.

### Risque de capturer le discours officiel

Les documents et entretiens formels surreprésentent souvent les règles déclarées. Les décisions réelles peuvent dépendre de contraintes opérationnelles, d'incitations et de compromis non documentés. Il faut distinguer la règle prescrite, la pratique observée et l'interprétation de l'expert.

### Risque de figer les erreurs des experts

Une décision passée n'est pas automatiquement un précédent valide. Toute connaissance issue d'un cas doit inclure date, contexte, statut, résultat connu, degré de confiance et conditions de réutilisation. La couche doit permettre la contestation et la dépréciation.

### Risque de métriques locales trompeuses

Un taux de récupération, un nombre de documents encodés ou une baisse du temps de réponse ne démontrent pas à eux seuls une amélioration de la décision. Les métriques doivent être associées à des tâches, des populations, des coûts d'erreur et des comparateurs explicites.

### Risque de gouvernance

La capture de l'expertise peut exposer des données sensibles, déplacer le pouvoir de décision, rendre certains arbitrages opaques ou transformer une pratique informelle en règle implicite. Les droits d'accès, la traçabilité, les mécanismes de correction et la responsabilité humaine sont constitutifs du système.

## 9. Liens avec les autres sujets de l'écosystème

Connexions conceptuelles à examiner, sans créer de dépendances publiques vers des dépôts privés :

- **Context engineering :** sélectionner et structurer le contexte utile à une tâche ; l'expertise layer peut en devenir une source gouvernée.
- **RAG et recherche hybride :** retrouver des connaissances explicites ; ne résout pas à lui seul la représentation du jugement et des conditions d'application.
- **Mémoire des agents :** conserver des événements, décisions et apprentissages ; nécessite temporalité, déduplication, oubli/dépréciation et contrôle.
- **Graphes de connaissances :** représenter entités, relations, provenance et dépendances ; un graphe ne garantit pas la vérité des relations.
- **Évaluation des systèmes IA :** tester le transfert de connaissance et la qualité des décisions, plutôt que seulement la fluidité des réponses.
- **Gouvernance des données :** provenance, qualité, droits, durée de conservation et contrôle des accès.
- **Organisation apprenante :** boucle entre expérience, explicitation, validation, diffusion et révision.

## 10. Registre provisoire des affirmations

| Affirmation | État | Preuve requise avant publication |
|---|---|---|
| L'article propose une couche d'expertise réutilisable par les systèmes d'IA | Rapporté par plusieurs résumés | Texte original et définition exacte |
| Le cadre comporte cinq niveaux | Rapporté par les notices | Texte original, intitulés et descriptions |
| Les cinq catégories sont institution, processus, jugement, intuition et culture | Une reprise secondaire seulement | Confirmation directe dans l'article |
| Le cadre est construit par encode, align, compound | Rapporté par plusieurs notices | Étapes, opérations et exemples exacts |
| Une métrique est associée à chaque niveau | Rapporté par les notices | Noms, définitions, formule, données et limites |
| La couche constitue un avantage concurrentiel | Thèse de l'autrice / hypothèse stratégique | Définition de l'avantage et éléments empiriques |
| La formalisation améliore la qualité des décisions | Hypothèse à tester | Évaluation comparative sur tâches réelles et représentatives |

## 11. Sources publiques repérées

1. **Source primaire à consulter :** Janna Lipenkova, *Towards Data Science*, 14 décembre 2026. https://towardsdatascience.com/turn-company-knowledge-into-an-ai-advantage-with-a-5-level-expertise-layer/
2. **Notice de Muck Rack :** *Towards Data Science*, entrée de l'article et extrait introductif attribué à Janna Lipenkova. https://muckrack.com/media-outlet/towardsdatascience
3. **Syndication Codú :** notice de l'article, autrice, date et résumé « five levels » / « encode, align, compound ». https://www.codu.co/s/towards-data-science/turn-company-knowledge-into-an-ai-advantage-with-a-5-level-expertise-layer-4N3vSKY
4. **Reprise secondaire :** index d'articles Towards Data Science sur FreeNewsAPI, qui rapporte les cinq catégories institution, processus, jugement, intuition et culture. https://freenewsapi.ai/sources/towardsdatascience-com

Les sources 2 à 4 sont des instruments de repérage. Elles ne doivent pas être citées comme preuve des détails du cadre si l'article original est disponible.

## 12. Travail restant

- [ ] Récupérer et lire l'article original intégral.
- [ ] Confirmer les intitulés, définitions et relations entre les cinq niveaux.
- [ ] Relever les métriques exactes et vérifier leur interprétation.
- [ ] Extraire les exemples et distinguer les affirmations empiriques des propositions conceptuelles.
- [ ] Identifier les sources primaires citées par l'autrice.
- [ ] Comparer le cadre à des travaux établis sur la gestion des connaissances, les connaissances tacites, l'apprentissage organisationnel, la mémoire organisationnelle et la gouvernance des systèmes IA.
- [ ] Décider si l'article mérite un développement autonome ou une articulation à une série sur les architectures de connaissance pour l'IA.
- [ ] Faire relire le plan et les claims avant rédaction.
- [ ] Ne créer aucun article public ni statut de publication avant validation humaine.

## 13. Décision éditoriale provisoire

**Conserver comme piste à fort potentiel, sans lancer la rédaction de l'article.** L'intérêt principal n'est pas de reprendre un modèle à cinq cases, mais d'expliquer le passage de documents consultables à une expertise contextualisée, vérifiable, gouvernée et maintenable. La valeur de cette piste dépendra de la capacité à documenter précisément le modèle de l'autrice et à le confronter aux limites scientifiques, organisationnelles et techniques de la formalisation du savoir tacite.


## 14. Complément d'audit d'accès — 16 décembre 2026

### Ce qui a été vérifié depuis la première version

- L'ouverture de la page originale par l'outil de consultation web échoue avec un refus explicite lié à `robots.txt`. Ce constat décrit le comportement de notre outil automatisé ; il ne signifie pas que l'article soit payant ou inaccessible à un lecteur dans un navigateur ordinaire.
- La notice Codú a été ouverte directement. Elle ne contient que le titre, la date, l'autrice, un résumé de deux phrases et un lien vers l'original. Elle ne reproduit pas l'article.
- La page de présentation FreeNewsAPI expose un endpoint de recherche et documente le paramètre `full_text=true`. La documentation de l'API précise que chaque appel exige une clé API (`Authorization: Bearer`) et que ce paramètre demande le corps de l'article dans le champ `text`. L'appel direct à l'endpoint depuis notre outil de consultation n'a pas permis de récupérer la réponse JSON. Aucune clé API n'est disponible dans ce contexte ; cette piste n'a donc pas été exécutée.
- Une incohérence documentaire a été observée : la page de présentation du fournisseur a affiché, lors d'une consultation, une indication « sans clé », alors que sa documentation détaillée affirme explicitement qu'une clé est obligatoire depuis le 1er novembre 2026. Pour l'accès effectif, la documentation de l'endpoint prévaut ; la page marketing/catalogue est susceptible d'être mise en cache ou désynchronisée.

### Conclusion d'accès corrigée

L'obstacle rencontré est un blocage de l'accès automatisé à la page source, et non un paywall établi. Les voies de syndication vérifiées ne fournissent pas le texte intégral. La piste FreeNewsAPI est techniquement documentée mais reste inaccessible sans clé et n'a pas été testée avec authentification.

**Statut documentaire inchangé : source primaire non lue.** Les cinq intitulés détaillés, les métriques et les exemples propres à l'autrice restent non vérifiés. Ne pas les présenter comme le contenu exact de l'article.

### Sources et preuves de ce complément

1. Documentation de l'endpoint FreeNewsAPI, notamment les sections « Authentication », « full_text » et FAQ : https://freenewsapi.ai/docs/search
2. Page catalogue FreeNewsAPI pour Towards Data Science : https://freenewsapi.ai/sources/towardsdatascience-com
3. Notice Codú effectivement ouverte : https://www.codu.co/s/towards-data-science/turn-company-knowledge-into-an-ai-advantage-with-a-5-level-expertise-layer-4N3vSKY

### Prochaine étape raisonnable

Obtenir le texte de l'article par une voie autorisée : lecture fournie par l'utilisateur (copie ou export), accès navigateur humain puis partage du texte utile, ou clé FreeNewsAPI fournie volontairement et utilisée conformément à ses conditions. Ne pas tenter de contourner le refus `robots.txt` ni de fabriquer une reconstruction à partir de résumés.


## 15. Récupération d'une version auteur — 16 décembre 2026

> **Mise à jour majeure :** les sections 1, 3, 10, 11, 12 et 13 ci-dessus décrivent l'état documentaire antérieur à cette découverte. En cas de contradiction, la présente section prévaut. La source primaire n'est plus considérée comme entièrement inaccessible : une version publiée par l'autrice sur son compte Medium a été retrouvée et lue.

### 15.1 Source auteur retrouvée

Dr. Janna Lipenkova, **“The Expertise Layer: How to turn your company’s knowledge into an AI advantage”**, Medium, 27 novembre 2026, 8 min de lecture.

URL : https://medium.com/@jannalipenkova/the-expertise-layer-how-to-turn-your-companys-knowledge-into-an-ai-advantage-f901170c6b19

La page Medium attribue explicitement le texte à Dr. Janna Lipenkova et expose l'article complet. Son titre diffère légèrement du titre TDS fourni (« Turn Company Knowledge Into an AI Advantage With a 5-Level Expertise Layer ») et sa date est antérieure (27 novembre contre 14 décembre). Il s'agit d'une version auteur substantiellement correspondante : même proposition, mêmes cinq niveaux, même cycle en trois phases, mêmes exemples et formulations. **À confirmer si nécessaire :** si la republication TDS contient des modifications éditoriales non présentes dans la version Medium. La version TDS elle-même reste bloquée pour notre outil par `robots.txt`.

### 15.2 Taxonomie exacte des cinq niveaux

La taxonomie rapportée par les reprises secondaires et utilisée dans la première version du dossier était incorrecte. L'article auteur présente :

| Niveau | Définition donnée par l'autrice | Objets / représentations |
|---|---|---|
| 1. Informed | Éléments probants actuels | Documents textuels, données semi-structurées |
| 2. Structured | Concepts et relations du domaine | Taxonomies, ontologies, graphes de connaissances |
| 3. Procedural | Manière dont le travail est réalisé | Workflows, playbooks, processus |
| 4. Contextual | Situation propre à l'entreprise | Stratégie, portefeuille, contraintes |
| 5. Judgement | Décisions humaines prises en situation opérationnelle, réutilisées comme critères et précédents | Décisions, arbitrages et précédents documentés |

L'autrice avance comme règle générale que les niveaux les plus avancés mobilisent davantage de connaissances tacites et souvent propriétaires. Il faut présenter cela comme une heuristique du cadre, non comme une loi universelle ni comme une échelle psychométrique validée.

### 15.3 Thèse et motivation

L'argument central est que les modèles d'IA deviennent accessibles à tous, tandis que l'expertise située d'une organisation pourrait constituer un actif différenciant. Cette expertise est fragilisée par le départ des salariés, le renouvellement des effectifs, l'évolution de l'environnement et la dispersion de l'information dans des outils individuels.

L'article mobilise notamment :
- une estimation d'Ocean Tomo selon laquelle les actifs immatériels représenteraient environ 92 % de la valeur de marché du S&P 500, contre 17 % en 1975 ;
- une donnée Microsoft Work Trend Index 2024 selon laquelle 78 % des utilisateurs apporteraient leurs propres outils d'IA au travail ;
- une observation issue de l'AI Radar de l'autrice : environ un quart de 158 cas d'usage métier encoderaient de l'expertise au-delà des documents.

Ces chiffres sont des affirmations rapportées par l'autrice et doivent être vérifiés à leurs sources originales avant toute reprise dans un article Knowledge Stories. Leur périmètre, leur méthode et leur date doivent être explicités.

### 15.4 Exemples mobilisés par l'autrice

**Rockwell Automation — maintenance industrielle.** L'article décrit une usine de Singapour où des techniciens expérimentés ont explicité des savoir-faire de terrain (solutions pratiques, raccourcis, décisions) qui ont été associés à la documentation formelle pour alimenter un assistant IA de maintenance. L'autrice rapporte une baisse du temps moyen de réparation de 18 à 12 minutes, en renvoyant à Microsoft. Ce cas doit être traité comme une illustration rapportée, pas comme une preuve causale indépendante : retrouver l'étude ou le témoignage Microsoft, le protocole, la période, le nombre d'interventions et les facteurs concomitants.

**Morgan Stanley — rapprochement P&L.** L'article décrit une configuration où les humains restent dans la boucle et où leurs décisions sont progressivement converties en règles réutilisables. Le temps de travail par portefeuille serait passé de six heures au maximum à deux ou trois heures. La source citée est VentureBeat via AI Radar. Même réserve : vérifier la source primaire et le périmètre de mesure avant de présenter le chiffre comme un résultat démontré.

### 15.5 Le cycle de construction : encode → align → compound

L'article distingue trois phases, et non trois étapes d'une simple ingestion documentaire.

**Phase 1 — Encode.** Experts métier et équipe technique font émerger, structurent et encodent la connaissance. Le travail est décrit comme un effort initial concentré. Deux principes :
- établir un langage partagé entre experts métier, technologie et direction ;
- raisonner en techniques de représentation plutôt qu'en produits : taxonomies, graphes, retrieval curaté, conception de workflows, règles, mémoire d'agents, etc.

**Mesure proposée :** constituer avant mise en production un jeu fixe de cas réels avec réponses de référence, puis faire évaluer par des experts les sorties du système avec et sans la couche d'expertise. Le gain par rapport à la baseline générique constitue la première mesure de contribution.

**Phase 2 — Align.** En production, les experts travaillent avec le système et le corrigent, le notent ou passent outre ses recommandations. L'interface doit rendre ces retours exploitables et les réinjecter dans la couche. L'autrice souligne l'importance de la collaboration humain-IA, de l'UX, des compétences IA des experts, des incitations et de la transparence.

**Mesures proposées :** fréquence des corrections et overrides, part des retours effectivement intégrés, évolution de la qualité sur le jeu de test initial, indicateurs avancés tels que le temps par tâche. L'autrice s'attend à une diminution des overrides et à une augmentation de la part des décisions capturées ; cette attente doit être nuancée : moins d'overrides peut aussi signaler une moindre vigilance, une interface plus contraignante ou une dégradation de la capacité de contestation.

**Phase 3 — Compound.** Le flux de connaissance devient bidirectionnel : les experts enrichissent le système, mais celui-ci peut aussi détecter et faire remonter de nouveaux signaux pour enrichir les représentations existantes. L'exemple donné est l'enrichissement quotidien d'un graphe de connaissances R&D.

**Mesures proposées :** résultats métier finaux (coût, revenus, résultats clients), résilience organisationnelle (intégration plus rapide des nouveaux salariés, dépendance réduite à quelques experts) et temps consacré par les experts à alimenter la couche. Le « compound effect » est décrit comme une hausse durable de la valeur alors que le temps expert reste stable ou diminue.

La couche n'est jamais considérée comme terminée : elle nécessite un processus continu de collecte des retours, de revue régulière et un responsable identifié. L'article propose une progression de l'intégration technique : connaissances dans les prompts, retrieval sur des sources curatées, puis fine-tuning lorsque les connaissances sont suffisamment stables et que le coût est justifié.

### 15.6 Analyse critique à renforcer

1. **Les cinq niveaux ne sont pas nécessairement une hiérarchie linéaire.** Les catégories décrivent des formes de connaissance différentes, mais l'article ne démontre pas qu'une organisation doive les construire dans cet ordre ni que chaque niveau présuppose complètement le précédent.
2. **Le passage du tacite à l'explicite est sous-spécifié.** L'article affirme que le jugement opérationnel peut être enregistré et réutilisé comme critère ou précédent, mais ne décrit pas suffisamment comment préserver le contexte, l'incertitude, les désaccords, les contraintes temporelles et les conditions de validité d'une décision.
3. **Une décision passée n'est pas une règle générale.** Transformer des décisions en critères réutilisables exige de distinguer précédent, exception, règle, préférence locale et erreur. Une procédure de dépréciation et de révocation est nécessaire.
4. **Le feedback n'est pas automatiquement un signal d'apprentissage fiable.** Un override peut être correct, erroné, prudent, opportuniste ou imposé par l'interface. Il faut capturer la raison, l'issue ultérieure et la qualité du retour, pas seulement le nombre de corrections.
5. **Le flywheel peut amplifier les erreurs.** Si le système enrichit lui-même la couche, il faut provenance, validation, détection de dérive, seuils de publication, audit et séparation entre hypothèse générée et connaissance validée.
6. **Les métriques proposées ne suffisent pas à établir la causalité.** Une amélioration avant/après peut provenir de changements d'équipe, de volume, de saisonnalité, d'outillage ou de sélection des cas. Prévoir des comparateurs, des cohortes, une analyse des coûts d'erreur et, lorsque possible, une évaluation contrôlée.
7. **La propriété de l'expertise ne se réduit pas à son encodage.** Les droits d'accès, la confidentialité, la propriété intellectuelle, le consentement des contributeurs, les rapports de pouvoir et les incitations conditionnent ce qui peut être capturé et réutilisé.
8. **La notion d'avantage concurrentiel est une thèse stratégique.** Le caractère propriétaire ou difficile à copier n'est pas démontré par le seul fait de structurer une base de connaissances ; il dépend de la qualité, de la spécificité, de la gouvernance, de l'intégration opérationnelle et de la capacité d'apprentissage.

### 15.7 Distinction entre contenu source et extrapolation éditoriale

| Élément | Statut |
|---|---|
| Les cinq niveaux Informed, Structured, Procedural, Contextual, Judgement | Présent explicitement dans la version auteur |
| Le cycle encode → align → compound | Présent explicitement |
| Les mesures par phase (baseline, corrections/overrides, valeur métier et résilience) | Présentes explicitement |
| Les cas Rockwell Automation et Morgan Stanley et les chiffres associés | Rapportés par l'autrice ; vérification indépendante requise |
| La nécessité de provenance, de dépréciation, de validation des feedbacks et de contrôle des enrichissements IA | Analyse critique et recommandations éditoriales ajoutées ici |
| L'idée d'une échelle universelle de maturité | Non établie par l'article ; ne pas lui attribuer cette thèse |

### 15.8 Sources de la version auteur et liens de vérification

- Version auteur sur Medium : https://medium.com/@jannalipenkova/the-expertise-layer-how-to-turn-your-companys-knowledge-into-an-ai-advantage-f901170c6b19
- Article TDS fourni initialement : https://towardsdatascience.com/turn-company-knowledge-into-an-ai-advantage-with-a-5-level-expertise-layer/
- Ocean Tomo (source citée pour la part des actifs immatériels) : lien dans l'article auteur.
- Microsoft Work Trend Index 2024 : lien dans l'article auteur.
- Microsoft, cas Rockwell Automation : lien dans l'article auteur.
- VentureBeat, cas Morgan Stanley : lien dans l'article auteur.
- Article de recherche sur le technology scouting : lien Frontiers fourni par l'article auteur.

### 15.9 Décision éditoriale révisée

**Le sujet peut désormais passer de la veille exploratoire à une véritable préparation d'article**, car le cadre et les exemples de l'autrice sont disponibles dans sa version auteur. Il ne faut toutefois pas rédiger un billet qui se contente de reformuler les cinq niveaux. L'angle distinctif de Knowledge Stories devrait être : comment représenter, évaluer et gouverner une expertise organisationnelle sans confondre documents, procédures, contexte et jugement — et sans transformer les décisions passées en vérités intemporelles.

Avant rédaction finale, vérifier les chiffres et les deux études de cas à leurs sources citées, examiner les travaux scientifiques sur les connaissances tacites et l'apprentissage organisationnel, puis concevoir un exemple fil rouge ou une petite évaluation reproductible.


### 15.10 Vérification des études de cas et correction des chiffres

Les liens de l'article auteur ont été suivis vers les sources citées. Ils apportent des précisions et révèlent une divergence à ne pas masquer.

**Rockwell Automation — Microsoft Source, 24 septembre 2026.**

La source Microsoft confirme l'existence d'un assistant de maintenance IA déployé depuis octobre 2025 dans l'usine de Singapour, nourri par les connaissances de techniciens expérimentés, les données des logiciels de fabrication et les manuels des machines. Les savoir-faire sont structurés notamment par symptôme, cause et réaction.

En revanche, la page Microsoft consultée ne confirme pas la baisse du temps moyen de réparation de 18 à 12 minutes rapportée dans la version auteur. Elle rapporte d'autres indicateurs :
- baisse de 33 % des temps d'arrêt machine, selon le directeur du site ;
- baisse d'environ 25 % des coûts de service et de pièces, selon le suivi interne de Rockwell ;
- réduction estimée du temps d'intégration des nouveaux techniciens de neuf à trois mois.

Ces chiffres ne sont pas interchangeables : downtime, coût de maintenance, temps de réparation et temps de montée en compétence sont des variables distinctes. La source Microsoft attribue également les gains de l'usine à plusieurs capacités IA, dont un système de contrôle qualité multi-agents et de la maintenance prédictive ; il serait donc incorrect d'attribuer tous les gains au seul assistant de maintenance ou à la seule formalisation de l'expertise.

**Décision éditoriale :** ne pas reprendre « 18 à 12 minutes » sans retrouver une source distincte qui le documente. Si l'exemple est conservé, citer les indicateurs Microsoft avec leur attribution et leurs réserves.

Source : Lim Ai Leen, Microsoft Source, 24 septembre 2026, https://news.microsoft.com/source/features/digital-transformation/rockwell-automation-pairs-ai-with-decades-of-shop-floor-know-how-so-workers-can-solve-glitches-faster/

**Morgan Stanley — VentureBeat, 30 juin 2026.**

La source VentureBeat confirme le cas FIXR de rapprochement P&L : le traitement d'un portefeuille, qui pouvait prendre jusqu'à six heures, est ramené à deux ou trois heures selon Todd Johnson, Managing Director chez Morgan Stanley. L'article rapporte environ 100 contrôleurs concernés et une économie agrégée d'environ 1 500 heures par semaine.

Le mécanisme décrit est pertinent pour le dossier : agents spécialisés, apprentissage à partir du comportement des contrôleurs, règles durables extraites de motifs répétés, approbation/correction humaine et maintien de la responsabilité humaine. VentureBeat précise aussi que Morgan Stanley a cartographié les processus avant d'introduire les agents et a limité le recours au jugement du modèle lorsque des règles déterministes étaient possibles.

**Réserve :** il s'agit d'un témoignage d'entreprise rapporté par la presse, non d'une évaluation indépendante publiée avec protocole et données brutes. Présenter les résultats comme des chiffres déclarés par Morgan Stanley, pas comme une preuve expérimentale généralisable.

Source : Taryn Plumb, VentureBeat, 30 juin 2026, https://venturebeat.com/orchestration/morgan-stanley-cut-its-riskiest-reconciliation-job-in-half-by-making-its-agents-less-autonomous/

**Microsoft Work Trend Index 2024.**

La source officielle confirme exactement que 78 % des utilisateurs d'IA interrogés apportent leurs propres outils d'IA au travail. Le dénominateur est donc les utilisateurs d'IA, pas l'ensemble des salariés. Le rapport repose notamment sur une enquête de 31 000 personnes dans 31 pays, complétée par des signaux LinkedIn et Microsoft 365. Il s'agit d'un résultat d'enquête de 2024 ; ne pas le présenter comme une mesure actuelle de 2026.

Source : Microsoft, 8 mai 2024, https://blogs.microsoft.com/blog/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/

### 15.11 Bilan documentaire révisé

- **Source conceptuelle :** version auteur Medium lue intégralement ; source primaire attribuable à l'autrice.
- **Version TDS fournie :** toujours non accessible directement par l'outil automatisé ; la correspondance avec la version Medium est forte, mais d'éventuelles différences éditoriales ne sont pas vérifiées.
- **Taxonomie :** désormais confirmée à partir de la version auteur ; remplacer partout la reconstruction initiale par Informed, Structured, Procedural, Contextual, Judgement.
- **Cas Rockwell :** exemple vérifié dans une source Microsoft liée par l'autrice ; divergence sur l'indicateur 18 → 12 minutes, à exclure tant qu'une autre preuve n'est pas retrouvée.
- **Cas Morgan Stanley :** exemple et chiffres principaux confirmés dans la source VentureBeat citée ; témoignage journalistique, pas évaluation indépendante.
- **Données de contexte :** le chiffre Microsoft 78 % est confirmé avec son dénominateur exact ; le chiffre Ocean Tomo et les données AI Radar restent à vérifier plus avant.


## 16. Confrontation à la littérature sur l'apprentissage et la mémoire organisationnels

### 16.1 Résultat principal de la confrontation

Le cadre des cinq niveaux de Lipenkova est utile comme **grille de couverture des objets de connaissance à rendre accessibles à des systèmes IA**. Il ne constitue pas, à lui seul, une théorie de l'apprentissage organisationnel, de la mémoire collective ou de la conversion du savoir tacite.

La distinction est importante :
- une taxonomie répond à « quelles formes de connaissance voulons-nous représenter ? » ;
- une théorie de la mémoire répond à « comment l'organisation acquiert-elle, conserve-t-elle et récupère-t-elle des traces de son passé ? » ;
- une théorie de l'apprentissage répond à « comment les expériences modifient-elles les connaissances, les routines et les pratiques ? » ;
- une architecture IA répond à « comment ces éléments sont-ils encodés, récupérés, interprétés et mobilisés dans une tâche donnée ? ».

Confondre ces quatre niveaux ferait passer une architecture de stockage et de récupération pour un mécanisme d'apprentissage validé.

### 16.2 Références structurantes

**Walsh & Ungson (1991) — Organizational Memory.** Leur article définit la mémoire organisationnelle à partir de processus d'acquisition, de rétention et de récupération de l'information, et examine aussi les possibilités de mésusage et d'abus. Il fournit un cadre pour penser la mémoire au-delà d'un dépôt documentaire : la connaissance est distribuée dans plusieurs lieux de rétention et peut être mobilisée de façon inadéquate. Le modèle des cinq niveaux peut aider à classifier certains contenus, mais ne décrit pas à lui seul les mécanismes de rétention, de perte, de récupération et de mauvais usage.

Référence : James P. Walsh & Gerardo R. Ungson (1991), “Organizational Memory”, *Academy of Management Review*, 16(1), 57–91. DOI : https://doi.org/10.5465/amr.1991.4278992

**Levitt & March (1988) — Organizational Learning.** Leur approche décrit l'apprentissage organisationnel comme dépendant de l'histoire, des routines et des objectifs : les organisations encodent des inférences tirées de leur expérience dans des routines qui orientent ensuite le comportement. Ce mécanisme est central pour le niveau Procedural, mais révèle aussi un risque : une routine peut conserver une leçon utile, ou fossiliser une interprétation erronée d'un événement passé. Une organisation peut apprendre lentement, de façon imprécise, ou s'adapter brutalement plutôt que progressivement.

Référence : Barbara Levitt & James G. March (1988), “Organizational Learning”, *Annual Review of Sociology*, 14, 319–338. DOI : https://doi.org/10.1146/annurev.so.14.080188.001535

**Nonaka (1994) — A Dynamic Theory of Organizational Knowledge Creation.** La création de connaissances organisationnelles est décrite comme un dialogue continu entre connaissances tacites et explicites, avec quatre modes d'interaction (socialisation, externalisation, combinaison, internalisation). Cela dépasse une logique de capture initiale : l'explicitation ne suffit pas, car les connaissances se transforment aussi dans l'expérience, la pratique et les interactions collectives.

Référence : Ikujiro Nonaka (1994), “A Dynamic Theory of Organizational Knowledge Creation”, *Organization Science*, 5(1), 14–37. DOI : https://doi.org/10.1287/orsc.5.1.14

**Nonaka & von Krogh (2009) — débat sur le savoir tacite.** Cet article revient sur les controverses relatives à la nature du savoir tacite et à sa conversion en savoir explicite. Il invite à ne pas traiter le tacite comme un simple contenu qui attendrait d'être verbalisé. La distinction tacite/explicite doit être maniée avec précaution et dans son contexte théorique.

Référence : Ikujiro Nonaka & Georg von Krogh (2009), “Tacit Knowledge and Knowledge Conversion: Controversy and Advancement in Organizational Knowledge Creation Theory”, *Organization Science*, 20(3), 635–652. DOI : https://doi.org/10.1287/orsc.1080.0412

**Kump et al. (2015) — connaissances déclaratives et non déclaratives.** Cette revue théorique souligne que les connaissances factuelles et événementielles (déclaratives) ne se développent pas de la même façon que les compétences et habitudes (non déclaratives). Les premières peuvent évoluer par communication et combinaison de représentations ; les secondes sont étroitement liées à la répétition de pratiques et à la formation de routines collectives. Les auteurs décrivent les organisations comme des structures de cognition distribuée, où les connaissances complémentaires de personnes différentes sont coordonnées dans l'action.

Conséquence directe : documenter une procédure ne reproduit pas automatiquement le savoir-faire nécessaire pour l'exécuter. Un entretien d'explicitation peut aider à recueillir une partie du savoir-faire, mais il ne remplace ni l'observation du travail, ni la pratique supervisée, ni l'évaluation de la performance en situation.

Référence : Barbara Kump, Johannes Moskaliuk, Ulrike Cress & Joachim Kimmerle (2015), “Cognitive foundations of organizational learning: re-introducing the distinction between declarative and non-declarative knowledge”, *Frontiers in Psychology*, 6, 1489. DOI : https://doi.org/10.3389/fpsyg.2015.01489. Article en accès ouvert.

**Leoni et al. (2024) — IA, gestion des connaissances et décision.** Cette étude exploratoire repose sur des entretiens semi-directifs auprès d'experts en gestion des connaissances et en IA de 52 organisations, majoritairement privées, grandes et à but lucratif. Elle propose un cadre reliant adoption de l'IA dans les processus de gestion des connaissances, facteurs d'influence et décision, avec une relation à la fois linéaire et rétroactive. Elle distingue trois rôles de l'IA dans la décision : automatisation, augmentation et soutien.

L'intérêt est de replacer les outils dans les processus organisationnels et leurs résultats, plutôt que de mesurer uniquement la qualité d'un moteur de recherche. La limite est explicite : l'étude est qualitative et exploratoire ; l'échantillon n'est pas statistiquement représentatif. Les auteurs demandent des études longitudinales et comparatives supplémentaires. Elle étaye l'importance des facteurs humains et organisationnels, mais ne prouve pas qu'une architecture particulière améliore causalement les décisions.

Référence : Luna Leoni, Ginetta Gueli, Marco Ardolino, Mateus Panizzon & Shivam Gupta (2024), “AI-empowered KM processes for decision-making: empirical evidence from worldwide organisations”, *Journal of Knowledge Management*, 28(11), 320–347. DOI : https://doi.org/10.1108/JKM-03-2024-0262. Licence CC BY 4.0.

### 16.3 Matrice de comparaison

| Dimension | Expertise Layer (Lipenkova) | Littérature organisationnelle | Implication pour la conception |
|---|---|---|---|
| Contenus | Cinq niveaux : Informed, Structured, Procedural, Contextual, Judgement | Connaissances déclaratives et non déclaratives, artefacts, routines, mémoire distribuée | Garder les cinq niveaux comme taxonomie de contenu, pas comme théorie exhaustive |
| Acquisition | Encode | Expérience, observation, socialisation, communication, explicitation | Prévoir plusieurs méthodes de capture, pas seulement l'ingestion de documents |
| Conservation | Couche d'expertise | Mémoire distribuée dans les artefacts, routines, structures et personnes | Documenter provenance, version, détenteur, durée de validité et dépendances |
| Transmission | Align et mise à disposition dans les outils | Communication, apprentissage social, imitation, pratique et formation | L'accès à une information ne garantit pas sa compréhension ni sa maîtrise |
| Transformation | Compound et enrichissement continu | Externalisation, combinaison, internalisation, apprentissage par l'expérience | Séparer mise à jour documentaire, apprentissage humain et modification d'une routine |
| Jugement | Décisions et précédents encodés | Décisions historiques, routines, interprétations et cognition distribuée | Un précédent doit conserver contexte, alternatives, désaccords, issue et conditions de réemploi |
| Validation | Benchmarks, feedback, métriques métier | Évaluation des routines et résultats dans le temps, comparaison aux objectifs | Mesurer le résultat réel et les coûts d'erreur, pas seulement l'adoption ou la satisfaction |
| Oubli / désapprentissage | Peu développé dans l'article | Perte de mémoire, obsolescence, désapprentissage et remplacement des routines | Prévoir explicitement révocation, dépréciation, archivage et révision |

### 16.4 Deux corrections conceptuelles à apporter au futur article

**Ne pas confondre tacite/explicite et déclaratif/non déclaratif.** Ces distinctions se recoupent, mais ne sont pas équivalentes. Une compétence peut être difficile à verbaliser, mais un savoir tacite n'est pas réductible à une compétence procédurale. Inversement, des connaissances déclaratives peuvent être partiellement tacites ou dépendre d'un arrière-plan pratique. Kump et al. (2015) expliquent précisément pourquoi ces distinctions doivent être séparées.

**Ne pas présenter les cinq niveaux comme une échelle naturelle de maturité.** Ils regroupent des catégories hétérogènes : des contenus (Informed), des structures conceptuelles (Structured), des modes d'action (Procedural), des paramètres de situation (Contextual) et des actes de décision (Judgement). Ils ne sont donc pas cinq quantités mesurables d'une même variable. Une organisation peut avoir un niveau élevé de structuration conceptuelle et une faible formalisation des procédures, ou l'inverse. Le modèle est plus solide comme grille de couverture que comme classement ordinal.

### 16.5 Modèle de conception enrichi proposé par Knowledge Stories

Pour éviter de transformer la taxonomie en architecture monolithique, représenter chaque élément de connaissance par un ensemble de dimensions transversales :

- **Type :** fait, concept, relation, règle, procédure, cas, décision, compétence observée, hypothèse ou convention.
- **Provenance :** source, auteur/contributeur, date de collecte, méthode de capture, preuve associée.
- **Contexte :** domaine, équipe, tâche, environnement, contraintes et conditions d'application.
- **Statut épistémique :** observé, rapporté, inféré, proposé, validé, contesté, réfuté ou obsolète.
- **Temporalité :** période de validité, version, date de révision, événement de remplacement ou de révocation.
- **Portée :** cas unique, équipe, processus, organisation, secteur ; conditions de généralisation.
- **Responsabilité :** propriétaire métier, validateur, autorité d'approbation et droits d'accès.
- **Usage :** information consultable, recommandation, règle exécutable, aide à la décision ou automatisation autorisée.
- **Retour :** correction, override, issue observée, coût d'erreur et décision de mise à jour.

Ce schéma est une proposition de conception dérivée de la confrontation des sources, pas un modèle validé par ces auteurs. Il permet de représenter les cinq niveaux sans leur imposer une hiérarchie et de préserver la distinction entre contenu, preuve, contexte et statut.

### 16.6 Protocole expérimental minimal pour l'exemple fil rouge

**Question :** l'ajout progressif de connaissances organisationnelles améliore-t-il la qualité des décisions d'escalade d'incidents, et à quel coût ?

Construire un jeu d'incidents anonymisés et autorisés, avec vérité terrain établie indépendamment par plusieurs experts. Pour chaque cas, consigner les désaccords et le niveau d'incertitude plutôt que forcer un consensus artificiel.

Comparer au minimum quatre conditions :
1. **Baseline documentaire :** procédure officielle uniquement.
2. **Connaissances structurées :** procédure + concepts, définitions et relations.
3. **Contexte et précédents :** condition 2 + contexte de l'incident + décisions passées annotées et bornées.
4. **Boucle de retour :** condition 3 + corrections et résultats issus d'un cycle antérieur, validés avant réutilisation.

Mesures primaires :
- sensibilité sur les incidents réellement graves ;
- taux de fausses alertes ;
- coût pondéré des faux négatifs et faux positifs ;
- calibration de l'incertitude, si le système produit une confiance exploitable ;
- qualité de la justification et traçabilité des éléments mobilisés.

Mesures opérationnelles :
- temps jusqu'à la décision ;
- fréquence et motif des overrides humains ;
- taux de décisions escaladées à tort ;
- taux de cas où la source récupérée est pertinente mais mal appliquée ;
- coût de maintenance et délai de mise à jour après changement de procédure.

Précautions méthodologiques :
- séparer les cas de conception, de validation et de test ;
- éviter les fuites entre cas similaires ;
- évaluer les systèmes dans un protocole identique et en aveugle lorsque possible ;
- faire noter les décisions par plusieurs évaluateurs indépendants ;
- tester sur des changements de contexte et des procédures obsolètes ;
- mesurer les performances par sous-groupe de cas, pas seulement en moyenne ;
- ne pas assimiler baisse des overrides à amélioration : elle peut aussi refléter une perte de vigilance ou une difficulté à contester le système.

Ce protocole est une proposition expérimentale à développer ; aucun résultat n'est revendiqué à ce stade.

### 16.7 Conséquence pour l'angle éditorial

L'angle devient plus distinctif et plus solide scientifiquement :

**« Une entreprise peut-elle apprendre de son expérience avec l'IA sans transformer sa mémoire en usine à certitudes ? »**

Progression pédagogique suggérée :
1. Partir d'une décision d'escalade où la procédure ne suffit pas.
2. Montrer les cinq catégories de l'Expertise Layer comme une grille de couverture.
3. Expliquer pourquoi mémoire organisationnelle et apprentissage ne se réduisent pas à une base documentaire.
4. Distinguer savoir déclaratif, savoir-faire et connaissance tacite.
5. Introduire les boucles d'expérience, de pratique et de désapprentissage.
6. Construire l'architecture de connaissance avec provenance, temporalité, statut et conditions d'usage.
7. Proposer le protocole comparatif pour évaluer la valeur de cette architecture.
8. Conclure sur la gouvernance : une organisation qui apprend doit pouvoir corriger, contester et oublier.

### 16.8 Sources scientifiques ajoutées

1. Walsh, J. P. & Ungson, G. R. (1991). “Organizational Memory”. *Academy of Management Review*, 16(1), 57–91. https://doi.org/10.5465/amr.1991.4278992
2. Levitt, B. & March, J. G. (1988). “Organizational Learning”. *Annual Review of Sociology*, 14, 319–338. https://doi.org/10.1146/annurev.so.14.080188.001535
3. Nonaka, I. (1994). “A Dynamic Theory of Organizational Knowledge Creation”. *Organization Science*, 5(1), 14–37. https://doi.org/10.1287/orsc.5.1.14
4. Nonaka, I. & von Krogh, G. (2009). “Tacit Knowledge and Knowledge Conversion: Controversy and Advancement in Organizational Knowledge Creation Theory”. *Organization Science*, 20(3), 635–652. https://doi.org/10.1287/orsc.1080.0412
5. Kump, B., Moskaliuk, J., Cress, U. & Kimmerle, J. (2015). “Cognitive foundations of organizational learning: re-introducing the distinction between declarative and non-declarative knowledge”. *Frontiers in Psychology*, 6, 1489. https://doi.org/10.3389/fpsyg.2015.01489
6. Leoni, L., Gueli, G., Ardolino, M., Panizzon, M. & Gupta, S. (2024). “AI-empowered KM processes for decision-making: empirical evidence from worldwide organisations”. *Journal of Knowledge Management*, 28(11), 320–347. https://doi.org/10.1108/JKM-03-2024-0262

### 16.9 État de validation

- [x] Références bibliographiques identifiées et résumés/abstracts consultés.
- [x] Article Kump et al. consulté en accès ouvert ; distinctions déclaratif/non déclaratif et connaissance/pratique examinées.
- [x] Article Leoni et al. consulté ; échantillon, méthode, résultats et limites vérifiés.
- [x] Références classiques Nonaka, Levitt & March, Walsh & Ungson identifiées via éditeurs académiques et résumés bibliographiques.
- [ ] Lecture intégrale et critique détaillée de tous les articles classiques.
- [ ] Vérifier les sources empiriques derrière les cas d'entreprise avant rédaction.
- [ ] Concevoir et tester le protocole expérimental avant de présenter des résultats.
