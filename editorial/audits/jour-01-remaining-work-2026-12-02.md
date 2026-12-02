# Jour 1 — travail restant après correction éditoriale

Date de consolidation : 2026-12-02  
Page : [Jour 1 — Ce que les chiffres ne savent pas voir](https://jm-brun.github.io/knowledge-stories/calendar/days/jour-01.html)  
Source intellectuelle principale : [C. Thi Nguyen, “The Limits of Data”](https://issues.org/limits-of-data-nguyen/)  
Correction intégrée : [PR #351](https://github.com/JM-Brun/knowledge-stories/pull/351)  
Audit historique : [audit de provenance et de métadonnées](./jour-01-source-and-page-metadata-review-2026-11-30.md)

## 1. État de référence

La PR #351 est fusionnée dans `main` (merge commit `c6fd74269c71c4ea5d6e6f4cd4468dc97b04af6a`). La correction maintient une attribution visible de la dette intellectuelle envers Nguyen, sans reprendre la succession de ses exemples.

La story utilise désormais :
- l'étude empirique indépendante de Yoshimura, Krebs et Ratti (2017) sur les temps de présence estimés au Louvre ;
- des scénarios construits autour d'un réseau de transport (classification, proxy, cible et intervention) ;
- un scénario construit de bibliothèque pour la capture de valeur ;
- un scénario construit de service d'urgences pour l'effet du dénominateur.

Les scénarios construits ne sont pas des résultats empiriques. L'étude du Louvre n'est pas un exemple de Nguyen et ne mesure pas directement l'attention, la compréhension ou l'appréciation esthétique. Les trois filtres et les schémas sont des reconstructions pédagogiques, pas une taxonomie ni des figures formelles publiées par Nguyen.

Le compteur partagé appliqué au corps source donne **3 522 mots**, soit environ **19,6 minutes** à 180 mots/minute (affichage arrondi : **20 min**). Ce comptage ne valide ni le rendu HTML ni le temps réel de lecture.

## 2. Travail restant — ordre recommandé

### A. Rendu et inspection visuelle — priorité 1

- [ ] Construire le site Quarto depuis l'état courant de `main` et vérifier que le build aboutit.
- [ ] Inspecter la page rendue sur desktop et mobile : hiérarchie des titres, paragraphes, encadrés, tableaux, équations, légendes et notes.
- [ ] Examiner les trois SVG à leur taille effective : lisibilité, absence de coupure, cohérence entre dessin, légende et texte alternatif.
- [ ] Vérifier le défilement horizontal des schémas sur petit écran, y compris au clavier.
- [ ] Contrôler les ancres internes, liens bibliographiques et liens vers l'atelier.
- [ ] Vérifier que la durée affichée reste synchronisée avec le compteur après rendu.

Consigner le commit exact testé, la version/commande Quarto, le résultat du build, les navigateurs et viewports utilisés, ainsi que les anomalies. Un build réussi ne vaut pas inspection visuelle.

### B. Accessibilité en situation — priorité 2

- [ ] Parcourir toute la page au clavier : ordre de tabulation, focus visible, accès aux liens et aux régions défilables.
- [ ] Vérifier zoom et reflow, sans perte d'information ni chevauchement.
- [ ] Tester les SVG avec un lecteur d'écran : titre, description et alternative doivent communiquer leur sens utile.
- [ ] Tester l'atelier et ses éléments `details/summary` au clavier et avec une technologie d'assistance.
- [ ] Recontrôler les contrastes dans le rendu réel, notamment les petits textes et les libellés des figures.

Consigner l'environnement, le parcours et le résultat de chaque contrôle. Les attributs ARIA et les contrôles statiques antérieurs ne suffisent pas à déclarer l'accessibilité validée.

### C. Relecture pédagogique et scientifique — priorité 3

- [ ] Relire la story intégralement comme un lecteur novice, et non uniquement les sections modifiées.
- [ ] Vérifier la progression : bénéfice de la standardisation → perte de contexte → classification → métriques et valeurs → capture de valeur → pluralisme méthodologique.
- [ ] Vérifier que chaque exemple a une fonction pédagogique distincte et n'est pas une simple répétition du précédent.
- [ ] Confirmer que le statut de chaque situation est explicite : étude empirique indépendante ou scénario construit.
- [ ] Recontrôler les chiffres et limites attribués à l'étude du Louvre dans la publication originale ; ne jamais transformer une durée de présence en mesure d'intérêt ou d'expérience.
- [ ] Vérifier que les idées empruntées à Nguyen restent attribuées, sans lui attribuer les exemples autonomes ni les trois filtres reconstruits.
- [ ] Vérifier les distinctions construit / variable observée / proxy / cible et prédiction / intervention.
- [ ] Vérifier que les exercices évaluent les acquis annoncés et utilisent les mêmes définitions que l'article.
- [ ] Maintenir la limite éditoriale de 20 minutes : toute nouvelle matière doit remplacer ou condenser, pas simplement s'ajouter.

Critère : aucune affirmation empirique non sourcée, aucun scénario construit présenté comme observation réelle, aucune attribution ambiguë et aucune répétition sans gain pédagogique.

### D. Navigation et intégration calendrier — priorité 4

- [ ] Vérifier dans le rendu les liens article → atelier et atelier → article.
- [ ] Vérifier le retour au calendrier, les index FR/EN et la destination du jour 2.
- [ ] Vérifier que le manifeste conserve son rôle minimal de publication/navigation et que le front matter public reste éditorial.
- [ ] Vérifier les destinations réelles dans le rendu ; la cohérence des chemins source n'est qu'un contrôle préalable.

### E. Clôture et preuves — priorité 5

- [ ] Ajouter ici un compte rendu bref des tests réalisés, avec date et commit.
- [ ] Distinguer validations automatisées, inspections manuelles et décisions éditoriales.
- [ ] Clore le suivi uniquement lorsque les contrôles bloquants sont réalisés ou qu'une exception est explicitement acceptée.
- [ ] Ne pas modifier le statut publié ni le contenu public pour masquer un défaut de validation.

## 3. Suivi documentaire inter-dépôts

La fiche de Yoshimura, Krebs et Ratti doit rester enregistrée dans Wiki Knowledge comme source empirique indépendante et être reliée à Nguyen comme source complémentaire. Le suivi correspondant est distinct : [Wiki Knowledge PR #363](https://github.com/JM-Brun/wiki-knowledge/pull/363).

À la clôture :
- vérifier que la PR #363 est intégrée et que le registre canonique est synchronisé avec la fiche ;
- vérifier que la synthèse distingue l'argument de Nguyen de l'étude indépendante du Louvre ;
- ne pas recopier les identifiants internes, claims ou graphe de preuves dans le manifeste public de Knowledge Stories.

Ce contrôle inter-dépôts garantit la traçabilité documentaire ; il ne remplace aucun test de rendu ou d'accessibilité.

## 4. Stratégie de validation et économie CI

Privilégier un build local et les contrôles ciblés déjà disponibles. Ne pas ajouter de workflow spécifique à Jour 1 et ne pas déclencher une CI complète pour répéter des contrôles exécutables localement. Utiliser les workflows existants lorsqu'une validation distante est réellement nécessaire.

Ne pas déclarer la story « entièrement auditée » sur la seule base d'une CI verte, d'un rendu Quarto réussi ou d'un contrôle statique. La clôture combine preuves documentaires, éditoriales, visuelles et d'accessibilité.

## 5. Définition de terminé

Jour 1 pourra être considéré comme clos lorsque :

1. la version rendue correspondant au commit examiné a été contrôlée sur desktop et mobile ;
2. les parcours clavier et technologies d'assistance ont été testés et les défauts bloquants traités ;
3. la relecture finale confirme la cohérence scientifique, la provenance des exemples et la progression pédagogique ;
4. les liens article/atelier/calendrier/jour 2 et les variantes FR/EN fonctionnent ;
5. le statut de la source Louvre dans Wiki Knowledge et sa séparation d'avec Nguyen sont confirmés ;
6. les preuves, limites et éventuelles réserves sont consignées ici.

**État au 2026-12-02 :** correction éditoriale intégrée ; comptage source effectué ; rendu Quarto courant, inspection navigateur, accessibilité comportementale et clôture pédagogique restent à effectuer.
