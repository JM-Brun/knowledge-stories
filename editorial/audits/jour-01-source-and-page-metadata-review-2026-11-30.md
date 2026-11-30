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