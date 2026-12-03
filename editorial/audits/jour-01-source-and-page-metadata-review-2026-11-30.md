# Audit du jour 1 — provenance, métadonnées et qualité éditoriale

Date : 2026-11-30  
Page : [Jour 1 — Ce que les chiffres ne savent pas voir](https://jm-brun.github.io/knowledge-stories/calendar/days/jour-01.html)  
Source principale : [C. Thi Nguyen, “The Limits of Data”](https://issues.org/limits-of-data-nguyen/)  
Source complémentaire : [Fazelpour & Danks, “Algorithmic bias: Senses, sources, solutions”](https://doi.org/10.1111/phc3.12760)

## 1. Périmètre vérifié

- La page publiée `calendar/days/jour-01.qmd`.
- Le manifeste `calendar/data/calendar-2026.json` et son contrat `calendar/data/README.md`.
- Le gabarit `calendar/templates/day-template.qmd`.
- Le blueprint `editorial/blueprints/jour-01-limits-of-data.md`.
- La fiche source Nguyen, la fiche Fazelpour & Danks et la synthèse `limits-of-data-and-value-capture` dans Wiki Knowledge.

## 2. Modélisation des métadonnées

### Source Nguyen — Wiki Knowledge

La fiche canonique est identifiée dans le registre sous un identifiant sémantique de type source. Elle porte l'URL canonique, l'auteur, la langue du contenu, les tags, les topics, les références conceptuelles et la relation vers la source complémentaire Fazelpour & Danks.

Corrections effectuées dans le dépôt Wiki Knowledge :

- ajout de `source_metadata` typé : nature article, titre, éditeur, langue et date de consultation ;
- conservation de la période éditoriale « Winter 2024 » dans la référence bibliographique, sans inventer un jour de publication ;
- mise à jour de la date de la fiche au 2026-11-30, distincte de la date de publication de l'article ;
- synchronisation du registre avec le front matter : URL canonique, langue, tags, topics, relations, sources et description ;
- suppression d'une seconde fiche metadata-only non enregistrée, après vérification de l'absence d'entrée correspondante dans le registre et dans le fichier d'alias. Ses informations bibliographiques utiles ont été reprises dans la fiche canonique.

Aucun `source_path`, hash de publication ou hash de capture n'est ajouté : le texte et le PDF restent hébergés par l'éditeur et aucun artefact local vérifié n'est archivé. L'absence de hash est donc explicite, et non remplacée par une empreinte supposée.

### Page du calendrier — Knowledge Stories

Le modèle actuel est cohérent et doit rester séparé de l'ontologie :

- `calendar/data/calendar-2026.json` est le manifeste public minimal : identifiant de jour, numéro, date, statut, titre bilingue, destination, résumé et thèmes.
- `themes[].days` est la représentation canonique des appartenances thématiques ; aucune relation inverse ne doit être dupliquée dans chaque jour.
- `calendar/days/jour-01.qmd` suit le gabarit : son front matter public est éditorial (titre, sous-titre, description).
- Le blueprint conserve la question, les objectifs, la progression, les garde-fous et les liens vers les sources et la synthèse documentaire.
- Les identifiants et relations conceptuelles restent dans Wiki Knowledge ; ils ne sont pas recopiés dans le manifeste ou dans le front matter public.

La synthèse Wiki Knowledge référence désormais explicitement la page pédagogique publiée. La chaîne de traçabilité est : sources → synthèse documentaire → blueprint → article du calendrier.

**Conclusion :** ne pas ajouter de champs `sources`, `concepts` ou d'identifiants internes au manifeste. Cela créerait un second registre et contredirait le contrat déjà documenté.

## 3. Corrections de contenu

1. **Anecdote Netflix** — l'ancienne formulation suggérait à tort qu'une plateforme classait les œuvres selon le temps de visionnage. Nguyen rapporte un chercheur qui utilise les heures d'engagement issues de données Netflix comme opérationnalisation de la qualité artistique pour une IA créative. La page précise maintenant ce contexte et rappelle que l'anecdote n'est ni un audit de Netflix ni une preuve générale sur les systèmes de recommandation.
2. **Schéma de production** — les libellés de la première figure rendent plus lisibles le gain de portabilité et la perte de contexte, puis les effets de la classification et des métriques.
3. **Durée** — le texte annonce désormais 13 minutes, calculées avec le compteur partagé à 180 mots/minute. Le comptage utile est d'environ 2 268 mots ; il reste à confirmer sur le rendu final.

Les distinctions structurantes sont conservées : trois filtres (décontextualisation, classification, métriques et valeurs) ; objectivité mécanique comme mécanisme institutionnel lié à la décontextualisation ; construit, variable observable, proxy et cible d'apprentissage ; prédiction distincte de l'intervention.

## 4. Points forts conservés

- Progression autonome sans prérequis technique.
- Bénéfice de la standardisation présenté avant ses coûts.
- Fil conducteur de réussite étudiante pour relier les choix de cible à la capture de valeur.
- Trois schémas avec titre, description et région défilable.
- Sources principale et complémentaire distinguées.
- Questions de transfert et atelier associé.

## 5. Travail restant

- [x] Le workflow PR #302 a validé les contrôles qualité, le build Astro, le rendu du calendrier Quarto et la vérification de la publication combinée (run `46451294185`). L'upload de l'artefact Pages a été ignoré car il s'agissait d'un événement de pull request.
- [ ] Inspecter visuellement le HTML généré ; le succès du rendu ne remplace pas le contrôle desktop/mobile et l'accessibilité.
- [ ] Vérifier les SVG à taille réelle, le défilement horizontal, les ancres et les équations sur desktop et mobile.
- [ ] Tester clavier, lecteur d'écran, contrastes et alternatives textuelles.
- [ ] Refaire une relecture des affirmations sur le cas étudiant et contrôler que l'attribution à Nguyen et à Fazelpour & Danks reste explicite.
- [x] Relecture de `calendar/exercices/jour-01.qmd` : cinq exercices couvrent construit/proxy/cible, agrégation, classification, prédiction/intervention et audit transférable ; corrigé raisonné présent.
- [x] Les chemins relatifs de navigation article ↔ atelier sont cohérents dans les sources Quarto.
- [ ] Inspecter le rendu HTML de l'atelier, les éléments `<details>`/`<summary>` et le parcours clavier ; vérifier l'absence de répétition excessive après rendu.
- [x] Les contrôles automatisés de manifeste et de publication combinée ont réussi dans le workflow PR #302.
- [ ] Vérifier manuellement les liens FR/EN, la navigation vers le jour 2 et l'exercice associé.
- [ ] Auditer les autres journées séparément ; le statut publié du jour 1 ne préjuge pas de leur qualité.


### Revue de l'atelier associé

Le fichier `calendar/exercices/jour-01.qmd` existe et comprend cinq exercices suivis d'un corrigé raisonné. La couverture est cohérente avec les objectifs de l'article : (1) construit artistique, heures de visionnage observées et cible prédite ; (2) statut individuel de diplomation, taux de cohorte et proxy de réussite ; (3) avantages et pertes d'une classification exclusive ; (4) distinction entre prédiction et effet causal d'une intervention ; (5) grille transférable d'audit d'un indicateur et risque de *value capture*. L'atelier annonce 8 à 10 minutes, en complément des 13 minutes de l'article.

Les liens relatifs sont cohérents dans les sources : l'article pointe vers `../exercices/jour-01.html` et l'atelier revient vers `../days/jour-01.html`. Cette vérification porte sur les chemins Quarto, pas sur leur rendu navigateur. Le comportement de l'élément `<details>`/`<summary>`, l'accessibilité clavier et la présentation mobile restent à tester sur le HTML généré.
## 6. Décision

La modélisation des métadonnées est suffisante sans ajouter un nouveau schéma : Wiki Knowledge reste propriétaire de la provenance et des relations conceptuelles ; Knowledge Stories reste propriétaire du manifeste de publication, du blueprint pédagogique et du contenu public. Les corrections de texte et de durée sont prêtes à être intégrées ; la validation visuelle et l'accessibilité réelle restent ouvertes.

## 7. Addendum — état consolidé au 2026-11-30 (soir)

Cette section actualise les points de travail ci-dessus qui ont évolué depuis la première passe. Elle prévaut en cas de divergence avec les cases historiques de la section 5.

### État vérifié dans `main`

- La route publique de référence est `calendar/days/jour-01.qmd`, rendue vers `calendar/days/jour-01.html`. Le manifeste `calendar/data/calendar-2026.json` déclare `day-01` avec le statut `published`.
- Le chemin de brouillon `editorial/drafts/calendar-2026/jour-01-limits-of-data.qmd` cité dans l'ancienne description de suivi ne peut plus être récupéré à cet emplacement (404). La page publiée est donc le support courant de la revue ; ne pas continuer à modifier un chemin de brouillon supposé.
- La correction de précision ML demandée dans le suivi est déjà présente dans la page et son schéma : le choix du construit, du proxy et de la cible précède l'entraînement ; le modèle est ajusté pour prédire la cible définie en amont. La variable observée (statut individuel de diplomation) est explicitement distinguée de la probabilité prédite et du taux agrégé de cohorte. La même variable peut jouer le rôle de proxy et de cible sans devenir deux variables distinctes.
- Les trois SVG de l'article ont un titre, une description liée par `aria-labelledby` et une région de défilement focusable (`role="region"`, `tabindex="0"`). Ces constats sont des vérifications du source, pas un test complet d'accessibilité.
- Le workflow Pages existant contient désormais des assertions de publication combinée pour l'atelier du jour 1 : existence du HTML, liens article ↔ atelier, titre, sections attendues et éléments `details/summary`. Aucun workflow dédié à l'article n'a été ajouté. Ces assertions vérifient le contenu généré, pas son apparence ni son comportement réel dans un navigateur.
- L'atelier conserve cinq exercices et un corrigé raisonné ; son rendu HTML est inclus dans les contrôles du workflow Pages. La validation clavier et lecteur d'écran reste manuelle.

### Travail restant — ordre de traitement

1. **Inspection réelle du rendu (bloquant pour une clôture visuelle)** — utiliser une prévisualisation ou la page publiée ; capturer desktop et mobile ; contrôler les trois SVG, les équations, les tableaux, les ancres, la navigation, le défilement horizontal et le rendu de l'atelier.
2. **Accessibilité comportementale** — parcourir au clavier avec ordre de focus visible ; tester les zones défilables et le disclosure `details/summary` ; vérifier zoom/reflow et lecteur d'écran ; consigner navigateur, viewport et résultats. Ne pas déduire la conformité d'un simple contrôle des attributs ARIA.
3. **Relecture éditoriale de clôture** — relire la page courante comme un lecteur novice ; vérifier les transitions entre portabilité, objectivité mécanique, classification, métriques et capture de valeur ; contrôler les répétitions et le lien entre les acquis annoncés et les cinq exercices. La correction construite/proxy/cible est considérée intégrée, sous réserve de cette relecture globale.
4. **Navigation et cohérence calendrier** — contrôler manuellement les liens FR/EN, le retour au calendrier, l'accès à l'atelier et le lien vers le jour 2. Vérifier les destinations dans le rendu, pas seulement les chemins source.
5. **Décision humaine** — consigner le commit examiné et les preuves ; ne pas considérer le build ou la CI verte comme validation éditoriale/accessibilité. Ne pas remplacer le contenu public ni modifier son statut sans décision explicite.

### Répartition des suivis

- Cette note et l'issue de revue du jour 1 portent la traçabilité scientifique et éditoriale.
- L'issue [#228](https://github.com/JM-Brun/knowledge-stories/issues/228) reste le suivi opérationnel de l'inspection navigateur desktop/mobile et de l'accessibilité du rendu publié ; éviter de dupliquer cette checklist dans plusieurs issues.
- Le suivi de l'atelier reste lié à la page du jour 1 ; les contrôles CI du workflow Pages constituent une garde de régression, pas une preuve d'accessibilité.
- Les autres journées du calendrier nécessitent leurs propres revues ; aucun résultat du jour 1 ne leur est transférable automatiquement.


## 8. Relecture indépendante « affirmation → source → localisateur » — 30 novembre 2026

Cette passe vérifie les affirmations de la page courante contre les deux sources citées. Elle complète la revue de provenance et ne vaut ni relecture novice complète ni validation du rendu.

| Affirmation de la page | Source et localisateur vérifiés | Conclusion |
|---|---|---|
| L'anecdote d'IA créative utilise les heures d'engagement Netflix comme opérationnalisation de la « bonne œuvre ». | Nguyen, ouverture, lignes 19–21. | Fidèle si elle reste présentée comme le récit d'un chercheur interrogé par Nguyen. Ne pas en déduire que Netflix classe lui-même les œuvres selon ce critère, ni que l'anecdote décrit un système de recommandation déployé. |
| La portabilité et l'agrégation des données ont pour contrepartie une perte de contexte. | Nguyen, « Decontextualization », lignes 37–48. | Directement étayé. L'exemple des évaluations qualitatives et des notes est bien celui de l'auteur. |
| L'objectivité mécanique désigne la répétabilité d'une procédure, et ne garantit pas l'exactitude. | Nguyen, lignes 58–67. | Directement étayé. La page la traite correctement comme une conséquence/mécanisme institutionnel associé à la décontextualisation, et non comme un quatrième filtre indépendant. |
| Les catégories conservent certaines distinctions et en effacent d'autres. | Nguyen, « The politics of classification », lignes 69–87. | Directement étayé. Les exemples du recensement américain et des classifications médicales sont ceux de la source ; conserver leur attribution et leur contexte. |
| Les métriques peuvent se substituer progressivement aux valeurs qu'elles devaient représenter. | Nguyen, « Metrics and values », lignes 88–100. | Directement étayé ; la notion de *value capture* est explicitement introduite par Nguyen à la ligne 98. |
| Dans l'exemple de réussite étudiante, les cibles sont définies par les administrateurs plutôt que par les étudiants et privilégient diplomation/abandon par rapport à santé mentale/expérience sociale. | Nguyen, lignes 100–104. | Directement étayé par Nguyen. La page attribue explicitement ces détails à cette source : cette attribution doit être conservée. |
| La définition d'une cible d'apprentissage implique des choix de spécification et des arbitrages entre objectifs institutionnels. | Fazelpour & Danks (2021), introduction, lignes 117–120 ; section 3.1, lignes 150–159. | Source complémentaire pertinente pour le mécanisme général : pluralité des objectifs, spécification du problème, traduction en variables cibles et conséquences possibles. Elle ne constitue pas une corroboration indépendante des détails factuels du cas rapporté par Nguyen. |

### Vérification de la séquence ML

La distinction corrigée dans la page est cohérente avec Fazelpour & Danks : les objectifs et les variables cibles sont spécifiés au niveau du problème avant l'étape où un algorithme d'apprentissage est appliqué aux données historiques (section 3.1, lignes 150–159 ; section 3.2, à partir de la ligne 161). Le modèle est ajusté pour prédire la cible choisie ; il ne détermine pas de lui-même ce que devrait signifier la réussite.

Le schéma de la page distingue utilement :
- le construit visé (réussite éducative) ;
- le statut individuel observé (diplôme obtenu ou non) ;
- l'usage de ce statut comme proxy partiel du construit ;
- le même statut utilisé comme cible binaire d'apprentissage ;
- la probabilité prédite par le modèle ;
- le taux de diplomation, agrégé à l'échelle d'une cohorte.

Le proxy et la cible sont ici deux rôles attribués à une même variable observée, et non deux variables empiriques nécessairement différentes. Cette distinction évite de laisser croire que le modèle choisit la définition de la réussite ou apprend directement un construit multidimensionnel.

### Références et métadonnées bibliographiques

- Nguyen, C. Thi, « The Limits of Data », *Issues in Science and Technology*, vol. XL, no 2, Winter 2024. La source indique la période éditoriale ; aucun jour de publication n'est ajouté.
- Fazelpour, S. & Danks, D. (2021), « Algorithmic bias: Senses, sources, solutions », *Philosophy Compass*, 16(8), e12760, première publication le 12 juin 2021, DOI : https://doi.org/10.1111/phc3.12760.

### Décision de cette passe

Aucune erreur d'attribution ou de fond n'a été identifiée dans les affirmations examinées. La page distingue correctement l'anecdote rapportée, l'argument général de Nguyen et l'appui conceptuel complémentaire de Fazelpour & Danks. Aucun changement de contenu public n'est proposé sur la base de cette seule passe.

Restent hors de son périmètre : relecture novice de bout en bout, vérification exhaustive des exercices de l'atelier, rendu navigateur desktop/mobile, clavier, lecteur d'écran et décision humaine de clôture. Ces validations ne sont pas déduites de la concordance documentaire.


## 9. Addendum — comparaison explicite à la source originale (2026-12-02)

### Résultat principal

La page est une **adaptation pédagogique substantielle** de C. Thi Nguyen, « The Limits of Data », *Issues in Science and Technology*, vol. XL, no. 2, Winter 2024. Le lien vers l'essai et cette qualification figurent désormais dès l'ouverture de la page, et non uniquement dans la liste finale des sources. L'article restitue également l'anecdote d'ouverture de Nguyen sur les heures d'engagement Netflix, avec une attribution explicite et une réserve : il s'agit d'un échange rapporté par l'auteur, pas d'un audit de Netflix ni d'une preuve sur le fonctionnement de ses systèmes.

### Concordance argumentative

| Source originale | Éléments repris dans la page | Évaluation |
|---|---|---|
| Ouverture, lignes 19–36 | Anecdote Netflix, écart entre proxy d'engagement et qualité artistique, limites structurelles des données | Fidèle, paraphrase désormais attribuée au début |
| « Decontextualization », lignes 37–68 | Portabilité, agrégation, perte de contexte, note/commentaire, objectivité mécanique | Fidèle ; l'objectivité mécanique reste un mécanisme institutionnel lié à la décontextualisation |
| « The politics of classification », lignes 69–87 | Catégories, granularité, oubli institutionnel, exemple ICD | Fidèle ; la story sélectionne l'exemple ICD et ne prétend pas reprendre tous les exemples de Nguyen |
| « Metrics and values », lignes 88–107 | Charity Navigator, *value capture*, choix des cibles de réussite étudiante | Fidèle ; le cas étudiant reste attribué à Nguyen rapportant les travaux de Fazelpour et Danks |
| « What can we do? », lignes 108–120 | Questions sur provenance, catégories et intérêts ; pluralisme méthodologique | Fidèle ; la grille en cinq questions est une reformulation pédagogique |

La reconstruction en trois filtres, la chaîne de production des données et la boucle de capture de valeur sont des outils de synthèse et d'enseignement. Ils ne doivent pas être présentés comme des diagrammes formels fournis par Nguyen. La page conserve cette distinction.

### Extensions propres à la story

- **Louvre :** l'étude de Yoshimura, Krebs et Ratti (2017) est un exemple empirique indépendant ajouté pour illustrer l'ambiguïté d'une durée de présence. Elle n'est pas attribuée à Nguyen. Sa fiche source est maintenant enregistrée dans Wiki Knowledge sous `src-yoshimura-krebs-ratti-louvre-bluetooth-2017`, et reliée à la fiche Nguyen comme source complémentaire.
- **Scénario des urgences :** exemple fictif construit pour expliquer l'effet du dénominateur et l'exclusion des patients non examinés. Il doit rester explicitement signalé comme fictif ; il ne constitue pas une étude citée.
- **Machine learning :** les distinctions construit, variable observée, proxy, cible, probabilité prédite et taux agrégé explicitent les conséquences pour un lectorat data/ML. Elles ne doivent pas être attribuées mot pour mot à Nguyen.
- **Fazelpour & Danks :** source complémentaire pour la spécification des cibles et la distinction entre prédiction et intervention. Elle ne corrobore pas indépendamment les détails administrateurs/étudiants rapportés par Nguyen.
- **John Cage / MoMA :** la référence a été retirée de la page et de sa liste de sources pour éviter un détour supplémentaire qui n'améliorait pas la progression.

### Métadonnées et traçabilité

- La fiche Nguyen reste la source intellectuelle principale ; ses métadonnées bibliographiques (titre, auteur, éditeur, langue, période Winter 2024 et URL canonique) restent dans Wiki Knowledge.
- La fiche Yoshimura est ajoutée au registre et reliée à la fiche Nguyen. Elle n'est pas ajoutée aux sources de la synthèse, car elle étaye un exemple de la story et non la synthèse conceptuelle elle-même.
- La synthèse conserve son statut documentaire `draft`. La publication de la story ne valide pas automatiquement la synthèse.
- Le manifeste du calendrier et le front matter Quarto restent éditoriaux ; aucun identifiant conceptuel ou registre parallèle de sources n'est ajouté à la page publique.

### Durée et décision éditoriale

Après resserrement éditorial, le compteur partagé du site donne **3 560 mots, soit 20 minutes à 180 mots/minute**. Le repère visible de la page est synchronisé sur cette valeur, qui atteint le plafond éditorial retenu. Ne pas afficher une durée inférieure sans nouveau comptage.

### Travail restant

1. Préserver le plafond de 20 minutes lors des prochaines révisions, tout en conservant les acquis centraux et les réserves de provenance.
2. Reconstruire Quarto et vérifier les liens, le manifeste, la navigation et les trois schémas.
3. Inspecter le HTML dans un navigateur sur desktop et mobile ; tester clavier, lecteur d'écran, zoom et zones défilables. Un build réussi ne remplace pas ces validations.


## 10. Addendum correctif — attribution forte, exemples autonomes (2026-12-02)

### Correction de la décision précédente

La comparaison initiale à la source a correctement identifié Nguyen comme source intellectuelle principale, mais elle a pris la fidélité aux exemples originaux comme un objectif implicite. Ce n'est pas le bon critère éditorial. L'objectif est d'être transparent sur l'influence intellectuelle substantielle tout en construisant, chaque fois que cela améliore la pédagogie, un parcours illustratif distinct. La story ne doit pas devenir une paraphrase accompagnée des mêmes cas.

La PR #350 a été fusionnée avant cette clarification. Le présent addendum documente la correction éditoriale apportée ensuite sur une branche dédiée ; il ne réécrit pas l'historique de la décision précédente.

### Règle de provenance retenue

- **Nguyen** : source principale du cadre argumentatif et des distinctions sur décontextualisation, classification, objectivité mécanique, métriques, *value capture* et pluralisme méthodologique. L'attribution visible au début de la page est conservée et renforcée dans sa formulation.
- **Exemples originaux de Nguyen** : ne pas les reprendre par défaut. Netflix, l'ICD, Charity Navigator et le cas de réussite étudiante sont retirés de la version révisée. Leur retrait ne diminue pas la dette intellectuelle envers l'essai.
- **Exemples autonomes** : Louvre (étude empirique indépendante de Yoshimura et al., 2017), scénario de bibliothèque (construit), service d'urgences (construit), réseau de transport (construit). Leur statut doit rester explicite.
- **Fazelpour & Danks** : référence complémentaire conservée pour les enjeux de spécification des cibles et de distinction prédiction/intervention ; ne pas lui attribuer les détails des exemples propres à Nguyen.
- **Schémas** : reconstructions pédagogiques originales dérivées de la synthèse, pas des figures reproduites de Nguyen.

### Modifications de contenu à vérifier dans la branche corrective

- L'ouverture explicite désormais que l'adaptation reprend le cadre argumentatif, sans reproduire la succession des exemples.
- Le cas Netflix est remplacé par l'étude indépendante du Louvre comme première situation empirique.
- L'exemple ICD est remplacé par un scénario construit de catégorisation de réclamations dans un réseau de transport.
- Charity Navigator est remplacé par un scénario construit de mesure de l'utilité d'une bibliothèque.
- Le cas de réussite étudiante est remplacé par un exemple de fiabilité des correspondances, y compris dans le schéma construit/proxy/cible et l'atelier associé.
- Le scénario d'urgences demeure un exemple construit explicitement signalé comme tel.

### Critère de validation

La page doit être honnête sur sa dépendance conceptuelle à Nguyen, mais autonome dans sa pédagogie. Vérifier qu'aucun exemple de Nguyen ne subsiste par inadvertance dans le texte, les figures, les exercices, le blueprint ou les résumés ; vérifier également que les exemples ajoutés ne sont pas présentés comme des résultats empiriques lorsqu'ils sont fictifs. La longueur, la qualité des transitions et l'utilité de chaque exemple priment sur la couverture exhaustive de l'essai.

Cette correction est portée par la branche `docs/jour-01-original-examples`. Elle reste à valider par un comptage de mots, un rendu Quarto et une revue visuelle avant toute fusion.


### Comptage après adaptation des exemples (2026-12-02)

Le compteur partagé `countReadableWords` appliqué au corps de `calendar/days/jour-01.qmd` donne **3 522 mots**, soit **20 minutes** à 180 mots/minute. Le repère visible reste à 20 min. Cette mesure est un comptage source ; elle ne vaut pas validation du HTML rendu ni de l'accessibilité.


## 11. Relecture critique indépendante — dataification, mesure et cohérence conceptuelle (2026-12-02)

### Périmètre et version examinée

Cette passe reprend la revue critique du Jour 1 et la confronte aux sources réellement présentes dans le dépôt au 2 décembre. Elle distingue les constats déjà corrigés dans la branche de revue, les corrections rédactionnelles apportées pendant cette passe et les validations encore nécessaires.

- Version de référence sur `main` au début de la passe : `calendar/days/jour-01.qmd`, blob `ada5e719c7a62ff957adeb7a88bcacf428d04374`.
- Branche de travail : `fix/jour-01-dataification-editorial-review`, source avant cette passe `5901672be67e2510b5ed16b71686bca885a52000`.
- Atelier examiné : `calendar/exercices/jour-01.qmd`, blob `f7d4d741874428f26aa440af0522871566fe4a29`.
- Synthèse documentaire Wiki Knowledge : `limits-of-data-and-value-capture`, blob `7c8d9379f3073ef436a0feda50716687f43e66a6`.
- La branche était basée sur le `main` courant au moment de la comparaison : 2 commits en avance, 0 en retard. Aucun rendu Quarto ni test navigateur n'a été exécuté pendant cette passe.

### 11.1 Corrections déjà présentes dans la branche avant cette passe

Les points suivants ne doivent pas être présentés comme des défauts encore ouverts :

- L'introduction définit explicitement la **dataification** comme transformation de phénomènes, d'activités et de situations du monde réel en données, et nomme les choix de périmètre, d'enregistrement, de catégories et d'usages.
- La distinction entre ce qui n'est pas enregistré et ce qui disparaît du monde est formulée correctement : l'information absente disparaît du jeu de données, pas de la réalité.
- La présentation décrit trois opérations liées — décontextualisation, catégorisation et mesure — puis les conséquences décisionnelles. Elle ne les attribue pas comme une taxonomie formelle de Nguyen.
- Le schéma de production est explicitement qualifié de non universel et inclut une rétroaction des décisions vers les pratiques et les données futures.
- L'étude du Louvre est distinguée de l'essai de Nguyen et le résultat de 8,2 % est présenté comme une estimation de couverture, non comme une preuve de représentativité.
- Les exemples de bibliothèque, d'urgences et de correspondances sont identifiés comme scénarios construits ; le Louvre reste l'exemple empirique indépendant.
- Le cas ML distingue construit, variable observée, proxy, cible, probabilité prédite et indicateur agrégé. La même variable individuelle peut jouer les rôles de proxy et de cible ; ces rôles ne doivent pas être représentés comme deux variables empiriques distinctes.
- Le temps annoncé de 20 minutes correspond au comptage source documenté dans l'addendum précédent : 3 522 mots à 180 mots/minute. Il s'agit du plafond éditorial, pas d'une validation du temps réellement vécu.

### 11.2 Corrections apportées pendant cette passe

La branche a été mise à jour pour traiter quatre ambiguïtés précises :

1. **Données et nombres.** Le titre de section « Pourquoi transformer le monde en nombres ? » est remplacé par « Pourquoi mettre le monde en données ? ». Les données ne sont pas nécessairement numériques : elles peuvent aussi prendre la forme de catégories, de textes, d'observations codées ou d'autres représentations.
2. **Louvre — unité d'observation.** Le texte précise désormais que l'unité directement détectée est un appareil Bluetooth, et non une personne identifiée. Il ajoute le contexte de collecte (huit capteurs dans l'aile Denon, plusieurs périodes entre avril et août 2010) et le nombre de 80 693 appareils uniques après nettoyage. Les trajectoires d'appareils sont utilisées comme approximation des déplacements des visiteurs.
3. **Catégorisation et classification.** La formulation qui réservait le mot « classification » à la tâche statistique/ML est remplacée. La catégorisation désigne ici l'opération de définition ou d'attribution de catégories ; la classification désigne plus largement l'organisation en classes selon des règles, dont la classification statistique est un cas particulier.
4. **Répétabilité et reproductibilité.** Les deux termes sont séparés : répétition sous conditions aussi constantes que possible, d'une part ; comparaison lorsque certaines conditions spécifiées changent, d'autre part.
5. **Alcoolémie.** Le texte distingue l'estimation instrumentale de l'alcoolémie à partir de l'air expiré et le seuil légal utilisé comme critère de décision. Le seuil n'est pas présenté comme une mesure physiologique exhaustive de l'altération individuelle.
6. **Dénominateur et capture de valeur.** L'exemple des urgences est signalé comme un mécanisme distinct : l'exclusion de personnes du dénominateur d'un indicateur n'est pas, à elle seule, une capture de valeur. Il illustre une limite de périmètre qui peut coexister avec d'autres mécanismes institutionnels.

### 11.3 Points qui restent à surveiller

**P0 — preuve empirique et inférence dans le cas du Louvre**

- Conserver la chaîne explicite : signal Bluetooth détecté → appareil observé → trajectoire d'appareil → approximation d'une présence de visiteur → durée de présence dans une zone.
- Ne pas remplacer « appareils détectés » par « visiteurs observés » comme si les deux unités étaient équivalentes.
- Les 8,2 % sont une estimation construite par comparaison entre appareils détectés et ventes de billets. Ce chiffre ne décrit ni la composition démographique des personnes détectables ni la représentativité de l'échantillon.
- Les durées rapportées dans le texte comprennent deux médianes et une moyenne ; leurs types statistiques doivent rester indiqués à proximité des valeurs. Le graphique simplifié de la branche ne mélange plus ces durées avec l'estimation de couverture.
- Les résultats portent sur l'aile Denon et le dispositif étudié ; ils ne décrivent pas automatiquement l'ensemble du musée ni tous les visiteurs.

**P1 — portée de la classification**

La distinction catégorisation/classification doit faciliter la lecture, non imposer une opposition artificielle entre sciences sociales et machine learning. Dans les usages disciplinaires, « classification » peut désigner des systèmes institutionnels, administratifs ou scientifiques aussi bien qu'une tâche statistique. Si le texte veut isoler le cas institutionnel, il doit le qualifier (« classification institutionnelle ») plutôt que définir le terme général par exclusion de la classification statistique.

**P1 — métrique, dénominateur et valeur**

Trois mécanismes doivent rester séparables dans l'explication :
- représentation incomplète ou dénominateur restreint (exemple des urgences) ;
- capture de valeur lorsqu'un proxy institutionnel devient la définition pratique du succès (exemple de la bibliothèque) ;
- rétroaction comportementale lorsque les acteurs adaptent leurs pratiques aux indicateurs assortis de conséquences.

L'article peut les relier, mais ne doit pas les traiter comme un seul mécanisme causal.

**P1 — objectivité mécanique et métrologie**

Le cas de l'alcoolémie doit rester un exemple de procédure et de seuil de décision, non une démonstration que l'alcootest mesure directement l'aptitude à conduire. Les définitions de répétabilité et de reproductibilité doivent être cohérentes avec le VIM ; la source normative est déjà reliée au concept Wiki Knowledge `data-observation-and-measurement`. Éviter d'introduire ici un développement complet sur le budget d'incertitude, qui dépasserait la question de la story.

**P2 — densité de la partie ML**

Le passage construit/proxy/cible/probabilité/agrégation est utile et cohérent avec l'atelier. La fuite de données (*target leakage*) est une notion supplémentaire ; la conserver uniquement si elle est définie avec suffisamment de contexte et ne détourne pas le fil principal. Une future ressource peut traiter séparément la disponibilité temporelle des variables et la validation d'un modèle prédictif.

**P2 — durée et charge cognitive**

Le compteur partagé fixe 20 minutes à partir de 3 522 mots et d'une convention de 180 mots/minute. La page atteint donc le plafond éditorial. Les pauses interactives, les figures et la densité conceptuelle peuvent augmenter le temps réel ; ne pas raccourcir artificiellement le badge ni ajouter d'exemples sans retirer ou fusionner un élément de moindre valeur.

### 11.4 Répartition documentaire et décisions

- **Knowledge Stories #286** : arbitrages scientifiques, terminologiques, narratifs et pédagogiques sur l'article et son atelier.
- **Knowledge Stories #228** : contrôle du HTML réellement servi, chevauchement des repères de lecture, rendu desktop/mobile, clavier, lecteur d'écran, zoom et reflow.
- **Wiki Knowledge #216** : provenance de Nguyen, claims/localisateurs, résolution des concepts et comparaison inter-sources. La fiche de l'étude du Louvre doit rester la source de l'exemple empirique ; ne pas l'attribuer à Nguyen.
- **Synthèse Wiki Knowledge `limits-of-data-and-value-capture`** : modèle documentaire de l'essai, distinct de l'adaptation éditoriale. Elle doit expliciter la différence entre les deux filtres de représentation chez Nguyen (décontextualisation et classification) et le traitement en aval des métriques et des valeurs. Le découpage pédagogique en trois opérations de la story ne doit pas devenir une taxonomie attribuée directement à l'auteur.

Aucun concept générique supplémentaire (« non-neutralité des données », « dataification » ou équivalent) ne doit être créé avant recherche d'alias et vérification du périmètre du concept canonique `data-observation-and-measurement`. La définition éditoriale de dataification dans la story ne suffit pas à justifier un nouveau concept canonique.

### 11.5 Sources de contrôle

- C. Thi Nguyen, [“The Limits of Data”](https://issues.org/limits-of-data-nguyen/), *Issues in Science and Technology*, vol. XL, no. 2, Winter 2024 : décontextualisation, objectivité mécanique, classification, métriques et valeurs.
- Yuji Yoshimura, Anne Krebs & Carlo Ratti, [“Noninvasive Bluetooth Monitoring of Visitors’ Length of Stay at the Louvre”](https://doi.org/10.1109/MPRV.2017.33), *IEEE Pervasive Computing*, 16(2), 26–34, 2017 : protocole Bluetooth, unité détectée, couverture estimée et limites d'interprétation.
- Sina Fazelpour & David Danks, [“Algorithmic bias: Senses, sources, solutions”](https://doi.org/10.1111/phc3.12760), *Philosophy Compass*, 16(8), e12760, 2021 : spécification des cibles et distinction entre prédiction et intervention.
- JCGM, *International Vocabulary of Metrology (VIM)*, via la source normative reliée au concept Wiki Knowledge `data-observation-and-measurement` : répétabilité, reproductibilité et vocabulaire métrologique.

### 11.6 État de validation

Les changements ci-dessus sont des corrections de source proposées dans la branche de revue. Ils n'ont pas encore été validés par un rendu Quarto, une comparaison visuelle du HTML ou des tests d'accessibilité comportementale. Le contrôle des badges et du reflow reste dans #228. La revue scientifique/pédagogique et la décision finale restent dans #286.

Ne pas fermer ces issues sur la seule base de ce document, d'un commit ou d'un build. Consigner le commit réellement rendu, les preuves navigateur et la décision humaine.


### 11.7 Contrôle de cohérence éditoriale complémentaire — 2 décembre 2026

Une seconde lecture de la source de la PR a relevé plusieurs micro-incohérences qui ne remettaient pas en cause le fond mais pouvaient brouiller l'apprentissage. Elles ont été corrigées dans `calendar/days/jour-01.qmd` :

- Le résumé présentait trois opérations puis une grille de quatre cases qui semblait les mettre au même niveau. La quatrième case est désormais explicitement présentée comme un effet en aval (« Orienter les décisions »), et non comme une quatrième opération de dataification.
- Le libellé « Classer » est remplacé par « Catégoriser » dans la grille, cohérent avec le vocabulaire explicité dans la section consacrée aux catégories.
- L'ouverture du cas Louvre distingue désormais directement la durée de détection d'un appareil Bluetooth et son utilisation comme approximation de la durée de présence d'un visiteur. Cela évite de faire glisser trop tôt l'unité observée vers la personne inférée.
- « Convertissent des situations complexes en nombres » devient « en données structurées et, souvent, en nombres », pour ne pas réduire la dataification aux seules données numériques.
- La section métrologique annonçait quatre questions alors qu'elle en énumérait cinq ; le décompte est corrigé.

#### Cohérence article–atelier

L'atelier 01 a été relu avec l'article. Il couvre les cinq fonctions pédagogiques principales : mesure/proxy et validité de construit (Louvre), construit/variable/proxy/cible (transport), catégories et perte d'information, prédiction/intervention, puis grille d'audit. Il n'est pas nécessaire de dupliquer dans l'atelier l'explication complète de l'étude empirique du Louvre. Le libellé de l'exercice 3 (« Classification : catégories et information perdue ») peut rester, puisqu'il traite précisément d'une opération de classement ; il ne contredit pas la distinction terminologique de l'article.

#### Durée de lecture

Le compteur officiel du dépôt est défini dans `src/utils/reading-time.mjs` : `countReadableWords` retire les blocs de code, scripts, styles et balises HTML, conserve le texte des liens et utilise un débit de 180 mots/minute avec arrondi supérieur (`Math.ceil`). Appliqué à la version de la PR après les corrections de cohérence, il compte **3 965 mots**, soit **23 minutes**. Le badge a donc été corrigé de 20 à 23 min. À titre de sensibilité, un débit de 150 mots/minute donnerait environ 26,4 minutes, sans compter les pauses, les figures ni les interactions. Cette durée dépasse le plafond éditorial de 20 minutes défini pour les stories. Une réduction d'au moins 500 à 600 mots est recommandée pour revenir sous 20 minutes avec une marge, sans dégrader les trois cas d'étude (Louvre, bibliothèque, transport). La cible idéale de 7–15 minutes demanderait une réécriture plus importante. Le comptage lexical indépendant de 3 644 mots mentionné dans une version antérieure de cet audit ne reproduisait pas l'algorithme officiel et est remplacé par cette mesure.

#### Validation non effectuée

Cette passe reste une revue de source. Elle ne constitue pas un contrôle du rendu HTML, de la navigation clavier, du lecteur d'écran, du zoom ou du reflow mobile. Ces preuves relèvent de l'issue #228. La vérification Quarto complète n'a pas été lancée afin de ne pas déclencher de CI non nécessaire.


### 11.8 Audit ciblé des redondances et formulations « captain obvious » — 2 décembre 2026

**Périmètre.** Lecture de la version courante de `calendar/days/jour-01.qmd` sur la branche `fix/jour-01-dataification-editorial-review`. Cette passe identifie les suppressions/fusions candidates ; elle ne supprime pas encore de contenu. Le critère est l'apport marginal de chaque occurrence : nouvelle preuve, distinction, conséquence, transition ou rappel réellement utile au lecteur.

#### Redondances à traiter en priorité

| Priorité | Zone | Répétition observée | Traitement éditorial proposé |
|---|---|---|---|
| P0 | Ouverture / « L'idée en une minute » / « Pourquoi mettre le monde en données ? » | L'idée que les données sont une représentation partielle, construite, qui rend certains aspects visibles et en laisse d'autres hors champ est énoncée dans la promesse, le résumé minute, puis redéveloppée au début de la section sur la portabilité. | Garder une définition nette dans l'ouverture ; faire du résumé minute une vraie carte de progression (trois opérations + effet en aval), sans redéfinir la thèse ; réserver les explications et exemples à la section de portabilité. |
| P0 | Introduction du Louvre / premier paragraphe de l'étude | L'unité directement détectée (appareil Bluetooth, non personne) et l'usage de la durée comme approximation de présence sont expliqués juste avant, puis réintroduits dans la présentation de l'étude. | Fusionner l'introduction et l'entrée de l'étude. Une seule chaîne explicite suffit : signal détecté → appareil → approximation de présence ; conserver ensuite les résultats empiriques. |
| P0 | Louvre / figure de couverture 8,2 % | Le texte explique déjà que les 8,2 % sont estimés par comparaison avec les ventes de billets et ne démontrent pas la représentativité ; la légende de la figure réexplique presque entièrement le même calcul et la même réserve. | Garder le détail méthodologique dans le texte ; réduire la légende à l'interprétation visuelle et à la limite principale, sans refaire le paragraphe. Ne pas supprimer la réserve sur la représentativité. |
| P0 | Transport / liste construit-variable-proxy-cible / légende du schéma | La liste distingue les quatre niveaux ; la légende reprend ensuite presque toute la distinction, y compris le fait que proxy et cible sont deux rôles de la même variable et que l'agrégation produit un indicateur différent. | Garder les définitions dans la liste ; raccourcir la légende à la lecture des flèches et à la seule relation que le schéma rend difficile à voir. Éviter de répéter les définitions en prose, liste et légende. |
| P1 | Section de portabilité | Le paragraphe sur les formats communs, puis celui sur la perte de singularité, puis la phrase en gras « Une donnée n'est pas le phénomène lui-même » reformulent successivement le même compromis. | Conserver le contraste concret (note/commentaire ou autre exemple), condenser le paragraphe explicatif et intégrer la phrase de synthèse à la transition ; éviter une troisième reformulation abstraite. |
| P1 | Objectivité mécanique / alcoolémie | Le texte affirme d'abord que procédure uniforme et validité sont deux questions distinctes, puis conclut à nouveau que la règle uniforme ne mesure pas exhaustivement l'aptitude individuelle et que l'objectivité mécanique diffère de l'exactitude. | Préserver les cinq dimensions d'audit et le cas qui les illustre ; supprimer une des deux phrases de conclusion qui répètent la distinction procédure/validité/exactitude. |
| P1 | Catégories | Le paragraphe du scénario montre déjà que la case unique efface des dimensions ; les deux paragraphes suivants réexpliquent que les catégories déterminent les différences reconnues et qu'une nomenclature a des angles morts. | Fusionner la généralisation et la conséquence institutionnelle en une seule conclusion après le scénario. Conserver la distinction catégorisation/classification, nécessaire à la précision terminologique. |
| P1 | Capture de valeur / bibliothèque | La définition de *value capture* est suivie du cas de bibliothèque, puis d'un paragraphe qui reformule que les équipes réorientent leur travail vers les activités récompensées et que la métrique redéfinit la valeur. | Incorporer l'idée de rétroaction directement à la fin du scénario ; garder une phrase sur l'absence de fraude ou d'intention malveillante uniquement si elle sert à éviter une interprétation morale erronée. |
| P1 | Urgences | Le texte explique le changement de dénominateur dans le scénario, le reformule dans le paragraphe suivant, puis le répète dans le bloc « Vérification ». | Le scénario doit porter les chiffres et le dénominateur ; le bloc interactif doit poser une question ou apporter un test de transfert réellement différent. Sinon supprimer le bloc, qui répète presque mot pour mot l'explication précédente. |
| P1 | Prédiction / intervention | Le premier paragraphe distingue score prédictif, cause et action ; le bloc « Question de méthode » répète que le score ne compare pas les résultats potentiels ; le paragraphe final répète qu'une intervention exige une hypothèse causale et une évaluation. | Réunir la distinction et le critère d'action dans une explication compacte. Garder le bloc seulement s'il fait appliquer le raisonnement à une décision concrète, pas s'il paraphrase la réponse immédiatement donnée. |
| P2 | Contrepoids / conclusion | Les cinq questions d'audit sont suivies d'un résumé en quatre puces qui reprend les mêmes idées (périmètre, proxy, cible, effets des métriques). | Choisir une fonction : soit la grille constitue la synthèse opérationnelle et la conclusion se limite à une thèse mémorable, soit la conclusion conserve les acquis et la grille est raccourcie. Éviter deux listes récapitulatives consécutives. |
| P2 | Transition vers le jour 2 | La dernière phrase sur le réseau de bus ajoute un exemple après la grille et avant la conclusion, alors que le même exemple de transport a déjà servi au proxy, à la cible et à l'intervention. | Supprimer cette phrase ou la transformer en transition explicite vers la question du jour 2 sur la taille et la qualité d'un échantillon. Ne pas introduire un quatrième usage du réseau de transport à cet endroit. |

#### Formulations à faible valeur informative (« captain obvious »)

Les formulations suivantes peuvent être supprimées ou absorbées sans perte conceptuelle, sous réserve de préserver les nuances associées :

- « Une mesure peut être exacte tout en restant incomplète. » — slogan déjà démontré par le Louvre et annoncé dans la promesse ; à conserver seulement si cette phrase devient l'unique conclusion de la section.
- « Il ne s'agit donc pas d'un autre biais d'échantillonnage, mais d'une limite du contenu de la mesure… » — distinction correcte, mais la phrase précédente a déjà posé que la présence dans une zone ne révèle ni regard ni motivation. La réduire à une courte transition « C'est une limite de ce qui est observé, non de la sélection des appareils. »
- « La standardisation rend donc la coordination possible. » — conséquence attendue après la phrase sur comparer, répartir et rendre compte ; fusionner avec celle-ci.
- « La question n'est donc pas de choisir une fois pour toutes entre nombres et récits… » — formulation générale qui répète le compromis déjà illustré ; supprimer si aucun arbitrage nouveau ne suit.
- « L'enjeu n'est pas de supprimer les catégories ou les nomenclatures… » — précaution évidente et non contestée dans le texte ; remplacer par une conséquence opérationnelle concrète ou supprimer.
- « Une catégorie est adaptée — ou non — à une question, une population et une décision. » — principe générique ; le scénario et la phrase précédente l'établissent déjà.
- « Le problème n'est pas que les prêts ou les visites seraient inutiles… » — défense anticipée d'un point que le lecteur n'a pas nécessairement contesté ; intégrer la nuance à la définition de l'indicateur plutôt que lui consacrer une phrase.
- « Ce mécanisme ne suppose ni fraude ni manipulation délibérée. » — à garder uniquement si la suite analyse explicitement les incitations sans intention ; sinon le paragraphe suivant peut être fusionné au scénario.
- « Il ne s'agit pas d'abandonner les données au profit d'impressions… » — faux dilemme non introduit auparavant ; supprimer ou remplacer par le principe précis de triangulation méthodologique.
- « Ces questions ne rendent pas une mesure parfaite ; elles délimitent ce qu'elle permet d'affirmer. » — commentaire métadiscursif évident après une grille d'audit ; peut devenir la phrase de conclusion, mais ne doit pas être suivie d'un second résumé équivalent.

#### Éléments à ne pas couper comme de simples répétitions

- La distinction entre **couverture** de la collecte et **représentativité** de l'échantillon au Louvre : elle est structurante et ne doit pas être aplatie.
- La distinction entre **sélection des appareils** et **contenu de la mesure** : deux limites différentes, même si leur explication peut être resserrée.
- Les cinq dimensions métrologiques (répétabilité, reproductibilité, exactitude, validité de construit, pertinence décisionnelle) : elles ne sont pas synonymes.
- La distinction entre **catégorisation** et **classification** au sens large/statistique : utile pour éviter une définition disciplinaire trop étroite.
- La séparation entre **capture de valeur** (bibliothèque) et **exclusion du dénominateur** (urgences) : mécanismes distincts.
- La chaîne **construit → variable observée → proxy → cible → probabilité prédite → indicateur agrégé** dans l'exemple de transport : elle est dense, mais constitue l'acquis technique central ; supprimer les doublons autour de cette chaîne, pas ses niveaux.
- La distinction **prédiction / intervention causale** : indispensable, mais peut être expliquée une seule fois.
- Les trois cas ancrés (Louvre empirique, bibliothèque construite, transport construit) : les conserver ; réduire plutôt les redites et les micro-exemples périphériques.

#### Ordre recommandé de révision

1. Fusionner les répétitions d'ouverture et l'entrée du Louvre.
2. Alléger les légendes des figures pour qu'elles interprètent le visuel au lieu de paraphraser le corps du texte.
3. Supprimer ou transformer les blocs « pause » qui répètent immédiatement l'explication (urgences et prédiction/intervention en premier).
4. Fusionner les conclusions redondantes dans les sections portabilité, catégories et bibliothèque.
5. Réduire la double synthèse finale (grille + liste de conclusion) et créer une transition réelle vers le jour 2.
6. Recompter avec le compteur officiel ; ne pas annoncer de nouveau temps de lecture avant le recalcul.

**Décision de cette passe :** aucun passage n'est supprimé dans cet addendum. Il constitue la liste de contrôle de la réécriture suivante ; les coupes devront être faites par blocs cohérents, avec vérification que chaque distinction conceptuelle et chaque réserve empirique reste présente une seule fois, au bon endroit.


### 11.9 Révision contrôlée des redondances — 2 décembre 2026

La passe d'édition a été appliquée à `calendar/days/jour-01.qmd` sur la branche `fix/jour-01-editorial-rationalization`, à partir de la version examinée en 11.8. Elle vise les répétitions de formulation, non les distinctions conceptuelles.

#### Résultat quantitatif

- Comptage avec l'algorithme partagé `countReadableWords` : **3 368 mots**, soit **19 minutes** à 180 mots/minute (arrondi supérieur).
- Version de départ examinée : **3 965 mots**, soit **23 minutes**.
- Réduction nette : **597 mots** (environ 15,1 %).
- Le badge de lecture de cette version historique était ajusté à **19 min**. Ce chiffre ne décrit pas le HEAD réconcilié du 3 décembre ; voir la mesure actualisée en 11.12.
- Le comptage porte sur le fichier source selon l'algorithme du dépôt ; il ne remplace ni le rendu Quarto, ni l'inspection navigateur, ni une mesure du temps réel de lecture.

#### Modifications effectuées

1. **Ouverture et résumé minute** — la définition complète de la dataification reste dans l'ouverture. Le résumé minute ne redéfinit plus les données comme représentation partielle ; il annonce directement les trois opérations et leur conséquence en aval.
2. **Louvre** — la chaîne signal Bluetooth → appareil détecté → approximation de présence est explicitée une seule fois à l'entrée de l'exemple. Les détails empiriques sont conservés : huit capteurs, aile Denon, périodes de collecte, 80 693 appareils uniques, deux médianes, moyenne des autres zones, explications possibles des durées et référence primaire.
3. **Couverture et représentativité** — la légende de la figure 8,2 % est raccourcie ; le calcul par comparaison aux ventes de billets et la réserve sur la représentativité restent exposés dans le corps du texte. La distinction entre sélection des appareils et contenu de la mesure est maintenue.
4. **Portabilité** — les paragraphes qui reformulaient le compromis entre forme commune, circulation et perte de contexte sont fusionnés. Les deux exemples (santé et échangeur), le cas des notes, l'argument de Nguyen et la conclusion sur la représentation partielle sont conservés.
5. **Objectivité mécanique** — la conclusion sur la différence entre procédure uniforme, aptitude individuelle et exactitude est condensée sans retirer les cinq critères d'audit ni le détail sur le seuil légal et la mesure instrumentale.
6. **Catégories et métriques** — deux conclusions successives sur les angles morts des catégories sont fusionnées. La définition de catégorisation/classification, le scénario des réclamations multi-catégories, la référence à Bowker et Star et la distinction catégorie/métrique sont conservés. Le bloc interactif sur les choix de classement est maintenu, car il apporte des compromis opérationnels non exposés ailleurs.
7. **Bibliothèque** — la définition de la capture de valeur et ses effets incitatifs sont réunis. Les services rendus moins visibles, le rôle de l'allocation des moyens et la possibilité d'une réorientation sans intention malveillante sont conservés.
8. **Urgences** — le bloc « Vérification » répétait l'explication immédiatement donnée dans le scénario ; il est retiré. Le scénario conserve les valeurs 42→30 minutes et 3→11 %, les deux dénominateurs, les exclusions et les indicateurs complémentaires à publier. La distinction avec la capture de valeur reste explicite.
9. **Transport / construit-proxy-cible** — la légende du schéma ne répète plus les quatre définitions ; elle explicite uniquement le double rôle du statut observé, la probabilité individuelle et le taux agrégé. Les quatre niveaux, la cible binaire, le risque de *target leakage* et les éléments du construit (horaires, couverture, accessibilité, besoins) restent dans le texte.
10. **Prédiction et intervention** — l'introduction et la conclusion sont resserrées. Le bloc méthodologique est conservé, car il ajoute le raisonnement contrefactuel et les options d'évaluation (essai opérationnel contrôlé ou dispositif quasi expérimental). La boucle de rétroaction sur les données futures reste explicitée.
11. **Conclusion et transition** — la phrase générique sur la perfection d'une mesure et l'exemple supplémentaire de ponctualité des bus sont remplacés par une transition vers le jour 2, centrée sur l'inférence à partir d'un échantillon. La conclusion est réduite à trois acquis non redondants.

#### Information conservée et limites de la passe

Le bloc interactif sur la note a été retiré comme bloc séparé, mais ses éléments non redondants (objectifs de l'étudiant, commentaires détaillés, contexte de production et nécessité de relier la note à une décision précise) ont été réintégrés dans le paragraphe sur la portabilité. Le bloc sur les urgences, lui, ne contenait que des reformulations du scénario et des indicateurs déjà explicités. La réduction ne supprime aucun des trois cas structurants : Louvre (empirique), bibliothèque (scénario construit) et transport (scénario construit). Le scénario des urgences est également conservé. Les références bibliographiques et les citations restent présentes.

Les distinctions suivantes sont explicitement préservées : couverture vs représentativité ; sélection des appareils vs contenu de la mesure ; répétabilité vs reproductibilité ; exactitude vs validité de construit vs pertinence décisionnelle ; catégorisation vs classification ; catégorie vs métrique ; capture de valeur vs restriction de dénominateur ; construit vs variable observée vs proxy vs cible vs probabilité prédite vs agrégat ; prédiction vs effet causal ; mesure vs décision.

**Contrôles non effectués :** aucun rendu Quarto, test navigateur, contrôle de liens générés, vérification responsive ou test d'accessibilité comportementale n'a été exécuté pendant cette édition. La validation visuelle et d'accessibilité reste portée par l'issue #228 ; la revue scientifique et pédagogique finale reste portée par #286. Ne pas considérer le comptage lexical comme une preuve de qualité du rendu.


### 11.10 Relecture de cohérence après révision de main — 3 décembre 2026

La relecture a identifié une répétition résiduelle dans le scénario de la bibliothèque : le texte décrivait les services moins visibles, puis reformulait séparément l'effet incitatif de l'allocation des moyens. Ces éléments sont désormais réunis dans un seul paragraphe.

La révision conserve les services moins visibles (aide numérique, espace calme, accompagnement des lecteurs et ressources peu empruntées), le lien entre allocation des moyens et incitations, ainsi que la possibilité d'une réorientation sans volonté de manipuler l'indicateur. La conclusion conserve le mécanisme de *value capture*. La modification ne confond pas cette capture avec l'exclusion d'une partie du dénominateur, qui reste traitée séparément dans l'exemple des urgences.

Elle préserve également la distinction désormais explicite entre finalités (« pourquoi » : standardisation, portabilité, agrégation, simplification) et moyens (« comment » : décontextualisation, catégorisation, mesure). Le comptage lexical doit être recalculé sur le HEAD réconcilié ; les valeurs des versions précédentes ne sont pas reportées.

### 11.11 Réconciliation et validation restante — 3 décembre 2026

La branche a été réinitialisée sur le `main` courant (`7c45c50feeb619a7f71e468ca2df859a6cfb3583`) avant de réappliquer les modifications ciblées. Les évolutions éditoriales récentes, notamment la distinction entre finalités et moyens, sont donc conservées.

Les tests vérifient désormais :
- les trois opérations de représentation et l'étape décisionnelle en aval, sans exiger une quatrième opération « décider » ;
- la décontextualisation comme moyen de représentation, distincte de l'usage institutionnel des métriques.

Le build et les tests doivent être relancés sur ce nouveau HEAD. Les contrôles navigateur, responsive, clavier, lecteur d'écran et preuves de déploiement restent suivis exclusivement dans l'issue #228 ; la revue scientifique et pédagogique reste suivie dans #286. Aucun workflow supplémentaire n'est créé.


### 11.12 Recalcul du temps de lecture sur le HEAD réconcilié — 3 décembre 2026

Après réconciliation avec \`main\` et condensation du scénario de la bibliothèque, le comptage a été recalculé sur le fichier \`calendar/days/jour-01.qmd\` du HEAD \`716601b4bed40368c79921aa5aa6930acddcdd2e\`, avec l'algorithme partagé \`countReadableWords\` de \`src/utils/reading-time.mjs\`.

- Comptage actuel : **2 934 mots**.
- Estimation à 180 mots/minute, arrondie à la minute supérieure : **17 minutes**.
- Le badge de l'article est donc corrigé de **19 min** à **17 min**.
- Les chiffres de la section 11.9 restent un relevé historique de la version examinée le 2 décembre ; ils ne doivent pas être interprétés comme le comptage de la version actuelle.

Le comptage est déterministe sur le fichier source et l'algorithme partagé. Il ne remplace pas une mesure du temps réel de lecture ni les contrôles de rendu et d'accessibilité suivis dans les issues #228 et #286.
