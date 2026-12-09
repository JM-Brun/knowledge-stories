# Low-tech, technologies appropriées et autonomie

> **Statut :** piste éditoriale qualifiée, chantier à instruire. Ce document définit un périmètre et un chemin de réalisation ; il ne valide ni une série publiée ni les affirmations techniques des exemples cités.

## Intention

Construire une partie de Knowledge Stories consacrée aux technologies utiles, accessibles, réparables, sobres et appropriables, ainsi qu'aux infrastructures et organisations collectives qui les rendent possibles.

Question directrice : **Comment répondre à un besoin réel avec des systèmes dont les ressources, la complexité, les dépendances et les impacts restent maîtrisables ?**

La démarche low-tech porte sur la conception et l'usage d'une solution relativement à des alternatives. Un objet n'est donc pas low-tech dans l'absolu. L'analyse doit considérer le service rendu, les usages, les ressources mobilisées, la durée de vie, la maintenance, l'accessibilité et les effets indirects.

## Périmètre

Cinq familles reliées entre elles :

1. **Communications et infrastructures numériques autonomes** — réseaux radio maillés, LoRa, MeshCore, Meshtastic, réseaux locaux, logiciels libres, hébergement et services de proximité.
2. **Énergie et systèmes thermiques** — sobriété des usages, solaire thermique et photovoltaïque, stockage, chaleur, cuisson, production et maintenance locales.
3. **Réparation, fabrication et réemploi** — réparabilité, pièces détachées, ateliers partagés, outillage, fabrication distribuée, documentation ouverte.
4. **Eau, alimentation et habitat** — collecte et gestion de l'eau, conservation, agriculture, ventilation, chauffage, construction et matériaux.
5. **Communs, communautés et résilience territoriale** — transmission des savoir-faire, mutualisation, gouvernance, infrastructures collectives et préparation aux ruptures.

Ces familles sont des axes de classement, pas cinq séries obligatoires. Les articles suivront les questions et dépendances intellectuelles réelles.

## Angle distinctif

Ne pas faire un catalogue de gadgets « verts », de tutoriels isolés ou de conseils de préparation individuelle. Étudier des systèmes complets :

- quel besoin est satisfait et pour qui ?
- quelle solution de référence sert de comparaison ?
- quelles ressources matérielles, énergétiques, humaines et informationnelles sont nécessaires ?
- quelles compétences sont requises pour installer, comprendre, maintenir et réparer ?
- quelles dépendances persistent (réseau, fournisseur, composants, normes, énergie, bénévolat) ?
- quelles performances et quels compromis sont mesurés ?
- à quelle échelle la solution fonctionne-t-elle : individu, foyer, collectif, commune, territoire ?
- que se passe-t-il en situation dégradée et au retour à la normale ?

Low-tech et high-tech ne sont pas deux camps. Une solution hybride peut être pertinente ; elle doit être évaluée sur son utilité, sa sobriété, sa robustesse et son appropriation.

## Premier cas candidat : réseaux radio mesh

**MeshFrance** est le premier cas d'étude proposé, pas encore un article validé.

Question possible : **Comment construire un réseau de communication local qui continue de fonctionner lorsque l'accès à Internet ou au réseau mobile est indisponible ?**

Points à documenter :
- topologie maillée, nœuds, relais et routage ;
- LoRa et contraintes de débit, portée, propagation et réglementation ;
- distinction entre réseau radio local, accès Internet et réseau téléphonique ;
- différences fonctionnelles et compatibilité entre MeshCore et Meshtastic ;
- appareils mobiles, répéteurs fixes, alimentation et maintenance ;
- couverture réellement observée et limites de mesure ;
- sécurité, confidentialité, disponibilité, brouillage et risques de défaillance ;
- gouvernance communautaire, densité des nœuds et coûts de maintien ;
- usages ordinaires versus fonctionnement en situation de crise.

Ne pas présenter le mesh comme un substitut général à Internet, au téléphone ou aux moyens officiels de secours. Les performances dépendent du terrain, de la densité de relais, des réglages et des équipements. Les chiffres de couverture affichés par un site sont datés et doivent être revérifiés avant publication.

## Parcours éditorial envisageable

Hypothèse de progression à valider après recherche ; ce n'est pas un calendrier de publication.

| Étape | Question | Fonction pédagogique |
|---|---|---|
| 1 | Qu'est-ce qu'une technologie appropriée ? | Définir la démarche, les critères et les comparaisons |
| 2 | De quoi une technologie dépend-elle vraiment ? | Rendre visibles énergie, matières, compétences, infrastructures et maintenance |
| 3 | Peut-on communiquer sans Internet ? | Étudier le cas concret des réseaux radio mesh |
| 4 | Que signifie être autonome en énergie ? | Distinguer sobriété, production, stockage et dépendances |
| 5 | Peut-on réparer plutôt que remplacer ? | Comprendre conception, documentation, pièces et organisation |
| 6 | Comment mutualiser des techniques à l'échelle locale ? | Étudier communs, ateliers, communautés et gouvernance |
| 7 | Une technologie résiliente est-elle nécessairement souhaitable ? | Examiner arbitrages, limites, inégalités et effets rebond |

