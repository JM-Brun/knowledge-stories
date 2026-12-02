# Charte éditoriale

## Portée et frontières

Cette charte définit les critères de qualité auxquels les contenus doivent satisfaire. Elle ne prescrit ni l'enchaînement des opérations de préparation, ni les décisions de publication, ni le modèle technique de représentation du site.

- La préparation transforme un dossier documentaire en progression et en squelette pédagogique.
- Le workflow de publication organise les revues, la validation humaine et le passage en publication.
- Le modèle de l'Atelier définit les objets éditoriaux, leurs métadonnées et leur représentation dans le site.

Les critères de cette charte sont les exigences de fond auxquelles ces processus doivent permettre de répondre ; ils ne constituent pas une checklist opérationnelle concurrente.

## Promesse au lecteur
Chaque article répond à une question délimitée et permet au lecteur de comprendre quelque chose qu'il pourra expliquer, discuter ou réutiliser. La profondeur est recherchée sans supposer que le lecteur possède déjà le vocabulaire spécialisé.

## Construction pédagogique
1. **Accroche et question.** Quel problème rend le sujet intéressant ?
2. **Intuition.** Quelle représentation simple aide à commencer ?
3. **Vocabulaire.** Quels termes sont indispensables ?
4. **Mécanisme.** Comment les éléments s'articulent-ils ?
5. **Exemple ou démonstration.** Peut-on suivre, calculer, simuler ou observer ?
6. **Approfondissement.** Quelles subtilités changent la compréhension ?
7. **Limites et controverses.** Où l'explication cesse-t-elle de fonctionner ?
8. **Synthèse.** Quelles idées le lecteur doit-il retenir ?
9. **Références.** Où vérifier et approfondir ?

Cette progression est un guide, pas une formule rigide.

## Double ambition : raconter et enseigner
Une histoire est une porte d'entrée, pas une fin en soi. Le récit donne un contexte, une tension, une découverte ou un problème ; l'article doit aussi construire une compréhension réutilisable des notions qui rendent cette histoire intelligible.

La qualité éditoriale se juge donc sur deux axes complémentaires :
- **Force narrative** : le lecteur comprend ce qui s'est passé, pourquoi la question a émergé et ce qui rend l'histoire significative.
- **Valeur conceptuelle** : le lecteur acquiert des notions exactes, comprend leurs mécanismes et leurs conditions d'application, et sait les mobiliser dans un autre contexte.

Un récit captivant qui laisse les concepts dans l'ombre est incomplet. À l'inverse, un exposé encyclopédique qui perd la question initiale n'est pas une bonne histoire. L'article doit faire progresser ces deux fils ensemble, sans les confondre.

## Valeur opérationnelle pour un data scientist

Une journée qui traite un sujet pertinent pour la Data Science doit déboucher sur une capacité professionnelle identifiable. Le transfert ne consiste pas à ajouter une phrase « en ML » à la fin : il doit montrer comment la notion change une analyse, une expérience, une décision de modélisation ou une interprétation.

Pour chaque journée, choisir au moins une situation de travail et expliciter :
- **La question métier ou scientifique** : quelle quantité veut-on estimer, prédire, comparer ou décider ?
- **Le risque méthodologique** : quelle erreur un praticien pourrait-il commettre s'il ignore le concept ?
- **Le diagnostic ou la méthode** : quelles données, hypothèses, visualisations, calculs ou validations permettent de traiter le problème ?
- **La conséquence pratique** : comment le résultat modifie-t-il le choix d'une variable, d'un estimateur, d'un protocole de validation, d'une métrique ou d'une décision ?
- **La limite** : dans quelles conditions cette recommandation cesse-t-elle d'être valable ?

La valeur professionnelle peut prendre plusieurs formes : diagnostiquer un biais, choisir un plan d'échantillonnage, sélectionner une validation, interpréter une métrique, quantifier une incertitude, concevoir une expérience ou expliquer une limite à une équipe. Le code n'est pas obligatoire : il n'est utile que s'il rend une méthode reproductible ou éclaire un choix technique. Une formule sans interprétation opérationnelle et un exemple ML artificiellement plaqué ne satisfont pas ce critère.

Le lecteur doit pouvoir répondre à la question : **« Dans quel travail de data scientist cette connaissance m'aide-t-elle, et qu'est-ce que je ferais différemment grâce à elle ? »**

## Couverture conceptuelle
Avant la rédaction, établir une carte de couverture proportionnée à la question :
- **Concepts centraux** : indispensables pour comprendre le phénomène ou le raisonnement ; ils doivent être expliqués et, si nécessaire, formalisés.
- **Prérequis** : notions nécessaires à la lecture ; les rappeler brièvement ou fournir un point d'entrée accessible.
- **Concepts voisins** : notions proches qu'il faut distinguer pour éviter les confusions ; les expliquer lorsque cette distinction change l'interprétation.
- **Connexions et transferts** : concepts qui éclairent le sujet dans un autre domaine ou une autre échelle ; expliciter ce qui est commun et ce qui diffère.
- **Pistes d'approfondissement** : notions pertinentes mais non nécessaires à la promesse de l'article ; les signaler avec une référence ou un lien plutôt que les développer artificiellement.

