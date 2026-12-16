# Story blueprint — Une entreprise peut-elle apprendre de son expérience avec l'IA sans transformer sa mémoire en usine à certitudes ?

> **Statut :** proposition non validée. Ce document est un plan de travail, pas un article et pas une autorisation de publication.
>
> **Dossier de recherche associé :** `editorial/notes/expertise-layer-organisationnelle.md` (PR de préparation #642). Ce lien est interne au dépôt ; aucune dépendance publique à un dépôt privé n'est créée.

## 1. Brief éditorial

- **Question directrice :** À quelles conditions une organisation peut-elle rendre son expérience exploitable par des systèmes d'IA tout en évitant de figer des erreurs, de décontextualiser les décisions et de confondre mémoire et apprentissage ?
- **Pourquoi cette question mérite-t-elle une histoire ?** Les assistants d'entreprise sont souvent alimentés par des documents, mais une décision opérationnelle dépend aussi de concepts partagés, de procédures, du contexte et de précédents. La difficulté n'est pas seulement de retrouver une information : il faut déterminer si elle s'applique, avec quel statut, dans quelles conditions et sous quelle responsabilité.
- **Lecteur visé :** data scientists, ingénieurs IA/ML, architectes de systèmes d'information, responsables Knowledge Management et praticiens qui conçoivent des assistants métier.
- **Prérequis supposés :** connaître le fonctionnement général d'un assistant IA et la notion de document/recherche d'information. Aucun prérequis en théorie des organisations.
- **Prérequis à construire dans l'histoire :** distinguer donnée, information, connaissance, expertise, procédure, décision et apprentissage ; comprendre qu'un système de récupération ne garantit ni l'interprétation ni l'application correcte.
- **Promesse de compréhension :** le lecteur saura analyser une architecture de connaissance organisationnelle comme un système socio-technique gouverné, distinguer ses objets et ses mécanismes, puis concevoir une évaluation qui mesure la qualité des décisions plutôt que le seul volume de connaissances indexées.
- **Format :** article autonome ; série non justifiée à ce stade.
- **Périmètre :** gestion de l'expertise dans les systèmes IA d'entreprise ; mémoire organisationnelle ; apprentissage par les routines et la pratique ; validation, temporalité, provenance et gouvernance ; proposition d'un protocole d'évaluation.
- **Hors périmètre :** panorama exhaustif des architectures RAG, tutoriel d'implémentation d'un graphe de connaissances, comparaison de produits commerciaux, théorie générale de l'organisation apprenante, résultats expérimentaux non réalisés.
- **Niveau de profondeur :** essentiel avec approfondissements scientifiques facultatifs.

### Contribution distinctive envisagée

- **Traitement courant observé dans les sources consultées :** représenter les connaissances d'entreprise sous plusieurs formes et les rendre réutilisables par les systèmes d'IA ; l'article de Janna Lipenkova propose cinq catégories et un cycle encode → align → compound.
- **Tension insuffisamment visible :** classer ou stocker une connaissance ne démontre pas qu'une organisation a appris. Les procédures ne reproduisent pas à elles seules le savoir-faire ; les décisions passées peuvent être erronées ou hors contexte ; le feedback peut renforcer une erreur.
- **Apport de Knowledge Stories :** reconstruire les distinctions entre taxonomie, mémoire, apprentissage et architecture IA, puis proposer un protocole comparatif concret sur une tâche d'escalade d'incident.
- **Dispositif de découverte :** suivre un incident synthétique ambigu, puis comparer quatre configurations d'assistance dans un protocole proposé. Le cas fil rouge sert à expliquer les mécanismes ; il ne constitue pas à lui seul une expérience.
- **Preuve de valeur pédagogique :** le lecteur doit pouvoir auditer un précédent avant réemploi et spécifier les éléments minimaux d'une évaluation crédible. Il ne lui est pas demandé de concevoir une architecture complète ni de conduire une étude empirique.

## 2. Résultats d'apprentissage

À la fin, le lecteur pourra :

1. **Distinguer** une taxonomie de contenus, une mémoire organisationnelle, un mécanisme d'apprentissage et une architecture IA à partir d'exemples opérationnels.
2. **Analyser** une décision métier en séparant règle prescrite, procédure, contexte, précédent, jugement humain et compétence pratique.
3. **Concevoir** une représentation de connaissance qui conserve provenance, statut épistémique, contexte, temporalité, portée et responsabilité.
4. **Évaluer** une affirmation d'amélioration par un protocole comparatif, des métriques sensibles aux coûts d'erreur et des contrôles contre les fuites et la sur-généralisation.
5. **Transférer** ces distinctions à une situation différente où un précédent ou une procédure risque d'être appliqué hors de son domaine de validité.

Les objectifs 1–3 relèvent de la compréhension et de l'analyse ; l'objectif 4 de la conception méthodologique ; l'objectif 5 du transfert.

## 3. Choix du format

Un article autonome reste le meilleur format, mais le plan initial est trop segmenté pour devenir tel quel une suite de neuf grandes sections. Les neuf blocs détaillés ci-dessous sont des **unités de raisonnement** à regrouper en six mouvements narratifs : (1) le cas-problème et les objets de connaissance ; (2) la grille Expertise Layer ; (3) mémoire et apprentissage ; (4) réemploi contextualisé et gouvernance ; (5) évaluation ; (6) synthèse et transfert. Cette hiérarchie évite l'effet catalogue.

- **Parcours essentiel :** les six mouvements narratifs ; les neuf blocs servent de notes de construction, pas de promesse de neuf chapitres.
- **Branches facultatives :** détails sur Nonaka et la controverse tacite/explicite ; approfondissement sur les routines organisationnelles ; spécification avancée du protocole d'évaluation.
- **Dépendances :** distinguer récupération et décision avant mémoire et apprentissage ; établir ensuite les conditions de réemploi ; traiter l'évaluation après la définition de ce qui est réutilisé.

## 4. Carte de progression

| Étape | Question du lecteur | Objectif observable | Prérequis | Concepts | Relation vers la suite |
|---|---|---|---|---|---|
| 0 | Pourquoi deux personnes disposant de la même procédure prennent-elles des décisions différentes ? | Formuler les informations manquantes pour décider | Aucun | Incident, procédure, contexte, décision | Rend visible le problème de la connaissance incomplète |
| 1 | Quelles formes de connaissance faut-il distinguer ? | Classer des éléments concrets sans les confondre | Étape 0 | Fait, concept, relation, règle, procédure, cas, jugement | Prépare la grille des cinq catégories |
| 2 | Que propose l'Expertise Layer ? | Expliquer les cinq catégories et leurs limites | Étape 1 | Informed, Structured, Procedural, Contextual, Judgement | Montre la couverture, pas l'apprentissage |
| 3 | Une couche de connaissance est-elle une mémoire ? | Distinguer classification et acquisition/rétention/récupération | Étape 2 | Mémoire organisationnelle, artefacts, routines | Introduit la dimension temporelle |
| 4 | Stocker l'expérience signifie-t-il apprendre ? | Distinguer mémoire, apprentissage, pratique et désapprentissage | Étape 3 | Routines, savoir-faire, tacite/explicite, déclaratif/non déclaratif | Montre pourquoi le feedback doit être évalué |
| 5 | Comment éviter qu'un précédent devienne une règle universelle ? | Identifier les métadonnées et conditions de réemploi nécessaires | Étapes 1–4 | Provenance, statut, contexte, temporalité, portée, responsabilité | Prépare la conception d'une architecture gouvernée |
| 6 | Comment tester l'utilité de cette architecture ? | Décrire un protocole comparatif et choisir les métriques | Étape 5 | Baseline, ablation, coût d'erreur, calibration, overrides | Relie les concepts à une preuve empirique possible |
| 7 | Qui peut corriger, contester ou retirer une connaissance ? | Définir les responsabilités et le cycle de vie | Étapes 5–6 | Gouvernance, accès, révocation, dépréciation, audit | Ferme la boucle sans prétendre qu'elle s'auto-entretient |
| 8 | Que faut-il retenir ? | Réutiliser la grille sur un nouveau cas et identifier les limites | Toutes | Synthèse et transfert | Vérifie les objectifs |

## 5. Squelette détaillé

### 1. Même procédure, décisions différentes

- **Rôle dans le parcours :** intuition / problème.
- **Question locale :** pourquoi la procédure officielle ne suffit-elle pas toujours à décider ?
- **Objectif observable :** identifier au moins quatre facteurs autres que le texte de la procédure qui peuvent changer une décision.
- **Prérequis :** aucun.
- **Concepts introduits :** incident, gravité, procédure prescrite, contexte opérationnel, décision.
- **Concepts réutilisés :** aucun.
- **Étapes du raisonnement :**
  1. Présenter un incident informatique ambigu : symptômes incomplets, service touché, historique partiel.
  2. Deux opérateurs appliquent la même procédure mais ne disposent pas du même contexte ni de la même expérience.
  3. Montrer que la question n'est pas seulement « quelle règle retrouver ? », mais « quelle règle s'applique à ce cas, et pourquoi ? ».
- **Claims et preuves publiques :** scène explicitement construite comme exemple pédagogique, non comme incident réel ; ne pas lui attribuer de fréquence ou de statistique.
- **Démonstration ou calcul à développer :** aucun calcul ; tableau comparant les informations disponibles aux deux opérateurs.
- **Exemple vérifiable :** mini-cas synthétique avec faits connus, informations manquantes et décision attendue.
- **Contre-exemple / limite / idée fausse :** ne pas suggérer que l'intuition de l'opérateur expérimenté est nécessairement meilleure.
- **Média envisagé et fonction pédagogique :** deux colonnes « même procédure / contextes différents » ; rendre visible la différence d'information sans hiérarchiser les personnes.
- **Transition vers la suite :** nommer les formes de connaissance qui manquent à la procédure.
- **Critère de sortie :** le lecteur sait citer faits, règles, contexte, précédents et jugement comme objets distincts.
- **Statut :** essentiel ; exemple à concevoir et relire.

### 2. De quoi parle-t-on quand on dit « connaissance » ?

- **Rôle dans le parcours :** définition / clarification.
- **Question locale :** les documents, concepts, règles et compétences sont-ils le même type d'objet ?
- **Objectif observable :** classer correctement une liste d'artefacts et expliquer les cas ambigus.
- **Prérequis :** section 1.
- **Concepts introduits :** fait, concept, relation, règle, procédure, cas, décision, compétence observée, convention, hypothèse.
- **Concepts réutilisés :** procédure, contexte, jugement.
- **Étapes du raisonnement :**
  1. Distinguer un énoncé factuel d'un concept qui organise plusieurs faits.
  2. Distinguer une procédure prescrite d'une trace de ce qui a réellement été fait.
  3. Distinguer une décision passée de la règle générale qu'on pourrait être tenté d'en déduire.
- **Claims et preuves publiques :** distinctions de travail proposées pour la pédagogie ; ne pas les présenter comme une ontologie universelle.
- **Démonstration ou calcul à développer :** exercice de classement avec plusieurs réponses discutables à justifier.
- **Exemple vérifiable :** « seuil d'alerte », « dépend de », « procédure de triage », « décision d'escalade du cas A », « geste technique observé ».
- **Contre-exemple / limite / idée fausse :** un même artefact peut contenir plusieurs types d'objets ; le classement dépend de l'usage et du niveau d'analyse.
- **Média envisagé et fonction pédagogique :** matrice « artefact / type de connaissance / ce qu'il ne permet pas de conclure ».
- **Transition vers la suite :** introduire le cadre à cinq catégories comme grille de couverture proposée par l'autrice.
- **Critère de sortie :** le lecteur distingue au moins règle, procédure, précédent et compétence.
- **Statut :** essentiel ; terminologie à harmoniser lors de la rédaction.

### 3. Les cinq catégories de l'Expertise Layer : une grille, pas une échelle

- **Rôle dans le parcours :** présentation / comparaison critique.
- **Question locale :** que cherche à couvrir le modèle de Lipenkova ?
- **Objectif observable :** restituer les cinq catégories sans les transformer en niveaux de maturité.
- **Prérequis :** section 2.
- **Concepts introduits :** Informed, Structured, Procedural, Contextual, Judgement.
- **Concepts réutilisés :** faits, concepts, procédures, contexte et décisions.
- **Étapes du raisonnement :**
  1. Présenter Informed comme éléments probants et informations actuelles.
  2. Présenter Structured comme concepts et relations du domaine.
  3. Présenter Procedural comme manières de réaliser le travail.
  4. Présenter Contextual comme stratégie, portefeuille, contraintes et situation propres à l'entreprise.
  5. Présenter Judgement comme décisions humaines contextualisées et précédents.
  6. Montrer que ces catégories sont hétérogènes et peuvent se chevaucher.
- **Claims et preuves publiques :** cadre attribué à Janna Lipenkova ; source auteur Medium consultée ; version TDS du 14 décembre 2026 non directement accessible lors de l'ingestion, différences éditoriales possibles non vérifiées.
- **Démonstration ou calcul à développer :** classer les éléments du cas d'incident dans les cinq catégories, autoriser les recouvrements et signaler les éléments qui ne rentrent pas proprement dans une seule catégorie.
- **Exemple vérifiable :** tableau appliqué au même incident fil rouge.
- **Contre-exemple / limite / idée fausse :** les cinq catégories ne sont pas cinq quantités d'une même variable ; ne pas en déduire un score de maturité ou une hiérarchie universelle.
- **Média envisagé et fonction pédagogique :** diagramme à cinq familles non ordonnées, avec relations croisées ; éviter une pyramide ou une progression ascendante.
- **Transition vers la suite :** une taxonomie indique ce qu'on veut représenter, mais pas comment l'organisation se souvient ni apprend.
- **Critère de sortie :** le lecteur peut expliquer pourquoi « niveau 5 » ne signifie pas automatiquement « organisation plus mature ».
- **Statut :** essentiel ; taxonomie confirmée dans la version auteur, comparaison exacte TDS/Medium à vérifier.

### 4. Une taxonomie n'est pas une mémoire organisationnelle

- **Rôle dans le parcours :** distinction / approfondissement.
- **Question locale :** où une organisation conserve-t-elle réellement les traces de son expérience ?
- **Objectif observable :** distinguer classification des contenus et processus d'acquisition, rétention et récupération.
- **Prérequis :** section 3.
- **Concepts introduits :** mémoire organisationnelle, artefacts, structures, routines, récupération, mésusage.
- **Concepts réutilisés :** catégories de connaissance.
- **Étapes du raisonnement :**
  1. Présenter la mémoire comme processus et distribution de traces, pas comme un simple répertoire.
  2. Relier le cadre de Walsh et Ungson à l'acquisition, la rétention et la récupération.
  3. Montrer qu'une information peut être conservée mais introuvable, retrouvée mais mal interprétée, ou réutilisée abusivement.
- **Claims et preuves publiques :** Walsh & Ungson (1991), abstract et référence bibliographique consultés ; lecture intégrale à compléter avant rédaction détaillée.
- **Démonstration ou calcul à développer :** cycle simple acquisition → rétention → récupération, avec points de perte et de mésusage.
- **Exemple vérifiable :** procédure remplacée mais encore présente dans un ancien espace documentaire.
- **Contre-exemple / limite / idée fausse :** le modèle de Walsh & Ungson ne doit pas être réduit à une architecture logicielle ni présenté comme une spécification de base de données.
- **Média envisagé et fonction pédagogique :** diagramme du cycle mémoire, distinct du diagramme des cinq catégories.
- **Transition vers la suite :** conserver une trace d'une expérience ne signifie pas que les pratiques ont changé.
- **Critère de sortie :** le lecteur distingue rétention d'information et modification d'une routine.
- **Statut :** essentiel ; source académique à relire intégralement.

### 5. Stocker l'expérience n'est pas apprendre

- **Rôle dans le parcours :** mécanisme / limite.
- **Question locale :** comment l'expérience modifie-t-elle les connaissances et les pratiques ?
- **Objectif observable :** expliquer pourquoi une procédure documentée ne reproduit pas automatiquement le savoir-faire.
- **Prérequis :** section 4.
- **Concepts introduits :** apprentissage organisationnel, routines, pratique, savoir tacite/explicite, connaissances déclaratives/non déclaratives, désapprentissage.
- **Concepts réutilisés :** mémoire, procédure, jugement.
- **Étapes du raisonnement :**
  1. Expliquer le rôle des routines et de l'histoire dans Levitt & March.
  2. Présenter avec prudence la dynamique tacite/explicite de Nonaka.
  3. Distinguer explicitement tacite/explicite de déclaratif/non déclaratif à partir de Kump et al.
  4. Montrer que l'observation, la pratique et la coordination peuvent être nécessaires à l'acquisition d'un savoir-faire.
  5. Introduire le risque de fossilisation d'une routine ou d'un précédent erroné.
- **Claims et preuves publiques :** Levitt & March (1988), Nonaka (1994), Nonaka & von Krogh (2009), Kump et al. (2015). Niveau de lecture inégal : article Kump et al. consulté intégralement ; pour les autres, abstracts/résumés consultés, lecture intégrale et critique encore requises.
- **Démonstration ou calcul à développer :** comparer « connaître la procédure » et « exécuter correctement le geste » dans un cas de diagnostic.
- **Exemple vérifiable :** une procédure de triage ne transmet pas nécessairement la capacité à reconnaître un signal faible.
- **Contre-exemple / limite / idée fausse :** ne pas opposer mécaniquement connaissances tacites et explicites ; ne pas réduire le tacite à l'intuition ou au procédural.
- **Média envisagé et fonction pédagogique :** tableau comparatif à deux colonnes — « déclaratif / non déclaratif » et « explicite / tacite » — avec définitions, exemples et avertissement sur leurs usages théoriques distincts. Ne pas dessiner une matrice 2×2 qui laisserait croire à une orthogonalité stricte ou à des cases exhaustives.
- **Transition vers la suite :** si les connaissances changent et restent situées, il faut préserver les conditions de leur réemploi.
- **Critère de sortie :** le lecteur explique pourquoi documenter une pratique ne suffit pas à démontrer l'apprentissage.
- **Statut :** essentiel ; approfondissement scientifique à consolider.

### 6. Une connaissance réutilisable doit garder son contexte

- **Rôle dans le parcours :** conception / application.
- **Question locale :** comment empêcher qu'un cas passé soit traité comme une règle universelle ?
- **Objectif observable :** spécifier les métadonnées minimales d'un élément de connaissance et expliquer leur utilité.
- **Prérequis :** sections 2 à 5.
- **Concepts introduits :** provenance, statut épistémique, contexte, temporalité, portée, responsabilité, usage, retour.
- **Concepts réutilisés :** précédent, procédure, décision, apprentissage.
- **Étapes du raisonnement :**
  1. Reprendre une décision passée et montrer ce qui manque si elle est stockée sans contexte.
  2. Ajouter la provenance et le statut : observé, rapporté, inféré, proposé, validé, contesté, réfuté ou obsolète.
  3. Ajouter période de validité, portée, propriétaire et droits d'accès.
  4. Distinguer connaissance consultable, recommandation, règle exécutable et automatisation autorisée.
  5. Décrire correction, révocation, dépréciation et archivage.
- **Claims et preuves publiques :** proposition de conception de Knowledge Stories issue de la synthèse ; ne pas l'attribuer aux auteurs cités ni la présenter comme standard validé.
- **Démonstration ou calcul à développer :** exemple de fiche de connaissance avant/après enrichissement des métadonnées.
- **Exemple vérifiable :** précédent d'incident valable uniquement pour une version donnée d'un service et une configuration particulière.
- **Contre-exemple / limite / idée fausse :** davantage de métadonnées ne garantit pas la vérité ; les champs peuvent être incomplets, faux ou coûteux à maintenir.
- **Média envisagé et fonction pédagogique :** fiche annotée et schéma de cycle de vie ; fournir une version textuelle accessible.
- **Transition vers la suite :** ces garanties sont des choix de conception ; leur valeur doit être testée.
- **Critère de sortie :** le lecteur peut justifier les champs requis pour réutiliser un précédent.
- **Statut :** essentiel ; modèle proposé, à prototyper et critiquer.

### 7. Comment mesurer si la couche améliore les décisions ?

- **Rôle dans le parcours :** méthode / évaluation.
- **Question locale :** comment distinguer une amélioration réelle d'un système simplement plus bavard ou plus riche en documents ?
- **Objectif observable :** construire un protocole comparatif avec baseline, conditions progressives, métriques et contrôles.
- **Prérequis :** section 6.
- **Concepts introduits :** baseline, comparaison contrôlée, séparation conception/validation/test, sensibilité, faux positifs, faux négatifs, calibration, coût d'erreur, override.
- **Concepts réutilisés :** provenance, contexte, décision, feedback.
- **Étapes du raisonnement :**
  1. Définir une tâche d'escalade d'incident et une vérité terrain établie indépendamment, en conservant les désaccords experts.
  2. Comparer procédure seule ; procédure + connaissances structurées ; condition précédente + contexte et précédents bornés ; condition précédente + retours validés.
  3. Mesurer sensibilité sur incidents graves, fausses alertes, coût pondéré des erreurs, calibration et traçabilité.
  4. Mesurer temps, motifs d'override, erreurs d'application, coût de maintenance et délai de mise à jour.
  5. Contrôler fuites, cas similaires, évaluateurs, changements de contexte et procédures obsolètes.
- **Claims et preuves publiques :** Leoni et al. (2024) fournit une étude qualitative exploratoire sur 52 organisations, pas une preuve causale de l'efficacité de cette architecture. Les résultats d'entreprise Rockwell et Morgan Stanley sont des cas rapportés, non des évaluations contrôlées de ce protocole.
- **Démonstration ou calcul à développer :** matrice de confusion sur un mini-jeu entièrement fictif, uniquement pour expliquer sensibilité et faux positifs ; afficher explicitement les effectifs et ne pas présenter ces nombres comme des résultats. Définir les coûts d'erreur avec les parties prenantes avant toute collecte.
- **Exemple vérifiable :** cas synthétiques ou anonymisés autorisés, étiquetés par plusieurs experts indépendants.
- **Contre-exemple / limite / idée fausse :** moins d'overrides n'est pas nécessairement mieux ; peut refléter une perte de vigilance ou une contestation devenue difficile. Un gain moyen peut masquer une dégradation sur les cas graves.
- **Média envisagé et fonction pédagogique :** diagramme des quatre conditions expérimentales et tableau des métriques ; aucune courbe de résultats tant que l'expérience n'est pas réalisée.
- **Transition vers la suite :** les métriques ne décident pas qui a le droit de corriger ou de retirer une connaissance.
- **Critère de sortie :** le lecteur sait expliquer pourquoi le protocole est comparatif et pourquoi aucun résultat ne peut être anticipé.
- **Statut :** essentiel ; protocole proposé, non exécuté.

### 8. La boucle d'amélioration a besoin de gouvernance

- **Rôle dans le parcours :** synthèse / limite.
- **Question locale :** qui décide qu'une connaissance est correcte, applicable, périmée ou révocable ?
- **Objectif observable :** décrire les responsabilités humaines et les mécanismes de contestation.
- **Prérequis :** sections 6 et 7.
- **Concepts introduits :** gouvernance, droits d'accès, responsabilité, audit, révocation, désapprentissage.
- **Concepts réutilisés :** encode → align → compound ; feedback ; statut épistémique.
- **Étapes du raisonnement :**
  1. Présenter le cycle de Lipenkova comme proposition de mise en œuvre, pas comme garantie d'apprentissage.
  2. Montrer qu'un feedback peut être bruité, biaisé ou localement rationnel mais globalement nuisible.
  3. Définir qui peut proposer, valider, contester et retirer une connaissance.
  4. Insister sur les accès différenciés, la confidentialité et l'audit des usages.
- **Claims et preuves publiques :** Lipenkova pour encode/align/compound ; Leoni et al. pour l'importance des facteurs humains et organisationnels, avec les limites de l'étude exploratoire.
- **Démonstration ou calcul à développer :** aucun ; cycle de vie d'un précédent contesté.
- **Exemple vérifiable :** une décision passée révoquée après changement de procédure ; les systèmes doivent cesser de la recommander.
- **Contre-exemple / limite / idée fausse :** une boucle qui s'enrichit automatiquement peut amplifier des erreurs ; une validation humaine superficielle ne suffit pas.
- **Média envisagé et fonction pédagogique :** diagramme de gouvernance montrant les acteurs et les droits de modification, distinct du cycle technique.
- **Transition vers la suite :** synthèse et transfert vers un autre domaine.
- **Critère de sortie :** le lecteur peut identifier les acteurs et contrôles nécessaires à un cycle de connaissance maintenable.
- **Statut :** essentiel ; responsabilités à illustrer, pas de modèle réglementaire universel revendiqué.

### 9. Synthèse — apprendre, c'est aussi savoir corriger et oublier

- **Rôle dans le parcours :** synthèse / transfert.
- **Question locale :** que faut-il examiner avant de déclarer qu'un système IA capitalise l'expertise ?
- **Objectif observable :** appliquer la grille à un cas nouveau et identifier les preuves manquantes.
- **Prérequis :** sections précédentes.
- **Concepts introduits :** aucun concept majeur ; réorganisation des acquis.
- **Concepts réutilisés :** taxonomie, mémoire, apprentissage, architecture, évaluation, gouvernance.
- **Étapes du raisonnement :**
  1. Résumer les quatre questions : que représente-t-on, comment le conserve-t-on, comment apprend-on, comment le système le mobilise-t-il ?
  2. Revenir au cas initial et montrer les conditions qui rendent une décision traçable et contestable.
  3. Proposer un cas de transfert dans un autre domaine (maintenance ou conformité) sans présumer que les mêmes règles s'appliquent.
- **Claims et preuves publiques :** synthèse des références précédentes ; ne pas introduire de nouveau chiffre.
- **Démonstration ou calcul à développer :** mini-exercice de transfert.
- **Exemple vérifiable :** procédure de maintenance mise à jour après changement de matériel ; déterminer quels précédents restent valides.
- **Contre-exemple / limite / idée fausse :** une organisation ne devient pas apprenante parce qu'elle stocke davantage d'information ou déploie un agent.
- **Média envisagé et fonction pédagogique :** carte finale à quatre couches : taxonomie / mémoire / apprentissage / architecture & gouvernance.
- **Transition vers la suite :** références et approfondissements.
- **Critère de sortie :** le lecteur identifie au moins une condition de généralisation et une raison de ne pas réutiliser un précédent.
- **Statut :** essentiel ; exercice de transfert à concevoir.

## 6. Matrice de couverture

| Élément à maîtriser | Introduit | Expliqué | Démontré / justifié | Exercé | Transfert | Couverture |
|---|---|---|---|---|---|---|
| Procédure ≠ décision | 1 | 1–2 | Cas fil rouge | 2 | 9 | Complet à concevoir |
| Cinq catégories Lipenkova | 3 | 3 | Application au cas | Classement en 3 | 9 | Partiel : cadre à contextualiser |
| Taxonomie ≠ maturité | 3 | 3 | Hétérogénéité des catégories | Justification en 3 | 9 | Complet si schéma non ordinal |
| Mémoire organisationnelle | 4 | 4 | Cycle acquisition/rétention/récupération | Cas de procédure périmée | 9 | Partiel : lecture intégrale Walsh & Ungson |
| Mémoire ≠ apprentissage | 4–5 | 5 | Routines et pratique | Comparaison procédure/compétence | 9 | Partiel : littérature à approfondir |
| Tacite/explicite ≠ déclaratif/non déclaratif | 5 | 5 | Matrice à deux axes | Classement d'exemples | 9 | Partiel : préciser les limites théoriques |
| Métadonnées de connaissance | 6 | 6 | Fiche avant/après | Concevoir une fiche | 9 | Proposition, non standard validé |
| Évaluation comparative | 7 | 7 | Protocole et matrice de confusion | Définir métriques et coûts | 9 | Protocole proposé, non exécuté |
| Feedback et overrides | 7–8 | 8 | Analyse des interprétations concurrentes | Analyser un override | 9 | Partiel : pas de données empiriques propres |
| Gouvernance et oubli | 8 | 8 | Cycle de révocation | Cas d'une connaissance obsolète | 9 | Partiel : gouvernance à spécifier par contexte |

## 7. Références publiques et droits

| Source | Type et usage | Ce qu'elle permet d'étayer | Limites / état |
|---|---|---|---|
| Janna Lipenkova, “The Expertise Layer: How to Turn Your Company's Knowledge Into an AI Advantage”, Medium, 27 novembre 2026 — https://medium.com/@jannalipenkova/the-expertise-layer-how-to-turn-your-companys-knowledge-into-an-ai-advantage-f901170c6b19 | Source auteur pour la taxonomie et encode → align → compound | Intitulés, définitions et propositions de l'autrice | Version auteur consultée ; différences éventuelles avec TDS non vérifiées ; reformuler, ne pas reprendre les illustrations ou formulations |
| Janna Lipenkova, “Turn Company Knowledge Into an AI Advantage With a 5-Level Expertise Layer”, Towards Data Science, 14 décembre 2026 — https://towardsdatascience.com/turn-company-knowledge-into-an-ai-advantage-with-a-5-level-expertise-layer/ | Source originale fournie | Référence de publication | Page non accessible à l'outil automatisé ; consulter manuellement la version exacte avant rédaction finale |
| Walsh & Ungson (1991), “Organizational Memory”, https://doi.org/10.5465/amr.1991.4278992 | Article académique | Acquisition, rétention, récupération et mésusage de la mémoire organisationnelle | Abstract consulté ; lecture intégrale requise |
| Levitt & March (1988), “Organizational Learning”, https://doi.org/10.1146/annurev.so.14.080188.001535 | Article de synthèse académique | Histoire, routines et encodage d'inférences dans les routines | Résumé/PDF consultés ; lecture intégrale et critique requises |
| Nonaka (1994), “A Dynamic Theory of Organizational Knowledge Creation”, https://doi.org/10.1287/orsc.5.1.14 | Article académique | Interaction entre connaissances tacites et explicites | Abstract consulté ; lecture intégrale requise |
| Nonaka & von Krogh (2009), “Tacit Knowledge and Knowledge Conversion”, https://doi.org/10.1287/orsc.1080.0412 | Article académique | Controverses sur le tacite et la conversion | Abstract consulté ; lecture intégrale requise |
| Kump et al. (2015), “Cognitive foundations of organizational learning”, https://doi.org/10.3389/fpsyg.2015.01489 | Article académique en accès ouvert | Distinction déclaratif / non déclaratif et cognition distribuée | Article intégral consulté ; vérifier les formulations précises pendant la rédaction |
| Leoni et al. (2024), “AI-empowered KM processes for decision-making”, https://doi.org/10.1108/JKM-03-2024-0262 | Étude empirique qualitative, CC BY 4.0 | Entretiens avec experts de 52 organisations ; modèle exploratoire de relation IA-KM-décision | Ne prouve pas une causalité ni une généralisation statistique |
| Microsoft Source, cas Rockwell Automation, 24 septembre 2026 — https://news.microsoft.com/source/features/digital-transformation/rockwell-automation-pairs-ai-with-decades-of-shop-floor-know-how-so-workers-can-solve-glitches-faster/ | Source entreprise | Existence du système et indicateurs rapportés par Microsoft/Rockwell | Plusieurs systèmes IA contribuent aux gains ; chiffre 18→12 min non confirmé par cette page |
| VentureBeat, cas Morgan Stanley FIXR, 30 juin 2026 — https://venturebeat.com/orchestration/morgan-stanley-cut-its-riskiest-reconciliation-job-in-half-by-making-its-agents-less-autonomous/ | Source journalistique | Mécanisme et chiffres déclarés par Morgan Stanley | Témoignage rapporté, pas évaluation indépendante |
| Microsoft Work Trend Index 2024 — https://blogs.microsoft.com/blog/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/ | Rapport d'enquête | 78 % des utilisateurs d'IA interrogés apportent leurs propres outils | Dénominateur exact à conserver ; données de 2024 |

Ne pas réutiliser de tableaux, schémas ou formulations de la source auteur. Créer des figures originales. Vérifier les conditions de réutilisation des contenus externes ; les DOI et liens bibliographiques ne confèrent pas de droits de reproduction.

## 8. Incertitudes et décisions en attente

- La version exacte de l'article TDS du 14 décembre 2026 n'a pas été directement consultée ; la version auteur Medium est la base de travail et la différence éditoriale reste inconnue.
- Les sources classiques sur mémoire et apprentissage organisationnels n'ont pas toutes été lues intégralement. Les propositions qui leur sont attribuées doivent être revérifiées dans les textes complets avant publication.
- Le cadre des cinq catégories est une proposition de l'autrice, non une taxonomie universelle validée.
- Les cas Rockwell et Morgan Stanley sont des exemples rapportés. Ils ne démontrent pas à eux seuls que la couche d'expertise cause les résultats annoncés.
- Le chiffre 18→12 minutes pour Rockwell est exclu tant qu'une source indépendante ou primaire correspondante n'est pas retrouvée.
- Le protocole expérimental n'a pas été exécuté ; aucun résultat ne doit être simulé ou suggéré.
- Le schéma de neuf dimensions de connaissance est une proposition éditoriale ; il doit être critiqué pour son coût de maintenance, ses champs réellement nécessaires et ses usages.
- La distinction entre tacite/explicite et déclaratif/non déclaratif doit être expliquée sans les traiter comme deux axes parfaitement orthogonaux ou comme des équivalences.
- La question de la confidentialité et des droits d'accès dépend du domaine ; un exemple public ne doit pas exposer de données d'incident réelles.

## 9. Validation du squelette

- [x] Question et promesse formulées.
- [x] Public et prérequis proposés.
- [x] Format article autonome justifié.
- [x] Progression et transitions planifiées.
- [ ] Concepts et claims couverts sans duplication inutile — audit à effectuer après première revue.
- [ ] Démonstrations, exemples et contre-exemples conçus.
- [x] Limites et désaccords conservés dans le plan.
- [ ] Références publiques et droits vérifiés pour rédaction.
- [x] Autonomie éditoriale et confidentialité prises en compte.
- [ ] Validation humaine du plan enregistrée.

**Décision :** recherches complémentaires et revue du blueprint avant toute autorisation de rédaction.

**Validateur et date :** en attente.

**Commit du plan validé :** aucun.

**Travail restant avant rédaction :**
1. Faire relire la progression et le fil rouge.
2. Lire intégralement les références académiques classiques encore consultées seulement sous forme de résumés.
3. Vérifier manuellement la version TDS et noter les différences avec la version auteur.
4. Concevoir les quatre visuels comme diagrammes pédagogiques originaux, avec textes alternatifs.
5. Définir le jeu de cas et les critères de vérité terrain si une expérience doit être menée ; sinon présenter le protocole uniquement comme proposition.
6. Effectuer un audit de couverture et une relecture scientifique avant validation du plan.

## 10. Déclinaisons pédagogiques

| Ressource | Objectif cognitif | Public / niveau | Source canonique | Évaluation / contrôle | Statut |
|---|---|---|---|---|---|
| Synthèse courte | Distinguer taxonomie, mémoire, apprentissage et architecture | Lecteur ayant parcouru l'article | Article, après validation | Fidélité aux quatre distinctions | À décider après rédaction |
| Flashcards | Rappel des cinq catégories et des distinctions clés | Lecteur ayant lu les sections 2–5 | Article, après validation | Questions non ambiguës ; ne pas transformer la taxonomie en ordre | Non prévues à ce stade |
| Exercice de classement | Classer des artefacts et justifier les cas ambigus | Niveau essentiel | Sections 2–3 | Corrigé argumenté, acceptant plusieurs classifications contextualisées | À concevoir |
| Exercice d'évaluation | Choisir métriques et coûts d'erreur | Niveau approfondissement | Section 7 | Protocole cohérent, absence de fuite et métriques définies avant résultat | À concevoir |
| Approfondissement scientifique | Explorer mémoire et apprentissage organisationnels | Niveau spécialiste | Références académiques | Lecture critique et limites méthodologiques | Facultatif |

Ne pas créer automatiquement les déclinaisons. Elles ne seront produites qu'après stabilisation de l'article et si elles apportent une activité cognitive distincte.

## 11. Traçabilité de bout en bout

| Claim / idée | Source + localisateur | Concept / décision | Synthèse | Objectif | Section | Activité / évaluation |
|---|---|---|---|---|---|---|
| Les cinq catégories proposées sont Informed, Structured, Procedural, Contextual, Judgement | Lipenkova, version auteur Medium ; section à localiser précisément dans le texte avant publication | Taxonomie de couverture, non ordinale | Cinq formes d'objets à représenter | 1 | 3 | Classement contextualisé |
| Encode → align → compound décrit le cycle proposé par l'autrice | Lipenkova, version auteur Medium ; localisateurs à relever | Cycle proposé, non preuve d'apprentissage | Capturer, relier aux usages, enrichir avec contrôle | 1, 3 | 8 | Identifier acteurs et contrôles |
| La mémoire organisationnelle implique acquisition, rétention et récupération | Walsh & Ungson (1991), localisateur exact à relever | Mémoire ≠ taxonomie | Les traces peuvent être conservées, perdues ou mal mobilisées | 1 | 4 | Cas de procédure obsolète |
| Les routines encodent des inférences historiques et peuvent persister | Levitt & March (1988), localisateur exact à relever | Apprentissage historique et routines | Les routines peuvent préserver ou fossiliser des erreurs | 1, 2 | 5 | Analyser un précédent |
| La connaissance organisationnelle se transforme dans les interactions tacite/explicite | Nonaka (1994), localisateur exact à relever | Création de connaissance | L'explicitation n'est qu'un processus parmi d'autres | 2 | 5 | Distinguer pratique et documentation |
| Déclaratif et non déclaratif ne se développent pas de la même manière | Kump et al. (2015), article intégral ; section à localiser | Connaissance factuelle ≠ compétence | La pratique ne se réduit pas à un document | 2 | 5 | Classer un savoir-faire |
| L'étude Leoni et al. est exploratoire, fondée sur 52 organisations | Leoni et al. (2024), méthode et échantillon à localiser | Evidence qualitative, non causalité | Les facteurs organisationnels comptent, mais généralisation limitée | 4 | 7–8 | Critiquer le niveau de preuve |
| Les indicateurs Rockwell ne sont pas tous attribuables à l'assistant de maintenance | Microsoft Source, 24 septembre 2026, passages sur les systèmes et résultats | Attribution causale prudente | Plusieurs capacités IA contribuent au résultat de l'usine | 4 | 7 | Audit de claim |
| Les résultats Morgan Stanley sont des chiffres rapportés par l'entreprise via la presse | VentureBeat, 30 juin 2026, passages sur FIXR et Todd Johnson | Témoignage d'entreprise | Cas illustratif, pas preuve expérimentale généralisable | 4 | 7 | Qualifier une source |
| Le schéma de neuf dimensions permet de conserver contexte et cycle de vie | Proposition Knowledge Stories, dossier de recherche associé | Modèle de conception non validé | Provenance, statut, contexte, temporalité, portée, responsabilité, usage, retour | 3 | 6 | Concevoir une fiche |
| L'ajout progressif de connaissances peut être testé par quatre conditions | Protocole proposé par Knowledge Stories | Hypothèse expérimentale | Comparaison avec baseline et coûts d'erreur | 4 | 7 | Préenregistrer les métriques |

Les localisateurs bibliographiques précis sont à compléter avant rédaction. Une référence sans page, section ou passage pertinent ne suffit pas à valider un claim important.


## 12. Revue critique du blueprint — audit de conception

**Statut :** audit éditorial interne au blueprint ; les corrections ci-dessous affinent le plan mais ne valent pas validation humaine.

### Diagnostic

Le plan initial est solide sur la prudence épistémique, mais il présente quatre risques pédagogiques :

1. **Effet catalogue.** Neuf sections de poids comparable donneraient à la taxonomie, à la mémoire, à l'apprentissage, aux métadonnées, à l'évaluation et à la gouvernance une importance narrative équivalente. Or le lecteur doit suivre une seule question : dans quelles conditions une expérience passée peut-elle améliorer une décision présente ?
2. **Promesse trop large.** Demander au lecteur de concevoir une représentation complète, d'évaluer une affirmation et de transférer le tout en un article augmente le nombre de compétences visées. La promesse est ramenée à deux productions observables : auditer un précédent et spécifier une évaluation.
3. **Risque de fausse géométrie conceptuelle.** Une matrice 2×2 tacite/explicite × déclaratif/non déclaratif ferait croire que les deux distinctions sont des axes indépendants et exhaustifs. Le plan demande désormais une comparaison textuelle contrastée, sans quadrants.
4. **Risque de surinterprétation du protocole.** Les quatre conditions cumulatives évaluent l'apport incrémental de paquets de connaissances dans un ordre donné ; elles ne permettent pas d'isoler proprement l'effet causal de chaque composant. Le protocole doit le dire et contrôler les autres variables.

### Progression narrative recommandée

Les neuf unités de raisonnement doivent être éditées en six mouvements :

| Mouvement | Matière regroupée | Fonction narrative | Résultat pour le lecteur |
|---|---|---|---|
| 1. Une décision ne se réduit pas à une procédure | Blocs 1–2 | Faire apparaître les objets hétérogènes nécessaires à une décision | Distinguer règle, fait, contexte, précédent et compétence |
| 2. Une grille pour inventorier l'expertise | Bloc 3 | Présenter les cinq catégories comme grille de couverture | Classer sans hiérarchiser |
| 3. Mémoire n'est pas apprentissage | Blocs 4–5 | Introduire conservation, récupération, routines et pratique | Expliquer pourquoi stocker une trace ne prouve pas l'apprentissage |
| 4. Réutiliser sans décontextualiser | Bloc 6 + éléments de gouvernance du bloc 8 | Passer des distinctions à une fiche de connaissance gouvernée | Auditer provenance, statut, contexte, validité et responsabilité |
| 5. Comment le démontrer ? | Bloc 7 | Transformer une promesse en protocole réfutable | Définir baseline, conditions, métriques et limites d'inférence |
| 6. Apprendre implique aussi de corriger et retirer | Reste du bloc 8 + bloc 9 | Conclure par le cycle de vie et le transfert | Identifier qui peut corriger, contester ou révoquer |

Le cas d'incident doit réapparaître à chaque mouvement, mais ne doit pas introduire de nouveaux faits à chaque retour. Tenir une fiche canonique du cas (faits connus, inconnues, contraintes, versions de procédure, décisions possibles) et ne modifier qu'une variable explicitement annoncée.

### Spécification fonctionnelle des visuels

Les visuels ne sont pas des illustrations décoratives. Chaque figure doit porter une relation ou une comparaison difficile à percevoir dans le texte seul.

#### Figure 1 — Carte des cinq catégories

- **Question servie :** quelles familles de connaissance la grille propose-t-elle de couvrir ?
- **Structure :** cinq zones de même statut visuel, sans flèche, numéro ordinal, pyramide ou axe de maturité.
- **Contenu :** nom anglais, traduction française de travail, définition courte et un exemple tiré du cas fil rouge.
- **Relations :** autoriser des liens croisés ; annoter « un même artefact peut relever de plusieurs catégories selon l'usage ».
- **À ne pas suggérer :** progression, supériorité, exhaustivité ou score de maturité.
- **Texte alternatif :** description textuelle listant les cinq catégories et précisant qu'elles forment une grille de couverture non ordonnée.

#### Figure 2 — De la mémoire à l'apprentissage

- **Question servie :** qu'est-ce qui change entre conserver une trace et modifier une pratique ?
- **Structure :** deux boucles distinctes, reliées sans les confondre. Boucle mémoire : acquisition → rétention → récupération. Boucle apprentissage : expérience → interprétation → modification éventuelle des représentations/routines → nouvelle pratique.
- **Points de rupture :** perte, oubli, récupération incorrecte, routine fossilisée, désapprentissage nécessaire.
- **À ne pas suggérer :** que toute expérience produit un apprentissage ou que l'apprentissage est toujours bénéfique.
- **Texte alternatif :** deux processus liés mais distincts ; la mémoire rend des traces disponibles, l'apprentissage peut modifier les représentations ou les pratiques, sans garantie automatique.

#### Figure 3 — Fiche d'un précédent contextualisé

- **Question servie :** quelles informations empêchent de réutiliser un cas passé hors contexte ?
- **Structure :** une fiche de cas avec champs groupés : preuve/provenance ; contexte et périmètre ; statut et validité temporelle ; décision et justification ; responsable ; conditions de révision/révocation.
- **Interaction visuelle :** montrer un précédent identique avec et sans métadonnées, puis annoter les conclusions impossibles dans la version incomplète.
- **À ne pas suggérer :** que remplir tous les champs rend le contenu vrai ou que cette proposition constitue un standard universel.
- **Texte alternatif :** liste des champs et explication du risque évité par chacun.

#### Figure 4 — Protocole comparatif

- **Question servie :** comment tester une amélioration sans inventer des résultats ?
- **Structure :** quatre conditions A–D en parallèle, avec les ajouts successifs clairement visibles ; mêmes cas de test, même modèle et mêmes paramètres contrôlés autant que possible.
- **Sorties :** qualité de décision, sensibilité aux incidents graves, faux positifs, calibration, qualité de justification et traçabilité ; métriques opérationnelles séparées.
- **Précaution :** signaler que le design cumulatif estime l'effet des paquets successifs, pas celui de chaque composant isolé. Pour isoler les composants, un plan factoriel ou des ablations supplémentaires seraient nécessaires.
- **À ne pas suggérer :** résultats positifs, causalité démontrée ou réduction garantie du temps de traitement.
- **Texte alternatif :** description des quatre configurations, des variables maintenues constantes et des métriques évaluées.

#### Figure 5 — Gouvernance du cycle de vie

- **Question servie :** qui peut faire évoluer une connaissance et avec quel contrôle ?
- **Structure :** états proposés (proposée → en revue → validée → contestée / dépréciée / révoquée) et rôles (contributeur, expert métier, responsable de la connaissance, auditeur).
- **Précaution :** les états sont une proposition de conception à adapter au niveau de risque ; ne pas laisser entendre qu'un workflow unique convient à toute organisation.
- **Texte alternatif :** états et rôles décrits en séquence, avec les droits de proposition, validation, contestation et retrait.

### Fiche canonique du cas fil rouge à produire avant rédaction

Ne pas improviser les faits au fil des sections. Préparer une fiche stable contenant :

- système concerné et périmètre du service ;
- symptômes observés, horodatage et niveau de fiabilité de chaque observation ;
- impact métier connu et impact encore inconnu ;
- version de la procédure applicable à la date du cas ;
- contraintes de sécurité et seuils d'escalade fournis explicitement par la procédure fictive ;
- précédent éventuellement pertinent, avec sa portée et ses différences ;
- informations manquantes et actions de vérification possibles ;
- décision attendue ou éventail de décisions acceptables, établi par un panel d'experts fictif clairement présenté comme dispositif pédagogique.

Le cas doit rester synthétique et pédagogique. Aucun seuil numérique arbitraire ne doit être présenté comme une règle opérationnelle réelle. Si plusieurs décisions sont raisonnables selon les informations disponibles, le corrigé doit accepter cette incertitude et évaluer la qualité du raisonnement.

### Contrôles supplémentaires du protocole

Avant de présenter le protocole comme une étude réalisable :

- séparer les cas de conception, validation et test ; conserver un jeu de test verrouillé ;
- éviter qu'un même incident ou des variantes quasi identiques apparaissent dans plusieurs partitions ;
- faire établir la référence attendue indépendamment des systèmes évalués ; conserver les désaccords experts et les cas indéterminés ;
- définir les coûts des faux positifs et faux négatifs avant l'observation des résultats ;
- publier les résultats par gravité et sous-groupes pertinents, pas seulement une moyenne ;
- mesurer les abstentions, demandes d'information et escalades vers un humain ;
- analyser les overrides qualitativement : correction pertinente, désaccord légitime, contournement, erreur ou manque de confiance ;
- versionner le corpus, les procédures, les connaissances, les prompts et le système évalué ;
- prévoir un contrôle de dérive et une règle d'arrêt si la performance se dégrade.

### Décisions éditoriales issues de l'audit

- [x] Ne pas présenter les cinq catégories comme une échelle.
- [x] Ne pas utiliser une matrice 2×2 pour tacite/explicite et déclaratif/non déclaratif.
- [x] Regrouper les neuf unités en six mouvements narratifs.
- [x] Séparer le cas pédagogique du protocole expérimental.
- [x] Expliciter la portée limitée des comparaisons cumulatives.
- [ ] Écrire et faire relire la fiche canonique du cas.
- [ ] Vérifier les localisateurs exacts des claims dans les sources primaires.
- [ ] Réaliser les diagrammes et leurs alternatives textuelles après validation du plan.
- [ ] Faire valider le blueprint avant toute rédaction d'article.
