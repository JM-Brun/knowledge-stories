# Story blueprint — Jour 5 : entropie prédictive, désaccord et calibration

**Statut :** brouillon éditorial v1 — hors du site public ; revue scientifique et rendu encore nécessaires.  
**Date de cadrage :** 30 novembre 2026.

## Décision éditoriale

- **Titre :** Une prédiction incertaine signifie-t-elle que le modèle ne sait pas ?
- **Sous-titre :** Entropie prédictive, désaccord et qualité des probabilités.
- **Question directrice :** Que peut-on réellement conclure d'une distribution prédictive diffuse ou concentrée ?
- **Promesse :** distinguer concentration d'une distribution, désaccord entre modèles et fiabilité empirique des probabilités.
- **Public :** data scientists et lecteurs ayant les bases des probabilités.
- **Durée cible :** 10–12 minutes, estimation provisoire fondée sur le volume du brouillon ; à confirmer sur le texte rendu.
- **Fichier de travail :** `editorial/drafts/calendar-2026/jour-05-predictive-uncertainty.qmd`.
- **Page publique actuelle :** `calendar/days/jour-05.qmd`, à ne pas remplacer avant revue et décision explicite d'intégration.

## Thèse

L'entropie prédictive décrit la dispersion d'une distribution ; elle n'identifie pas la cause de l'incertitude et ne garantit pas la fiabilité des probabilités. La comparaison de modèles apporte une information supplémentaire sur leur désaccord. La calibration, elle, confronte les probabilités annoncées aux fréquences observées.

## Démonstrations à conserver

### 1. Entropie binaire

`h(p)=-p\log_2(p)-(1-p)\log_2(1-p)`.

Valeurs de contrôle :
- $h(0.5)=1$ bit ;
- $h(0.9)\approx0.468996$ bit ;
- $h(0.99)\approx0.080793$ bit ;
- $h(1)=0$.

La courbe doit illustrer la symétrie et le maximum à $p=0.5$, sans suggérer que la concentration mesure la justesse.

### 2. Désaccord entre deux modèles

Avec deux modèles équiprobables :
- modèle 1 : $(0.99,0.01)$ ;
- modèle 2 : $(0.01,0.99)$ ;
- prédiction moyenne : $(0.5,0.5)$.

La moyenne a une entropie de 1 bit. L'entropie conditionnelle moyenne est $h(0.99)\approx0.080793$ bit, d'où $I(Y;M)\approx0.919207$ bit.

Dans le cas où les deux modèles prédisent $(0.5,0.5)$, l'entropie prédictive reste 1 bit mais l'information mutuelle vaut 0.

**Précaution :** $M$ désigne ici le modèle tiré avec les poids fixés et $Y$ une classe tirée selon sa distribution. Cette information mutuelle résume le désaccord des distributions prédictives dans cet ensemble fini ; elle ne constitue pas une mesure absolue de l'ignorance réelle.

### 3. Concentration et calibration

Exemple contrôlable : 100 observations, chacune prédite positive à $p=0.9$, avec 50 positives et 50 négatives observées.

- Entropie de chaque distribution : (h(0.9)approx0.469) bit.
- Fréquence observée dans le groupe : 0.5 ; écart à la probabilité annoncée : 0.4.
- Brier moyen : (0.5(0.9-1)^2+0.5(0.9-0)^2=0.41).
- Log-loss moyenne (nats) : (-0.5ln(0.9)-0.5ln(0.1)approx1.204).
- Référence $p=0.5$ : Brier (=0.25), log-loss (=ln 2approx0.693).

Ce mini-exemple illustre un groupe de prédictions et ne remplace pas une évaluation de calibration sur validation représentative. Il ne faut pas confondre calibration, discrimination et qualité globale.

## Architecture pédagogique

1. **Accroche** — deux situations avec la même prédiction moyenne.
2. **Entropie** — surprise puis surprise moyenne ; valeurs binaires calculées.
3. **Désaccord** — même entropie prédictive, distributions individuelles différentes ; calcul d'information mutuelle.
4. **Cadre d'interprétation** — décomposition bayésienne et limites du vocabulaire aleatoric/epistemic.
5. **Fiabilité** — exemple chiffré de probabilités concentrées mais mal calibrées ; frontière claire avec J18.
6. **Action** — choisir le diagnostic selon la question posée.