Ne pas chercher l'exhaustivité encyclopédique. Chercher une **complétude pédagogique locale** : aucun concept central ne doit être seulement nommé, aucune distinction décisive ne doit rester implicite, et aucune digression ne doit détourner de la question. Un terme technique important reçoit une définition au premier usage ou un lien explicatif accessible.

Pour chaque concept central, vérifier que le lecteur peut : le reformuler, reconnaître ses hypothèses, suivre au moins un exemple ou raisonnement, identifier une limite et le relier à une situation nouvelle.

## Registre épistémique
Les formulations distinguent :
- **Fait descriptif** : observation ou information vérifiable.
- **Résultat** : conclusion d'une étude, expérience ou calcul, avec méthode et périmètre.
- **Interprétation** : explication proposée à partir des éléments disponibles.
- **Hypothèse** : proposition qui reste à tester ou documenter.
- **Opinion ou choix normatif** : jugement de valeur explicitement situé.

Le niveau de confiance est proportionné à la qualité, à la pertinence et à la convergence des preuves. Ne pas fabriquer de fausse symétrie entre positions inégalement étayées.

## Sources et preuves
Privilégier les sources primaires lorsqu'elles sont disponibles et adaptées : articles scientifiques, données officielles, textes juridiques, documentation technique, code et protocoles. Les sources secondaires de qualité sont utiles pour le contexte. Vérifier date, version, population, méthode, définitions, unités et limites. Une référence doit réellement soutenir l'affirmation à laquelle elle est attachée.

Les citations directes sont rares, courtes et attribuées. Les paraphrases ne doivent pas masquer une incertitude ou modifier le sens de la source. Les chiffres ne sont jamais présentés sans contexte suffisant.

## Réutilisation inter-projets
Les projets de recherche et de connaissance constituent des lieux de travail, pas des sources publiques automatiquement autorisées. Avant publication : retrouver et vérifier les sources sous-jacentes ; vérifier licences et droits ; retirer les liens, notes et métadonnées révélant un espace privé ; réécrire l'explication pour qu'elle soit autonome ; ne pas exposer d'informations personnelles ou confidentielles. Conserver une trace interne de provenance sans rendre les dépôts privés nécessaires au lecteur.

## Design et médias
La typographie, la composition, les espaces, les schémas et les interactions doivent soutenir le raisonnement. Une visualisation doit avoir un message précis, une légende, des unités et une provenance. Toute information essentielle doit aussi être accessible sous forme textuelle. Respecter contraste, navigation clavier, alternatives textuelles et préférence de réduction des animations.

## Révision
La revue porte sur cinq dimensions distinctes : exactitude documentaire, solidité du raisonnement, progression pédagogique, qualité visuelle/accessibilité, conformité juridique et confidentialité. Un build réussi ne constitue pas une validation scientifique.

Ajouter à la revue pédagogique un contrôle explicite de la couverture conceptuelle : les concepts centraux sont-ils réellement expliqués ? Les prérequis et concepts voisins sont-ils clarifiés au bon niveau ? Les connexions apportent-elles un transfert réel ? Les approfondissements restent-ils proportionnés ?


## Contribution éditoriale distinctive
Chaque journée doit apporter une contribution identifiable au-delà d'une présentation correcte du sujet. Cette contribution n'a pas besoin d'être une découverte scientifique originale : elle peut résider dans la question choisie, la reconstruction d'un raisonnement, une expérience, une démonstration, un contre-exemple, une connexion interdisciplinaire ou une mise en perspective.

Avant rédaction, consigner brièvement :
- **Le traitement courant** : comment le sujet est-il généralement expliqué dans les ressources de référence consultées ?
- **Le manque ou la tension** : quelle hypothèse implicite, confusion, limite, conséquence ou question reste peu visible dans ce traitement ?
- **L'apport de cette journée** : qu'est-ce que le lecteur verra, comprendra ou saura faire de plus grâce à l'article ?
- **Le dispositif de découverte** : quel exemple, calcul, expérience, visualisation, enquête ou raisonnement permet de le faire constater ?
- **La preuve de valeur** : quelle question de transfert ou quel contre-exemple vérifie que l'apport est compris ?

La comparaison avec les explications existantes sert à situer l'article, pas à fabriquer artificiellement une originalité. Si aucune contribution supplémentaire n'est justifiée, mieux vaut assumer une synthèse pédagogique claire et utile que surjouer un angle inédit.

L'angle doit rester au service de la question centrale. Une analogie n'est pas une preuve ; une connexion n'est pertinente que si elle éclaire un mécanisme commun et ses limites. Éviter les rubriques « originalité » qui ne font que renommer une définition, répéter le récit ou ajouter une digression.
