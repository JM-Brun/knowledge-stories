# Étude de cas — Construire un réseau radio local sans opérateur

> **Statut :** dossier de cadrage documentaire et StoryBlueprint provisoire. Les éléments factuels ci-dessous sont des constats préliminaires issus des sources citées ; ils ne valent pas validation éditoriale finale ni audit indépendant du réseau MeshFrance.

## Question éditoriale

**Peut-on construire et maintenir collectivement un réseau de communication local qui fonctionne sans Internet ni réseau mobile ?**

L'étude prend MeshFrance et MeshCore comme cas principal, en comparant Meshtastic lorsque cette comparaison éclaire les choix d'architecture. L'enjeu n'est pas de recommander un équipement, mais de comprendre ce qu'il faut réellement pour qu'une infrastructure communautaire fournisse un service.

## Promesse pédagogique

À la fin de l'article, le lecteur devrait pouvoir :

1. distinguer LoRa, LoRaWAN, MeshCore et Meshtastic ;
2. expliquer comment un message radio peut traverser plusieurs relais ;
3. identifier les conditions physiques et organisationnelles d'une couverture utile ;
4. distinguer décentralisation, résilience, autonomie et fiabilité ;
5. évaluer ce que le réseau peut et ne peut pas remplacer en situation dégradée.

## Modèle technique minimal

- **LoRa** désigne une technique de modulation radio à longue portée et faible débit. Ce n'est pas à lui seul un protocole de réseau maillé.
- **LoRaWAN** est un protocole réseau distinct, dont l'architecture standard est de type « star-of-stars » : les passerelles relaient vers un serveur réseau. Ne pas employer LoRa et LoRaWAN comme synonymes.
- **MeshCore** est une pile logicielle/firmware de communication textuelle sur matériel radio LoRa. Le dépôt du firmware principal est sous licence MIT, mais l'écosystème n'est pas intégralement libre : la FAQ officielle signale notamment des exceptions pour le firmware T-Deck et les applications mobiles natives.
- **Meshtastic** est un autre projet open source utilisant LoRa pour des communications hors réseau cellulaire. Ses mécanismes de relais diffèrent de MeshCore.
- **MeshCore et Meshtastic ne sont pas interopérables au niveau protocolaire**, même si le matériel radio peut parfois être reconfiguré en changeant de firmware.