Le parcours pourra être scindé en séries thématiques si le volume documentaire le justifie. Chaque article restera autonome.

## Dossier documentaire initial

Sources d'amorçage, à examiner et compléter avant rédaction :

- [MeshFrance](https://www.meshfrance.org/) — ressources et présentation des réseaux radio mesh et de MeshCore.
- [MeshFrance — Se préparer à communiquer quand le réseau tombe](https://www.meshfrance.org/se-preparer/) — scénarios, limites et solutions alternatives.
- [Low-tech Lab — Archipel des communautés low-tech](https://lowtechlab.org/fr/le-low-tech-lab/les-actions/archipel-des-communautes-low-tech) — communautés, documentation et ancrage territorial.
- [Low-tech Lab — FAQ](https://lowtechlab.org/fr/faq) — définition, ressources, communautés et appropriation.
- [CAP Low-Tech](https://www.caplowtech.fr/) — définition de la démarche et réseau professionnel.
- [Fing — Relier numérique et low tech](https://archives.fing.org/agenda-futur-transitions2-defi13/index.html) — articulation entre numérique, collaboration, réparabilité et sobriété.
- [ADEME — Pratiques collaboratives pour l'écosystème low-tech](https://wiki.resilience-territoire.ademe.fr/wiki/Pratiques_collaboratives_pour_l%27%C3%A9cosyst%C3%A8me_low-tech) — communs documentaires et organisationnels.

Ces sources sont des portes d'entrée, non un corpus suffisant. Pour chaque cas technique, ajouter documentation des protocoles et normes, sources institutionnelles, retours d'expérience indépendants et, lorsque disponibles, mesures comparatives. Distinguer documentation de projet, affirmation de fabricant, observation communautaire et résultat évalué indépendamment.

## Méthode de réalisation et critères de sortie

1. **Cadrer** — confirmer le titre, la promesse, le public, les exclusions et les relations avec les autres parties du site.
2. **Cartographier** — inventorier les acteurs, solutions, concepts, controverses et sources ; identifier les recouvrements avec les articles existants.
3. **Évaluer les preuves** — construire une matrice claims / sources / localisateurs / limites ; dater les données évolutives ; séparer faits, hypothèses et plaidoyers.
4. **Modéliser** — définir les concepts et leurs dépendances ; comparer les alternatives à service rendu comparable ; expliciter les échelles et les conditions de fonctionnement.
5. **Valider le squelette** — produire un StoryBlueprint avec progression, objectifs, exemples, contre-exemples, médias utiles et matrice de couverture.
6. **Rédiger un pilote** — commencer par le réseau mesh si la recherche confirme qu'il permet une histoire autonome et suffisamment documentée.
7. **Relire et publier** — contrôle technique indépendant, vérification des références et des droits, relecture éditoriale humaine, puis publication explicite.

Le chantier est terminé lorsque :
- le périmètre et les critères de sélection sont validés ;
- le premier dossier documentaire est traçable et suffisamment contradictoire ;
- le format article ou série est justifié ;
- le StoryBlueprint est validé ;
- un premier article autonome est relu et publiable ;
- les suites sont planifiées par issues distinctes ou explicitement laissées dans le réservoir d'idées.

## Garde-fous

- Ne pas assimiler faible sophistication apparente, faible coût d'achat et faible impact sur le cycle de vie.
- Ne pas confondre autonomie locale et absence de dépendances.
- Ne pas présenter la résilience comme une garantie de disponibilité.
- Ne pas reprendre les chiffres d'un acteur sans date, méthode et périmètre.
- Ne pas confondre solution expérimentale, déploiement opérationnel et service critique.
- Ne pas réduire les enjeux à la technique : compétences, gouvernance, accessibilité et maintenance sont des composants du système.
- Ne pas créer une série artificiellement exhaustive : la profondeur des preuves et l'intérêt pédagogique déterminent le nombre d'articles.

## Décisions en attente

- [ ] Valider le titre public de la partie.
- [ ] Vérifier les catégories et routes actuellement disponibles dans le site avant toute intégration de navigation.
- [ ] Déterminer si la partie prend la forme d'une série, d'un ensemble de thèmes ou d'un dossier transversal.
- [ ] Qualifier le réseau mesh comme premier pilote après étude technique contradictoire.
- [ ] Identifier les initiatives et ressources pertinentes en Loire-Atlantique et Pays de la Loire, sans présumer de leur disponibilité ni de leur qualité.
- [ ] Créer les issues de réalisation une fois le découpage validé.
