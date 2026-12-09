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
- **MeshCore** est une pile logicielle/firmware libre destinée à des communications textuelles via matériel radio LoRa. Son réseau repose sur des rôles et relais configurés.
- **Meshtastic** est un autre projet open source utilisant LoRa pour des communications hors réseau cellulaire. Ses mécanismes de relais diffèrent de MeshCore.
- **MeshCore et Meshtastic ne sont pas interopérables au niveau protocolaire**, même si le matériel radio peut parfois être reconfiguré en changeant de firmware.

Sources : [LoRa Alliance — LoRaWAN](https://lora-alliance.org/about-lorawan-old/), [Meshtastic — Introduction](https://meshtastic.org/docs/introduction/), [MeshCore — FAQ officielle](https://docs.meshcore.io/faq/), [MeshFrance — FAQ](https://www.meshfrance.org/faq/).

## Constatations documentaires provisoires

| Sujet | Ce que les sources établissent | Ce qui reste à vérifier |
|---|---|---|
| Communication hors Internet | MeshFrance décrit des messages transmis par radio entre boîtiers et répéteurs ; le téléphone peut servir d'interface Bluetooth. | Tests indépendants en coupure réelle ; dépendances à l'installation, aux cartes et services en ligne. |
| Architecture | MeshCore distingue notamment companions, repeaters et room servers ; les companions ne relaient pas les messages. | Version exacte des firmwares, rôle précis des room servers et changements récents. |
| Routage | MeshCore utilise des relais et peut apprendre/utiliser des chemins ; sa FAQ mentionne une limite firmware de 64 sauts. | Comportement réel sous mobilité, pertes, collisions, congestion et changements de topologie. |
| Compatibilité | MeshCore et Meshtastic sont deux protocoles distincts et incompatibles entre eux. | Vérifier les versions et les possibilités de passer d'un firmware à l'autre sur chaque appareil. |
| Portée | La hauteur, le relief, les antennes et la densité des relais comptent ; le nombre de sauts ne suffit pas à déduire une portée géographique. | Mesures reproductibles par environnement et taux de livraison, pas seulement distances record. |
| Réglementation française | La bande 869,4–869,65 MHz autorise jusqu'à 500 mW PAR avec conditions d'accès au spectre ou limite de 10 % de temps d'occupation. | Vérifier le texte consolidé et la conformité de chaque configuration (puissance émetteur, pertes, gain d'antenne, duty cycle). |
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

## Matrice de preuves à compléter

| Claim à instruire | Source prioritaire | Contrôle requis |
|---|---|---|
| MeshCore est libre et sous licence MIT | Dépôt officiel MeshCore et documentation officielle | Vérifier licence des firmwares, clients et applications séparément. |
| Un companion MeshCore ne relaie pas | Documentation officielle MeshCore | Vérifier version firmware étudiée. |
| Meshtastic utilise le relais de paquets LoRa | Documentation officielle Meshtastic | Décrire précisément les rôles et algorithmes de la version retenue. |
| Les deux protocoles sont incompatibles | Documentation officielle des deux projets | Ne pas confondre incompatibilité protocolaire et compatibilité matérielle. |
| 869,4–869,65 MHz : 500 mW PAR, 10 % | Décision ARCEP et texte consolidé | Vérifier les conditions alternatives d'accès au spectre, pas seulement le chiffre de puissance. |
| Réseau français : nombre de répéteurs et départements | Carte / statistiques MeshFrance | Dater le relevé, comprendre la définition d'« actif », les doublons et les observateurs. |
| Une couverture donnée est utilisable | Mesures terrain reproductibles | Définir taux de réception, fenêtres temporelles, trajets, conditions et zones blanches. |
| Le système reste disponible en crise | Tests indépendants ou retours d'incident | Décrire le scénario exact ; ne jamais généraliser un test isolé. |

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
