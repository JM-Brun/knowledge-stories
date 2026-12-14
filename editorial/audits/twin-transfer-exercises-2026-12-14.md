# Exercices de transfert — parcours essentiel du paradoxe des jumeaux

Date : 14 décembre 2026  
Statut : proposition éditoriale à intégrer après validation du contenu des articles.  
Périmètre : temps propre (02), simultanéité (03), asymétrie (04).

## Décision pédagogique

Les trois articles ont des objectifs d'apprentissage explicites, mais leur lecture ne fournit pas encore de preuve observable que le lecteur sait transférer les raisonnements à un cas légèrement différent. Ajouter un exercice court à la fin de chacun des trois articles est préférable à une fiche séparée : le retour intervient immédiatement après l'explication et les exercices restent alignés sur l'objectif local.

Chaque exercice doit comporter :
- un énoncé autonome, avec conventions et données explicites ;
- une question qui exige un calcul ou une distinction, pas seulement une définition ;
- une correction repliable, mais complète ;
- un diagnostic du piège conceptuel visé.

Ne pas transformer ces exercices en validation de statut scientifique : ils testent la compréhension du modèle présenté, pas la validité expérimentale du scénario des jumeaux.

---

## 02 — Temps propre : intégrer une vitesse variable

**Objectif ciblé.** Dériver le temps propre à partir de la trajectoire, et ne pas appliquer un unique facteur de Lorentz à un mouvement dont la vitesse varie.

**Énoncé.** Dans un référentiel inertiel de Minkowski, une horloge suit une trajectoire temporelle pendant 10 ans de temps coordonnée. Sa vitesse vaut $0{,}6c$ pendant les 6 premières années, puis $0{,}8c$ pendant les 4 dernières. On néglige la durée des transitions entre ces phases. Calculer le temps propre total. Comparer au résultat qu'on obtiendrait en remplaçant à tort les deux phases par une vitesse constante égale à la vitesse moyenne temporelle.

**Correction raisonnée.**

Sur chaque phase, $d\tau=dt\sqrt{1-v^2/c^2}$. La première phase contribue $6\sqrt{1-0{,}6^2}=6\times0{,}8=4{,}8$ ans. La seconde contribue $4\sqrt{1-0{,}8^2}=4\times0{,}6=2{,}4$ ans. Le total est donc **7,2 ans**.

La vitesse moyenne temporelle vaut $(6\times0{,}6+4\times0{,}8)/10=0{,}68c$. L'utiliser sur les 10 ans donnerait $10\sqrt{1-0{,}68^2}\approx7{,}33$ ans : ce résultat est différent, car la fonction $v\mapsto\sqrt{1-v^2/c^2}$ n'est pas linéaire. Même la vitesse moyenne temporelle ne suffit donc pas à reconstruire l'intégrale du temps propre. Il faut intégrer ou sommer les contributions phase par phase.

**Piège diagnostiqué.** Croire que le temps propre se calcule en remplaçant une vitesse variable par sa moyenne, alors que l'intégrande est une fonction non linéaire de la vitesse.

**Critère de réussite.** Le lecteur écrit une somme pondérée par les durées, obtient 7,2 ans et explique pourquoi la vitesse moyenne ne suffit pas.

---

## 03 — Simultanéité : changer le signe de la vitesse

**Objectif ciblé.** Appliquer la transformation temporelle de Lorentz en conservant une convention de signe cohérente, et distinguer date attribuée et lecture d'horloge.

**Énoncé.** Un événement du vaisseau se produit aux coordonnées terrestres $t=4$ ans et $x=3$ années-lumière. On prend $c=1$ année-lumière/an. Juste avant cet événement, le référentiel inertiel du vaisseau se déplace à $u=+0{,}6c$ par rapport à la Terre ; juste après, le référentiel utilisé se déplace à $u=-0{,}6c$. Pour chacun des deux référentiels, déterminer la date terrestre de l'événement simultané avec l'événement du vaisseau, en utilisant $t'=\gamma(t-ux/c^2)$. Calculer l'écart entre les deux dates et interpréter-le.

**Correction raisonnée.**

À $t'=\mathrm{constante}$, les événements terrestres simultanés avec l'événement du vaisseau vérifient $t_{\mathrm{Terre}}=t-ux/c^2$. Avec $u=+0{,}6c$, on obtient $4-0{,}6\times3=2{,}2$ ans. Avec $u=-0{,}6c$, on obtient $4+0{,}6\times3=5{,}8$ ans. L'écart entre les deux attributions est **3,6 ans**.

