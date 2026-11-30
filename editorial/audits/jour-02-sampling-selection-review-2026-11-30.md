# Revue indépendante — jour 2 : échantillonnage, sélection et changement de distribution

Date : 30 novembre 2026  
Page examinée : `calendar/days/jour-02.qmd`  
Statut : revue documentaire et mathématique de la source courante ; aucune publication ni validation de rendu n'est déduite.

## 1. Reproduction des résultats quantitatifs

### Deux sondages

La population fictive comporte 100 000 utilisateurs, répartis en deux strates de même taille :
- réguliers : 50 000, moyenne fixée à 10 ;
- occasionnels : 50 000, moyenne fixée à 20.

La moyenne cible vaut donc
`0,5 × 10 + 0,5 × 20 = 15`.

- L'enquête A observe les 50 000 réguliers et aucun occasionnel. Sa moyenne de 10 décrit exactement la strate régulière, pas la population entière.
- L'enquête B tire 500 unités dans chaque strate. Avec les poids de population 0,5 / 0,5, l'estimateur stratifié est `0,5 × moyenne réguliers + 0,5 × moyenne occasionnels`.

L'estimateur est sans biais sous le plan annoncé (tirage aléatoire dans chaque strate, poids de population connus et réponses complètes). La page précise que les moyennes de strate sont fixées à 10 et 20 dans l'exemple : l'estimation vaut alors exactement 15. Dans une enquête réelle, les observations varient au sein des strates et l'estimation varie ; les variances intra-strates sont absentes, donc aucune erreur-type ne peut être calculée ici.

**Conclusion :** chiffres et interprétation sont cohérents. La simplification « toutes les réponses de chaque strate valent 10 ou 20 » est bien signalée par la phrase indiquant que les scores des groupes sont fixés.

### Pondération de composition

Les poids cible/source sont corrects :
- réguliers : `0,50 / 0,90 = 0,5556` ;
- occasionnels : `0,50 / 0,10 = 5`.

La formule d'importance pondérée du risque cible,
`R_t(f) = E_{P_s}[(p_t(X)/p_s(X)) ℓ(f(X),Y)]`,
est correcte sous *covariate shift*, c'est-à-dire si `P_t(Y|X) = P_s(Y|X)` et si la distribution cible est absolument continue par rapport à la source (support cible couvert par la source). La page énonce la stabilité conditionnelle et le support commun. Elle avertit aussi à juste titre que les poids élevés rendent l'estimation instable.

## 2. Sélection et collisionneur

Le DAG de la figure représente correctement deux causes (satisfaction et difficulté d'utilisation) convergeant vers l'activité à six mois. Restreindre l'analyse aux personnes actives revient à conditionner sur un effet commun ; cela peut induire une association entre ses causes même si elles étaient indépendantes dans la population.

La formulation reste prudente (« peuvent devenir statistiquement associées ») et ne fixe pas un signe qui dépendrait des mécanismes causaux précis. Le mécanisme est conforme à Hernán & Robins, *Causal Inference: What If*, chapitre 6.3 sur les collisions et l'indépendance conditionnelle, et chapitre 8.2 sur les exemples de biais de sélection (version PDF du 2 janvier 2024).

## 3. Taxonomie du changement de distribution

Les définitions du tableau sont globalement correctes :
- *covariate shift* : `P(X)` change tandis que `P(Y|X)` reste stable ;
- *label shift* / *prior probability shift* : `P(Y)` change tandis que `P(X|Y)` reste stable ;
- *concept drift* : la relation `P(Y|X)` change.

**Nuance terminologique à conserver :** Moreno-Torres et al. (2012) proposent le terme *concept shift* pour le cas où `P(X)` reste stable et `P(Y|X)` change. Dans l'usage ML plus large, *concept drift* désigne souvent le changement de `P(Y|X)`, même si `P(X)` change également. Le texte de la page indique que les phénomènes peuvent coexister ; une précision terminologique a été ajoutée pour rendre explicite cette convention plutôt que de présenter les noms comme universels.

Référence de contrôle : Moreno-Torres, J. G. et al. (2012), “A unifying view on dataset shift in classification”, *Pattern Recognition*, 45(1), 521–530, DOI 10.1016/j.patcog.2011.06.019.

## 4. Sources et traçabilité

- Moreno-Torres et al. (2012) : terminologie unifiée des changements de distribution, notamment sections 4.1–4.3 et conclusion.
- Sugiyama, Krauledat & Müller (2007), “Covariate Shift Adaptation by Importance Weighted Cross Validation”, *JMLR*, 8(35), 985–1005 : définition du covariate shift et validation pondérée. La notice JMLR précise l'invariance de `P(Y|X)`.
- Hernán & Robins, *Causal Inference: What If*, version PDF du 2 janvier 2024 : chapitres 6.3 et 8.2 pour les collisions et le biais de sélection.

**Lien corrigé :** l'ancienne URL Harvard de la page de livre redirige désormais vers une page de profil qui ne donne pas accès au livre. Le lien de la page J02 est remplacé par le PDF officiel de la version du 2 janvier 2024. Cette version est explicitement datée pour éviter de mélanger ses localisateurs avec ceux des éditions ultérieures.

## 5. Décision et reste à faire

- Aucun défaut de calcul identifié.
- Les hypothèses de l'estimateur stratifié et de la pondération sont explicitement formulées.
- La distinction entre sélection de l'échantillon et biais de collisionneur est intelligible ; la figure illustre le second mécanisme sans prétendre qu'il explique tous les biais d'échantillonnage.
- La taxonomie des changements de distribution a été précisée dans la page pour éviter l'ambiguïté entre *concept shift* et *concept drift*.
- Le lien vers *What If* a été remplacé par un accès PDF vérifié.

Restent à effectuer : relecture novice, vérification détaillée de l'atelier et de ses réponses, mesure de durée sur HTML rendu, contrôle des figures et équations desktop/mobile, navigation clavier et lecteur d'écran. Aucun contrôle de navigateur ou build n'est revendiqué dans cette revue.