## Frontières entre journées

- **J04 → J05 :** covariance/corrélation capturent une dépendance linéaire ; information mutuelle décrit une dépendance générale, sans établir de causalité.
- **J05 / J18 :** J05 traite la concentration et le désaccord ; J18 doit traiter la correspondance entre probabilités annoncées et fréquences observées.
- Ne pas réintroduire l'entropie différentielle dans ce récit : son traitement exige d'expliquer la dépendance à la mesure et au changement d'unité. À réserver à un approfondissement.

## Sources et traçabilité des affirmations

- Shannon (1948), “A Mathematical Theory of Communication” — définition de l'entropie et de l'information.
- Cover & Thomas, *Elements of Information Theory*, 2e éd. — entropie conditionnelle, information mutuelle et identités.
- Hüllermeier & Waegeman (2021), DOI [10.1007/s10994-021-05946-3](https://doi.org/10.1007/s10994-021-05946-3) — incertitudes aleatoric/epistemic, cadres de formalisation, calibration et ensembles.
- Guo et al. (2017), [On Calibration of Modern Neural Networks](https://proceedings.mlr.press/v70/guo17a.html) — définition et importance de la calibration des probabilités de classification.

## Limites et contrôles restants

- Vérifier les valeurs numériques par un script indépendant et conserver les résultats.
- Vérifier les références bibliographiques et les liens stables.
- Vérifier la cohérence exacte de la décomposition bayésienne et la portée de son interprétation.
- Rendre le brouillon dans un projet Quarto isolé ; contrôler MathJax, SVG, ancres, tableaux, liens et durée réelle.
- Effectuer revue visuelle desktop/mobile, navigation clavier et revue éditoriale finale.
- Ne pas modifier la route publique J05 tant que ces contrôles ne sont pas passés et que la décision d'intégration n'a pas été prise.


## État de validation — 30 novembre 2026

La PR #297 a été fusionnée. Le brouillon et le blueprint sont désormais présents sur `main`, mais la page publique `calendar/days/jour-05.qmd` reste inchangée.

Un premier rendu Quarto isolé a réussi dans le run [46439498762](https://github.com/JM-Brun/knowledge-stories/actions/runs/46439498762), avec l'artefact [day-05-editorial-preview](https://github.com/JM-Brun/knowledge-stories/actions/runs/46439498762/artifacts/15388903064) (expiration le 7 décembre 2026). Le contrôle du HTML généré confirme le français, MathJax, 12 blocs mathématiques affichés, 21 expressions mathématiques inline, un SVG avec titre et description accessibles, et les calculs Brier/log-loss attendus.

Cette première prévisualisation précède l'ajout du conteneur défilable mobile. La version courante ajoute `.diagram-scroll`, `role="region"` et `tabindex="0"` ; une nouvelle exécution CI doit confirmer le rendu de cette version. L'inspection visuelle dans un navigateur, le test réel du défilement mobile, la navigation clavier et les technologies d'assistance restent à faire.

Le build Quarto et les contrôles qualité de la PR #297 ont réussi. Aucun déploiement public de contenu J05 n'a été effectué.


### Rendu privé avec conteneur mobile — validé le 30 novembre 2026

Le second rendu Quarto a réussi dans le run [46440374892](https://github.com/JM-Brun/knowledge-stories/actions/runs/46440374892). L'artefact [day-05-editorial-preview](https://github.com/JM-Brun/knowledge-stories/actions/runs/46440374892/artifacts/15388014533) expire le 7 décembre 2026.

Le HTML généré confirme :
- locale française et chargement de MathJax ;
- 12 blocs de mathématiques affichés et 21 expressions inline ;
- un SVG avec `title`, `desc` et `aria-labelledby` ;
- un conteneur `.diagram-scroll` avec `role="region"` et `tabindex="0"` ;
- présence des résultats numériques du Brier, de la log-loss et de l'information mutuelle.

Le build Quarto, la validation du calendrier et les contrôles qualité CI ont réussi. L'artefact reste un aperçu statique : aucune capture navigateur n'a été validée. Le défilement tactile réel, le parcours clavier et les technologies d'assistance restent à tester manuellement.
