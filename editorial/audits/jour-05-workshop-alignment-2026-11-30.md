# Revue de cohérence — jour 5 et atelier

Date : 30 novembre 2026  
Article : `calendar/days/jour-05.qmd`  
Atelier : `calendar/exercices/jour-05.qmd`

## Constat

L'article publié est centré sur l'entropie prédictive, l'entropie conditionnelle, l'information mutuelle entre modèle et prédiction, puis les limites de l'interprétation aleatoric/epistemic.

L'atelier comportait encore une question sur un « service A » et le score de Brier, avec une correction sur une fréquence de pluie à 50 %. Ce scénario n'apparaît plus dans l'article depuis le recentrage de la PR #204. L'exercice était donc orphelin : il introduisait une métrique et un exemple absents du récit, sans préparation ni source dans cette journée.

## Correction proposée

Les quatre exercices sont maintenant alignés sur le contenu effectivement enseigné :
1. comparaison des entropies de deux distributions binaires ;
2. calcul de la prédiction moyenne, de l'entropie conditionnelle et de l'information mutuelle pour les deux modèles en désaccord ;
3. même calcul pour deux modèles qui partagent une distribution diffuse ;
4. limites d'un ensemble fini sans désaccord apparent.

Les valeurs ont été vérifiées :
- `h(0,5)=1` bit ;
- `h(0,9)≈0,468996` bit ;
- `h(0,99)≈0,080793` bit ;
- `I(Y;M)≈0,919207` bit dans le cas du désaccord ;
- `I(Y;M)=0` dans le cas partagé.

Les corrections explicitent le poids égal des modèles et distinguent la prédiction moyenne de l'entropie conditionnelle moyenne.

## Travail restant sur J05

- [ ] Relecture novice complète de l'article et de l'atelier révisé.
- [ ] Vérifier que la distinction entre distribution prédictive, entropie conditionnelle et information mutuelle est comprise sans confondre variable prédite et identité du modèle.
- [ ] Vérifier les localisateurs exacts des références Shannon, Cover & Thomas, Hüllermeier & Waegeman et Kendall & Gal.
- [ ] Mesurer la durée réelle de lecture sur HTML ; l'article annonce 10–12 min et l'atelier 5–8 min.
- [ ] Contrôler figure, formules, liens, reflow desktop/mobile, clavier, focus, contrastes et lecteur d'écran.
- [ ] Build sur le commit final, consignation des preuves et décision humaine.

La page J05 est indiquée comme publiée dans le manifeste actuel. Cette PR ne change ni son statut ni son contenu public ; elle corrige uniquement l'atelier et ajoute ce relevé privé. L'issue #157 reste ouverte.
