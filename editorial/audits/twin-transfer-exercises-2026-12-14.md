# Exercices de transfert — parcours essentiel du paradoxe des jumeaux

Date : 14 décembre 2026  
Statut : intégrés dans les trois articles sur la branche de travail ; validation de rendu encore requise.  
Périmètre : temps propre (02), simultanéité (03), asymétrie (04).

## Décision pédagogique

Les exercices sont placés directement dans les articles, immédiatement après l'explication et avant la synthèse ou la navigation de sortie. Cette localisation évite de séparer l'exercice de son contexte et rend le contrôle de compréhension visible au moment utile.

Chaque exercice comporte un énoncé autonome, une correction repliable par défaut, un raisonnement explicite et un diagnostic de la confusion visée. Ils sont des exercices de transfert, pas des QCM de restitution.

## 02 — Temps propre : comparer deux trajectoires

**Emplacement.** Après la démonstration de maximalité du temps propre, avant la section sur les tests expérimentaux.

**Compétence visée.** Calculer le temps propre sur une trajectoire à vitesse variable et comparer deux lignes d'univers reliant les mêmes événements.

**Résultat attendu.** L'horloge inertielle accumule 12 ans. L'horloge mobile accumule
$$
2\left(3\sqrt{1-0{,}6^2}+3\sqrt{1-0{,}8^2}\right)=8{,}4\text{ ans}.
$$
La substitution de la vitesse moyenne en valeur absolue, $0{,}7c$, donnerait environ 8,57 ans et non 8,4 ans : l'intégrande du temps propre est non linéaire en $v$.

**Confusion diagnostiquée.** Remplacer une trajectoire à vitesse variable par une vitesse moyenne avant d'intégrer le temps propre.

## 03 — Simultanéité : distinguer émission et simultanéité

**Emplacement.** Après l'application au demi-tour et la distinction entre lecture locale, date attribuée et image reçue, avant la synthèse.

**Compétence visée.** Combiner le temps de propagation de la lumière avec la transformation de Lorentz, sans confondre les événements concernés.

**Résultat attendu.** Pour $t=6$ ans, $x=5$ années-lumière et $c=1$ année-lumière/an, le signal reçu a été émis à $t=1$ an. Les référentiels de vitesse $+0{,}5c$ et $-0{,}5c$ attribuent respectivement les dates simultanées 3,5 ans et 8,5 ans. Ces trois dates correspondent à trois événements terrestres distincts.

**Confusion diagnostiquée.** Prendre la date de l'événement qui a émis la lumière reçue pour la date de l'événement distant simultané.

## 04 — Asymétrie : accélération propre et accélération de coordonnées

**Emplacement.** Après l'explication du caractère local de l'accéléromètre et de la dépendance de l'accélération de coordonnées, avant la synthèse.

**Compétence visée.** Comprendre qu'un changement de coordonnées peut rendre un objet immobile dans la description sans annuler son accélération propre.

**Résultat attendu.** Si l'accéléromètre de Kara indique $2\,\mathrm{m/s^2}$, cette lecture ne devient pas nulle parce qu'un système de coordonnées est choisi dans lequel Kara reste immobile. L'accélération propre est une mesure locale de sa ligne d'univers ; l'accélération de coordonnées dépend du système choisi. L'apparence d'une station accélérée ne suffit pas à déduire ce qu'indiquerait son propre accéléromètre.

**Confusion diagnostiquée.** Assimiler immobilité dans les coordonnées et mouvement inertiel, ou assimiler accélération de coordonnées et accélération propre.

## Cohérence avec les articles

- Les exercices ne modifient ni les objectifs d'apprentissage déclarés, ni les prérequis, ni l'ordre de la série.
- L'exercice sur le temps propre complète le calcul à vitesse constante déjà présenté et rend explicite le traitement d'une vitesse variable.
- L'exercice sur la simultanéité réutilise la distinction conceptuelle du cours dans un jeu de données différent.
- L'exercice sur l'asymétrie évite de répéter l'expérience de symétrie déjà présente dans les articles ; il teste plutôt la distinction entre mesures propres et descriptions coordonnées.
- Les corrections sont repliées par défaut via l'élément HTML natif `details/summary`, qui fournit un contrôle clavier standard dans les navigateurs modernes.

## Vérifications et limites

**Contrôles effectués :**
1. Les calculs numériques ont été recalculés indépendamment.
2. Les trois exercices ont été insérés dans les articles concernés.
3. Les emplacements ont été choisis en fonction de la progression réelle de chaque article.
4. Les énoncés ne changent pas le graphe de dépendances de la série.

**Contrôles non effectués :**
1. Le rendu Astro/MDX n'a pas été compilé dans cet environnement.
2. L'ouverture/fermeture au clavier et l'accessibilité du rendu final n'ont pas été vérifiées dans un navigateur.
3. Aucune mesure utilisateur ne permet encore d'affirmer que ces exercices améliorent effectivement l'apprentissage.

Le statut des articles reste `review`. Cette modification ajoute des occasions de vérification de la compréhension ; elle ne constitue ni une validation scientifique exhaustive ni une autorisation de publication.