Aucune horloge terrestre ne saute de 2,2 à 5,8 ans. Les deux valeurs désignent deux événements terrestres distincts, chacun déclaré simultané avec le même événement local du vaisseau par un référentiel différent. Le facteur $\gamma$ n'intervient pas dans cette résolution à $t'=\mathrm{constante}$, car il multiplie les deux côtés de la relation sans modifier la condition de simultanéité.

**Piège diagnostiqué.** Interpréter le changement de date attribuée comme une accélération de l'horloge distante, ou oublier le signe de $u$.

**Critère de réussite.** Le lecteur obtient 2,2 ans et 5,8 ans, justifie le signe, puis identifie explicitement les deux événements distants différents.

---

## 04 — Asymétrie : l'accélération ne suffit pas à prédire l'âge

**Objectif ciblé.** Distinguer accélération propre et différence de temps propre, et raisonner sur les trajectoires complètes.

**Énoncé.** Deux voyageurs partent du même événement depuis une station inertielle, dans des directions opposées, à la même vitesse de valeur absolue $0{,}8c$. Au même instant du référentiel de la station, ils font demi-tour de façon symétrique, puis reviennent à la station et se retrouvent au même événement. Leurs profils de vitesse en fonction du temps de la station sont identiques en valeur absolue. Un lecteur affirme : « Dès qu'une trajectoire comporte une accélération propre, cette accélération suffit à déterminer le vieillissement relatif ; le voyageur qui accélère le plus doit revenir plus jeune. » Peut-on déduire une différence d'âge entre ces deux voyageurs à partir de la seule présence de l'accélération ?

**Correction raisonnée.**

Non. Par symétrie, les deux lignes d'univers sont reliées par une réflexion spatiale dans le référentiel de la station. Elles ont donc la même vitesse en valeur absolue à chaque instant de temps coordonnée. Leurs temps propres sont égaux :
$$
\Delta\tau_1=\int\sqrt{1-v_1(t)^2/c^2}\,dt
=\int\sqrt{1-v_2(t)^2/c^2}\,dt=\Delta\tau_2.
$$
Les deux voyageurs subissent des accélérations propres de même profil en valeur absolue dans ce scénario symétrique ; aucun ne revient plus jeune que l'autre. Plus généralement, la seule valeur maximale de l'accélération propre ne détermine pas le temps propre accumulé : il faut connaître la trajectoire complète et les événements de rencontre.

**Piège diagnostiqué.** Traiter l'accélération propre comme une explication autonome du différentiel d'âge. La présence d'une accélération ne permet pas, à elle seule, de classer les âges ; il faut comparer les lignes d'univers et intégrer le temps propre. Cela ne nie pas que, dans le scénario standard à événements de rencontre fixés, la trajectoire inertielle maximise le temps propre.

**Critère de réussite.** Le lecteur réfute l'affirmation en invoquant la symétrie des profils de vitesse et l'intégrale du temps propre, plutôt qu'en se contentant de dire que « les deux accélèrent ».

---

## Intégration proposée

- Insérer chaque exercice après le dernier paragraphe de synthèse de son article, avant les liens « suite du parcours » et « approfondissement ».
- Utiliser le composant de divulgation déjà retenu par le projet pour les corrections ; ne pas inventer une nouvelle convention de callout.
- Conserver les énoncés visibles et les corrections repliées par défaut.
- Ne pas ajouter de prérequis entre les trois articles : les exercices évaluent les objectifs locaux, ils ne changent pas le graphe de dépendances.
- Ne pas modifier les durées annoncées avant une mesure de lecture réelle.

## Contrôles à effectuer avant intégration

1. Vérifier le rendu mathématique des trois corrections dans le pipeline de prévisualisation isolée.
2. Vérifier que les blocs de correction sont repliés par défaut et accessibles au clavier.
3. Relire les énoncés comme un apprenant n'ayant lu que l'article correspondant.
4. Vérifier que les exercices ne réintroduisent pas une ambiguïté sur les événements distants, les signes ou le rôle de l'accélération.
5. Mettre à jour la matrice de couverture des objectifs dans l'audit transversal seulement après intégration effective.

## Limites

Ce document est une spécification d'exercices, pas leur intégration dans les articles. Il n'atteste ni leur rendu, ni leur accessibilité, ni une amélioration mesurée de l'apprentissage. Le cas de l'article 04 est volontairement symétrique : il réfute une règle simpliste sur l'accélération, mais ne remplace pas l'explication générale de l'asymétrie par le changement de simultanéité et la comparaison des trajectoires complètes.