Sources : [LoRa Alliance — LoRaWAN](https://lora-alliance.org/about-lorawan-old/), [Meshtastic — Introduction](https://meshtastic.org/docs/introduction/), [MeshCore — FAQ officielle](https://docs.meshcore.io/faq/), [MeshFrance — FAQ](https://www.meshfrance.org/faq/).

## Constatations documentaires provisoires

| Sujet | Ce que les sources établissent | Ce qui reste à vérifier |
|---|---|---|
| Communication hors Internet | MeshFrance décrit des messages transmis par radio entre boîtiers et répéteurs ; le téléphone peut servir d'interface Bluetooth. | Tests indépendants en coupure réelle ; dépendances à l'installation, aux cartes et services en ligne. |
| Architecture | La FAQ MeshCore distingue les companions (clients BLE ou USB, sans relais), les repeaters (transfert sélectif vers la destination) et les room servers (historique de messages et remise aux clients reconnectés, jusqu'aux 32 messages non lus indiqués par la FAQ). Un room server peut aussi répéter avec `set repeat on`, mais ce n'est pas recommandé ; les fonctions d'administration et de relais sont plus complètes dans le firmware repeater. | Associer les comportements à la version de firmware réellement étudiée ; ne pas présenter les rôles comme absolument exclusifs. |
| Routage | Pour un message direct initial, le chemin est découvert par flooding ; le rapport de livraison retourne la liste des relais et permet à l'émetteur de mémoriser un chemin. Les messages directs suivants embarquent ce chemin et seuls les repeaters correspondants les retransmettent. Si le chemin devient obsolète, le client réessaie puis revient par défaut au flooding. Les messages de groupe, eux, sont floodés ; chaque repeater peut limiter ce trafic avec `set flood.max`. | La FAQ décrit des limites de chemin dépendant de la taille du path hash : 1 octet jusqu'à 64 sauts, 2 octets jusqu'à 32, 3 octets jusqu'à 21. Les repeaters antérieurs au firmware 1.14 ne relaient que les path hashes d'un octet. Associer ces limites à la version et à la compatibilité des nœuds ; ne pas les convertir en portée géographique. |
| Compatibilité | MeshCore et Meshtastic sont deux protocoles distincts et incompatibles entre eux. | Vérifier les versions et les possibilités de passer d'un firmware à l'autre sur chaque appareil. |
| Portée | La hauteur, le relief, les antennes et la densité des relais comptent ; le nombre de sauts ne suffit pas à déduire une portée géographique. | Mesures reproductibles par environnement et taux de livraison, pas seulement distances record. |
| Réglementation française | La bande 869,4–869,65 MHz autorise jusqu'à 500 mW PAR avec conditions d'accès au spectre ou limite de 10 % de temps d'occupation. | Vérifier le texte consolidé et la conformité de chaque configuration (puissance émetteur, pertes, gain d'antenne, duty cycle). |
| Dépendances | Le client companion dépend d'un téléphone ou d'un hôte USB, d'une liaison BLE/USB, d'une batterie et d'un firmware compatible. Les cartes et la publication de position sur les cartes Internet sont des services annexes, non nécessaires au transport radio local. Le room server ajoute un stockage local et une fonction de récupération différée. | Cartographier pour chaque déploiement les dépendances énergétiques, logicielles, d'hébergement, de sauvegarde, de pièces, de compétences et de maintenance. |
| Sécurité et gouvernance | Le dépôt publie une politique de sécurité : correctifs pour la dernière version uniquement et maintenance bénévole sans délai garanti. La FAQ documente des mots de passe d'administration et d'invité par défaut, modifiables, ainsi que l'accès à la clé privée d'un repeater par console USB. | Exiger le changement des secrets par défaut, contrôler l'accès physique/USB, inventorier les clés et leur rotation, documenter la confidentialité des canaux et les métadonnées. Ne pas déduire une garantie de sécurité du seul chiffrement annoncé. |
| Résilience | Une infrastructure indépendante du réseau mobile et de l'accès Internet peut fournir un canal alternatif. | Aucune source consultée ne démontre une disponibilité garantie, une couverture universelle ou une capacité de secours certifiée. |
| Coût et maintenance | Des équipements grand public et des répéteurs autonomes peuvent abaisser la barrière d'entrée. | Coût total : matériel, antenne, support, batterie, panneau, remplacement, accès au site, temps bénévole, mises à jour. |

### Point réglementaire à traiter avec précision

La décision ARCEP n° 2021-1589 du 29 juillet 2021, annexe, indique pour 869,4–869,65 MHz : 500 mW PAR et mise en œuvre de techniques d'accès au spectre et d'atténuation des interférences ou coefficient d'utilisation limité à 10 %. Ce plafond n'est pas une puissance automatiquement disponible à la sortie du module : la PAR dépend notamment de la puissance conduite, des pertes et du gain d'antenne.

Référence primaire : [ARCEP, décision n° 2021-1589 (PDF)](https://www.arcep.fr/uploads/tx_gsavis/21-1589.pdf), tableau de l'annexe, p. 21 du document / p. 20 imprimée. Vérifier également toute évolution réglementaire ultérieure avant publication.

## StoryBlueprint — progression proposée

### 1. Le besoin : communiquer quand l'infrastructure habituelle manque
- Rôle : accroche et cadrage.
- Distinguer panne locale, coupure d'électricité, panne d'un opérateur, absence de couverture et saturation.
- Éviter le scénario catastrophe comme unique justification : usages ordinaires, randonnée, coordination locale et expérimentation communautaire.

### 2. La radio : porter peu de données loin
- Expliquer fréquence, antenne, propagation, modulation, débit, sensibilité et compromis portée/temps d'antenne.
- Montrer pourquoi une liaison radio longue portée n'est pas une connexion Internet à bas débit.
- Distinguer portée d'une liaison, portée d'un réseau multi-sauts et couverture utile.

### 3. Le maillage : transmettre de relais en relais
- Représenter un message, les nœuds, les relais et les chemins possibles.
- Expliquer les rôles MeshCore et comparer avec le modèle de relais Meshtastic sans fusionner leurs protocoles.
- Introduire les coûts du multi-saut : latence, collisions, congestion, capacité partagée et pertes.

### 4. Le réseau réel : des équipements, des lieux et des personnes
- Montrer qu'un réseau existe seulement si des nœuds sont correctement installés, alimentés, réglés et entretenus.
- Étudier hauteur, visibilité radio, alimentation, batteries, exposition météo, accès aux sites et redondance.
- Distinguer carte des nœuds, nœuds actifs observés et couverture effectivement testée.

### 5. L'autonomie : ce qui fonctionne encore, ce qui dépend toujours d'autre chose
- Inventorier les dépendances : téléphone, Bluetooth, charge, firmware, référentiels de configuration, cartes, hébergement, communauté, pièces et compétences.
- Séparer fonctionnement radio local et services annexes qui utilisent Internet.
- Évaluer sécurité, confidentialité, gestion des clés et limites du canal public.

### 6. La résilience : un service complémentaire, pas une promesse absolue
- Comparer les modes de panne et les capacités de récupération.
- Évaluer les scénarios par tests documentés : perte d'un relais, panne secteur, batterie faible, saturation, isolement d'un quartier.
- Ne pas présenter le réseau comme un substitut général au téléphone, aux services d'urgence ou aux réseaux réglementés de sécurité civile.

### 7. Le commun : qui construit et maintient l'infrastructure ?
- Gouvernance des paramètres communs, documentation, coordination territoriale et résolution des incidents.
- Dépendance au bénévolat, concentration des compétences, accès aux points hauts et continuité de la maintenance.
- Identifier les coûts invisibles et les conditions d'une appropriation durable.

## Matrice de preuves — état documentaire au 10 décembre 2026

| Claim | Source et localisateur | État / limite d'interprétation |
|---|---|---|
| Le dépôt du firmware MeshCore est sous MIT ; tout l'écosystème n'est pas intégralement open source. | [Licence du dépôt](https://github.com/meshcore-dev/MeshCore/blob/main/license.txt) ; [FAQ MeshCore, § 5.7 et 5.10](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md). | Le dépôt firmware est sous MIT ; la FAQ distingue explicitement le firmware T-Deck et les applications mobiles natives. Vérifier séparément la licence de chaque client, bibliothèque et application tierce. |
| Les companions ne relaient pas ; les repeaters transfèrent sélectivement ; les room servers conservent un historique. | [FAQ MeshCore, § 1.2.3–1.2.5 et § 5.2](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md). | Comportements documentés par le projet. Un room server peut aussi répéter via `set repeat on`, mais cette configuration n'est pas recommandée. L'historique remis au retour est décrit comme les 32 derniers messages non lus. |
| Un chemin direct est appris par le flooding initial et réutilisé ensuite ; les messages de groupe sont floodés. | [FAQ MeshCore, § 5.3–5.5](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md). | La FAQ décrit le rapport de livraison, le chemin mémorisé, le relais sélectif, le retour au flooding après échec et le réglage `set flood.max`. Cela ne démontre aucune performance mesurée. |
| Les limites de chemin sont 64/32/21 sauts pour les path hashes de 1/2/3 octets. | [FAQ MeshCore, § 2.5 et § 3.9.1–3.9.4](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md). | La FAQ précise la compatibilité des repeaters : firmware antérieur à 1.14 limité au chemin d'un octet ; 1.14+ prend en charge les trois tailles. Limite protocolaire, pas portée radio. |
| Meshtastic emploie des mécanismes de relais distincts. | [Documentation officielle — Mesh Broadcast Algorithm](https://meshtastic.org/docs/overview/mesh-algo/). | Managed flooding pour les broadcasts et next-hop pour certains messages directs depuis la version 2.6. Ne pas extrapoler les performances ni amalgamer les protocoles. |
| Les deux systèmes ne sont pas interopérables au niveau protocolaire. | [FAQ MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md) ; [introduction Meshtastic](https://meshtastic.org/docs/introduction/). | À formuler comme incompatibilité des protocoles ; certains matériels peuvent être reconfigurés avec un autre firmware, ce qui ne crée pas d'interopérabilité. |
| La bande 869,4–869,65 MHz relève d'un plafond de 500 mW PAR sous conditions d'accès au spectre ou d'un coefficient d'utilisation ≤ 10 %. | [ARCEP, décision n° 2021-1589, annexe](https://www.arcep.fr/uploads/tx_gsavis/21-1589.pdf) ; [Légifrance, tableau de l'annexe](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000044388422) ; [EUR-Lex, décision 2025/105](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32025D0105). | Ne pas présenter les deux conditions comme toujours cumulatives. La PAR dépend de la puissance conduite, des pertes et du gain d'antenne. Relecture experte et vérification de la configuration réelle requises. |
| Le nombre de nœuds actifs observés sur MeshFrance décrit une activité reçue par les stations d'écoute. | [Carte MeshFrance](https://www.meshfrance.org/carte/) ; photographie du 8 décembre 2026 décrite dans l'addendum. | Définition d'activité fondée sur une annonce reçue dans les sept derniers jours. Ce n'est ni un recensement exhaustif ni une mesure de couverture, de livraison ou de disponibilité. |
| Une couverture donnée est utilisable ; le service reste disponible en crise. | Aucune source indépendante et reproductible établie dans les sources examinées. | **Non établi.** Il faudrait un protocole terrain (zones, trajets, fenêtres, taux de livraison, latence, pertes, congestion, scénarios de panne) et des résultats reproductibles. |
| La sécurité opérationnelle dépend des secrets, des clés, des mises à jour et de la capacité de réponse du projet. | [FAQ MeshCore, § 3.3–3.5](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md) ; [politique de sécurité du dépôt](https://github.com/meshcore-dev/MeshCore/blob/main/SECURITY.md). | Secrets initiaux modifiables ; clé privée du repeater accessible par console USB ; correctifs sur la dernière release seulement ; maintenance bénévole sans délai garanti. Pas d'audit indépendant de sécurité réalisé ici. |

## Expérience pédagogique recommandée

Construire un petit simulateur conceptuel de réseau :
- carte abstraite de nœuds et de liaisons radio ;
- retrait d'un relais pour observer les chemins alternatifs ;
- ajout de congestion ou d'une limite de sauts ;
- comparaison entre connectivité théorique et livraison effective.

Le simulateur doit signaler explicitement qu'il ne modélise pas la propagation radio réelle. Une carte de couverture empirique ne sera envisagée que si des mesures publiques exploitables sont disponibles.

## Limites et idées fausses à anticiper

- « LoRa est un réseau mesh » : faux, LoRa est la couche radio ; LoRaWAN est un autre protocole et n'est pas le mesh de MeshCore.
- « Sans Internet signifie sans dépendance » : faux ; il reste des dépendances matérielles, énergétiques, logicielles, humaines et réglementaires.
- « Maillé signifie automatiquement résilient » : faux ; un maillage mal connecté ou dépendant de quelques relais critiques peut être fragile.
- « Plusieurs centaines de kilomètres de portée » : cela peut décrire une chaîne de relais et non une liaison radio directe.
- « Chiffré signifie confidentiel en toutes circonstances » : préciser les canaux, les métadonnées, les clés, les terminaux et les erreurs de configuration.
- « Gratuit signifie sans coût » : distinguer coût logiciel, matériel, installation, maintenance et temps bénévole.

## Sources publiques de départ

1. [MeshFrance — accueil et état du réseau](https://www.meshfrance.org/) — source communautaire, chiffres à dater et à auditer.
2. [MeshFrance — FAQ](https://www.meshfrance.org/faq/) — présentation fonctionnelle et limites annoncées par le projet.
3. [MeshFrance — réglementation](https://www.meshfrance.org/reglementation/) — explication pratique à confronter au texte primaire.
4. [MeshCore — FAQ officielle](https://docs.meshcore.io/faq/) — rôles, matériel, routage, limites et configuration.
5. [Dépôt MeshCore](https://github.com/meshcore-dev/MeshCore) — code, licence et versions.
6. [Meshtastic — introduction](https://meshtastic.org/docs/introduction/) — fonctionnement et objectifs du projet.
7. [Meshtastic — algorithme mesh](https://meshtastic.org/docs/overview/mesh-algo/) — mécanismes de routage.
8. [LoRa Alliance — architecture LoRaWAN](https://lora-alliance.org/about-lorawan-old/) — distinguer LoRaWAN du mesh.
9. [ARCEP — décision n° 2021-1589](https://www.arcep.fr/uploads/tx_gsavis/21-1589.pdf) — source réglementaire primaire.

## Décisions éditoriales

- [ ] Confirmer que le premier article porte sur l'infrastructure communautaire et non sur un tutoriel d'achat.
- [ ] Choisir MeshCore comme cas principal et Meshtastic comme comparaison bornée.
- [ ] Vérifier les versions logicielles et réglementaires à la date de rédaction.
- [ ] Obtenir ou produire des mesures terrain indépendantes, sinon limiter les conclusions aux propriétés documentées.
- [ ] Interroger les limites de l'autonomie : maintenance, gouvernance, sécurité, financement et dépendances.
- [ ] Faire relire les parties radio/réglementation par une personne compétente.
- [ ] Valider le StoryBlueprint avant rédaction.

## Addendum d'audit documentaire — 9 décembre 2026

Cet addendum remplace les indications évolutives plus anciennes lorsqu'elles divergent. Il photographie les sources publiques consultées le 9 décembre 2026 ; il ne constitue ni une expertise radio ni une mesure indépendante des performances.

### Versions et rôles MeshCore

- Le dépôt officiel [meshcore-dev/MeshCore — FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md) distingue les firmwares companion (BLE ou USB), repeater et room server. Le companion sert de client et ne relaie pas ; le repeater transfère les paquets MeshCore vers leur destination, sans retransmettre systématiquement chaque paquet entendu ; le room server conserve un historique et le restitue aux clients qui se reconnectent.
- La FAQ précise qu'un room server peut aussi être configuré pour répéter (commande `set repeat on`), mais ne le recommande pas : les fonctions de répétition et d'administration sont plus complètes dans le firmware repeater. Il faut donc éviter de présenter les trois rôles comme des fonctions nécessairement exclusives au niveau de toutes les configurations.
- Les releases officielles signalent les firmwares companion, repeater et room server **v1.19.0**, publiés le 3 décembre 2026 : [releases MeshCore](https://github.com/meshcore-dev/MeshCore/releases). La documentation secondaire consultée qui décrit la v1.18.0 est déjà dépassée. Toute affirmation de comportement doit être associée à une version et à un type de firmware.
- La limite de 64 sauts mentionnée dans une version antérieure de ce dossier n'a pas été confirmée dans la documentation officielle actuelle consultée : elle est donc retirée des affirmations et reste à établir avant publication.

### Comparaison du routage avec Meshtastic

La documentation [Meshtastic — Mesh Broadcast Algorithm](https://meshtastic.org/docs/overview/mesh-algo/) décrit un mécanisme distinct : diffusion contrôlée (managed flooding) pour les broadcasts, avec décrément du hop limit et temporisation liée notamment au SNR ; depuis la version 2.6, les messages directs peuvent apprendre un next-hop et utiliser un routage plus ciblé, avec retour au flooding dans certains cas. La documentation décrit aussi CSMA/CA, les acquittements et des mécanismes de limitation du trafic lorsque le réseau grandit.

Cela suffit à établir que les deux systèmes ne doivent pas être décrits comme utilisant « le même mesh LoRa ». En revanche, la comparaison détaillée doit rester bornée aux versions documentées : les paramètres, rôles et algorithmes évoluent. La compatibilité matérielle éventuelle ne signifie pas interopérabilité protocolaire.

### Réglementation : confirmation et limite d'interprétation

- La page ARCEP mise à jour le 9 juillet 2026 confirme que la bande 869,4–869,65 MHz relève d'un régime d'autorisation générale sous contraintes techniques, notamment une PAR inférieure ou égale à 0,5 W : [ARCEP — utilisation des fréquences sous autorisation générale](https://www.arcep.fr/la-regulation/grands-dossiers-reseaux-mobiles/les-reseaux-mobiles-professionnels-pmr/utilisation-des-frequences-sous-le-regime-dautorisation-generale.html).
- Le tableau de la décision française n° 2021-1589 indique 500 mW PAR et la condition alternative : techniques d'accès au spectre et d'atténuation des interférences, ou coefficient d'utilisation limité à 10 % : [Légifrance — décision n° 2021-1589, annexe](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000044388422).
- Le cadre européen consolidé par la décision d'exécution (UE) 2025/105 reprend 500 mW PAR et les exigences d'accès au spectre, avec possibilité d'un coefficient d'utilisation ≤ 10 % : [EUR-Lex — décision (UE) 2025/105](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32025D0105).

**Conséquence éditoriale :** ne pas réduire la règle à « 500 mW et 10 % » comme si ces deux nombres constituaient toujours deux limites cumulatives universelles. La formulation doit exposer l'alternative réglementaire et renvoyer au texte applicable à la bande, à l'équipement et à la configuration. La PAR n'est pas la puissance conduite du module ; le bilan doit intégrer pertes et gain d'antenne. Une validation par une personne compétente en réglementation radio reste nécessaire.

### Photographie communautaire MeshFrance

La page [MeshFrance — carte des répéteurs](https://www.meshfrance.org/carte/) indique **1 237 répéteurs actifs dans 78 départements au 8 décembre 2026**, ainsi que 65 room servers et 22 companions visibles. Sa méthode est désormais explicitée : interrogation quotidienne de l'API publique de la carte officielle MeshCore ; un nœud est retenu si une annonce a été reçue par le serveur de la carte au cours des sept derniers jours ; l'historique de cette méthode commence le 7 décembre 2026.

Pour les Pays de la Loire, la même photographie donne 137 répéteurs et 6 room servers ; pour la Loire-Atlantique, 82 répéteurs et 1 room server. Ces chiffres décrivent des annonces entendues par les stations d'écoute de la carte, pas un recensement exhaustif, une couverture radio continue, une capacité de livraison ou une disponibilité en crise. Les companions ne sont visibles que s'ils publient leur position. Les séries temporelles sont trop courtes pour déduire une tendance robuste.

La différence avec d'autres cartes et relevés communautaires n'est pas une preuve de fraude ou d'erreur : les dates, observateurs, critères d'activité et méthodes diffèrent. Ne pas agréger ces chiffres ni comparer leurs évolutions sans harmoniser les définitions.

### État des preuves et lacunes maintenues

| Claim | État au 10 décembre 2026 | Conséquence |
|---|---|---|
| Rôles et fonctions de base MeshCore | Companion, repeater et room server documentés par la FAQ officielle ; firmware v1.19.0 publié le 3 décembre 2026. | Utilisable avec date/version ; relecture du changelog et du firmware exact encore utile avant rédaction. |
| Routage MeshCore | Découverte par flooding, mémorisation d'un chemin direct, relais sélectif, flooding des messages de groupe et retour au flooding en cas de chemin rompu documentés dans la FAQ. | Mécanismes décrits par le projet ; aucune performance terrain démontrée. |
| Limites multi-sauts MeshCore | FAQ : 64/32/21 sauts pour les path hashes 1/2/3 octets ; support 2/3 octets par les repeaters à partir du firmware 1.14. | Vérifier le parc installé et les versions ; ne pas assimiler limite de protocole et portée réelle. |
| Routage Meshtastic | Décrit dans la documentation officielle, notamment managed flooding et next-hop depuis v2.6. | Comparaison possible au niveau architectural ; ne pas extrapoler les performances. |
| Sécurité opérationnelle MeshCore | Politique de sécurité du dépôt, FAQ sur secrets par défaut et accès USB à la clé privée. | Revue de configuration et audit indépendant nécessaires ; pas de garantie de confidentialité ou de réponse aux incidents. |
| Chiffres MeshFrance | Méthode de comptage publiée et photographie datée. | Présenter comme activité observée par un réseau d'écoute, jamais comme couverture réelle. |
| Réglementation 869,4–869,65 MHz | Source ARCEP récente, texte français et texte européen concordants sur le plafond PAR et les conditions d'accès. | Formulation exacte à faire relire ; vérifier la configuration radio concrète. |
| Taux de livraison, latence, pertes et congestion en conditions réelles | Aucune campagne de mesure indépendante et reproductible n'a été établie dans les sources examinées. | Ne revendiquer aucune performance chiffrée ; définir un protocole de mesure ou laisser la question ouverte. |
| Résilience lors d'une coupure réelle | Pas de preuve indépendante suffisante d'un service garanti. | Garder le réseau comme canal complémentaire expérimental/communautaire, pas comme infrastructure de secours certifiée. |

**Décision de recherche :** le dossier peut maintenant décrire l'architecture logicielle, la différence de routage, la réglementation générale et la méthode de comptage communautaire avec des sources datées. Il ne peut pas encore conclure sur la couverture utile, la fiabilité, la résilience opérationnelle ou les performances terrain. Ces dernières exigent des mesures indépendantes ou doivent rester explicitement non établies.


## Addendum technique et opérationnel — 10 décembre 2026

Cet addendum précise les rôles, le routage, les limites multi-sauts et les dépendances à partir de la FAQ du dépôt MeshCore et de sa politique de sécurité consultées le 10 décembre 2026. La FAQ est une documentation vivante ; les comportements qui dépendent du firmware doivent être revérifiés au moment de la publication.

### Rôles et stockage

- **Companion** : client de messagerie, relié au téléphone par BLE ou à un hôte par USB série. Il ne relaie pas les paquets.
- **Repeater** : étend le réseau en transférant sélectivement les paquets vers leur destination ; il ne retransmet pas chaque paquet entendu.
- **Room server** : service de type BBS qui conserve un historique et restitue aux clients qui se reconnectent les messages non lus (la FAQ indique les 32 derniers). Il peut techniquement être configuré pour répéter avec `set repeat on`, mais le projet ne le recommande pas : le firmware repeater offre les fonctions de relais et d'administration les plus complètes. Séparer les deux rôles est la recommandation documentée.

Référence : [FAQ MeshCore — firmware roles](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md), sections 1.2.3 à 1.2.5 et 5.2.

### Découverte et utilisation des chemins

La FAQ décrit deux modes à distinguer :

1. **Messages directs** : le premier envoi utilise le flooding. Le rapport de livraison revient avec la liste des repeaters traversés ; l'émetteur peut mémoriser ce chemin. Les envois directs suivants incluent le chemin et chaque repeater ne retransmet que si son identifiant correspond à l'étape attendue. Si un repeater mobile ou devenu inaccessible casse le chemin, le client réessaie puis revient par défaut au flooding pour redécouvrir une route.
2. **Messages de groupe** : ils ne disposent pas d'un chemin A→B préétabli et sont floodés. Un repeater peut limiter ce trafic avec `set flood.max`.

Il serait donc faux de résumer MeshCore comme « aucun flooding » : le flooding intervient pour la découverte initiale, les messages de groupe et le rétablissement par défaut d'un chemin défaillant.

### Limites multi-sauts et compatibilité

La FAQ indique les limites suivantes selon la taille du path hash :

| Taille du path hash | Limite documentée |
|---|---:|
| 1 octet | 64 sauts |
| 2 octets | 32 sauts |
| 3 octets | 21 sauts |

Cette limite n'est pas une mesure de portée radio. Elle ne prédit ni la probabilité de livraison ni le nombre de relais effectivement disponibles. La FAQ précise aussi que les repeaters en firmware antérieur à 1.14 ne relaient que les chemins d'un octet ; les firmwares 1.14 et ultérieurs prennent en charge les trois tailles. Un réseau mixte peut donc perdre silencieusement les paquets utilisant des chemins de 2 ou 3 octets lorsqu'ils traversent un ancien repeater.

Référence : [FAQ MeshCore — hop limit et multibyte path hashes](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md), sections 2.5 et 3.9. Cette FAQ étant évolutive, archiver la version consultée ou relever le commit documentaire lors de la rédaction finale.

### Dépendances et sécurité opérationnelle

- Le transport radio local ne requiert pas à lui seul un accès Internet ; en revanche, un companion suppose un téléphone ou un hôte USB, une liaison BLE/USB, de l'énergie et des firmwares compatibles.
- Les cartes Internet, l'envoi de position à une carte et les services web sont des fonctions annexes. Leur indisponibilité ne doit pas être confondue avec l'indisponibilité du transport radio.
- Le room server introduit une dépendance supplémentaire au stockage et à la disponibilité de ce serveur pour la récupération différée des messages.
- La FAQ officielle documente des mots de passe initiaux d'administration et d'invité pour les serveurs, tous deux modifiables, ainsi que la possibilité de lire ou remplacer la clé privée d'un repeater par console USB. Une installation réelle doit donc changer les secrets initiaux, restreindre l'accès physique et USB, inventorier les clés et définir une procédure de rotation.
- La [politique de sécurité du dépôt](https://github.com/meshcore-dev/MeshCore/blob/main/SECURITY.md) indique que les correctifs sont appliqués à la dernière release seulement et que le projet est maintenu bénévolement sans délai de réponse garanti. Cela fait de la veille de version et de la capacité locale de mise à jour des dépendances opérationnelles, pas des détails facultatifs.
- La documentation indique que le firmware principal est sous MIT, mais que l'écosystème comprend des exceptions, notamment le firmware T-Deck et les applications mobiles natives. Ne pas qualifier indistinctement l'ensemble de la chaîne logicielle de libre.

Références : [FAQ MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md), sections 3.3–3.5 ; [SECURITY.md](https://github.com/meshcore-dev/MeshCore/blob/main/SECURITY.md).

### Limites de preuve

Ces éléments établissent les mécanismes décrits par le projet, pas leur efficacité en exploitation. Ils ne démontrent ni taux de livraison, ni latence, ni résistance au brouillage, ni confidentialité de bout en bout dans toutes les configurations, ni disponibilité en situation de crise. Les performances terrain et l'audit indépendant restent des questions ouvertes.
