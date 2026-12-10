---
title: "Le test doit ressembler au futur"
day: 15
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "experimental-validation-and-data-leakage"
---

# Squelette éditorial — calendrier 2026

Ce document est un dossier de conception, pas un article publiable. Il sera converti en article autonome dans `calendar/days/jour-15.qmd` après validation éditoriale. Le concept canonique et ses sources restent dans Wiki Knowledge ; ce squelette en définit la transposition pédagogique.

## Contrat de rédaction

- Cible : 10–15 minutes ; plage acceptable : 7–20 minutes, sans remplissage.
- L'article doit être autonome : définir les notions, expliciter les hypothèses et distinguer estimation, sélection et décision.
- Knowledge Stories reste généraliste : les exemples principaux ne portent pas sur les LLM.
- Ne pas inventer de résultats. Toute valeur numérique de démonstration devra être explicitement synthétique ou issue d'une expérience reproductible.
- Les exercices et leur correction détaillée seront placés dans une page d'atelier dédiée, pas dans le récit du calendrier.
- Les connexions avec d'autres journées sont des prolongements, pas des prérequis cachés.

## État documentaire

- Concept canonique : `experimental-validation-and-data-leakage`.
- Page Wiki : `wiki/concepts/validation-experimentale-et-fuites-de-donnees.md`.
- Statut Wiki : `active` (registre : `reviewed`).
- Source explicitement référencée par la fiche : Cawley & Talbot (2010), sur le biais de sélection lors de l'évaluation après sélection de modèle.
- Attention : le concept canonique couvre aussi les fuites de données. J15 n'en traite que le protocole de validation ; J16 prend en charge les mécanismes de fuite.

---

# Jour 15 — Le test doit ressembler au futur

## 1. Promesse et question directrice

**Question :** quelle expérience permet d'estimer la performance d'un modèle dans les conditions où il sera réellement utilisé ?

**Objectif observable :** à partir d'un scénario de déploiement, identifier la population cible et l'unité indépendante, puis justifier le protocole de séparation des données et le rôle du test final.

**Thèse :** un score n'a de sens qu'au regard de la population et du processus de production des observations que le protocole prétend représenter. Le split aléatoire n'est ni une règle universelle ni une faute en soi.

## 2. Situation d'entrée

Un modèle médical est entraîné sur plusieurs mesures par patient. On répartit les lignes au hasard entre train et test. Le score est élevé. Mais si des mesures du même patient se retrouvent des deux côtés, le test répond-il à la question « prédire pour un nouveau patient » ou à une question plus facile : « prédire une nouvelle mesure d'un patient déjà connu » ?

Faire émerger le point décisif : avant de choisir une méthode de split, il faut définir ce que signifie « nouvelle observation » dans le contexte d'usage.

## 3. Construire le protocole à partir de la cible

Progression explicative :

1. **Population cible et estimand.** Préciser à qui ou à quoi les prédictions doivent s'appliquer : nouveaux individus, nouvelles périodes, nouveaux sites, ou nouvelles observations d'entités déjà connues.
2. **Unité indépendante.** Repérer les dépendances entre lignes : patient, client, station, document, site ou série.
3. **Protocole de séparation.** Choisir le split qui reproduit la situation visée, plutôt qu'appliquer mécaniquement un split aléatoire.
4. **Rôle des partitions.** Distinguer train (ajustement), validation (choix pendant le développement) et test indépendant (estimation finale après gel des décisions).
5. **Incertitude et limites.** Un score reste une estimation dépendante de l'échantillon, de la métrique et du protocole ; il ne garantit pas les performances sous tout changement de distribution.

Présenter les principaux cas dans un tableau compact :

| Situation visée | Protocole à envisager | Question à vérifier |
|---|---|---|
| Nouvelles observations indépendantes et échangeables | Split aléatoire, stratifié si utile | L'échangeabilité est-elle plausible ? |
| Nouveaux patients ou clients | Séparation par groupe | Une entité apparaît-elle dans plusieurs partitions ? |
| Périodes futures | Séparation chronologique ou origine glissante | Les variables sont-elles disponibles à la date de prédiction ? |
| Nouveaux sites | Site(s) tenu(s) à l'écart | Le test représente-t-il les sites de déploiement ? |
| Nouvelles observations d'entités déjà connues | Split respectant le scénario longitudinal | Le protocole autorise-t-il légitimement l'historique de l'entité ? |

La règle à retenir : le protocole découle de la cible de généralisation. Un split groupé n'est pas automatiquement meilleur ; il est pertinent lorsque le déploiement concerne de nouveaux groupes.

## 4. Train, validation, test : des rôles distincts

Expliquer sans les présenter comme trois phases strictement successives :

- **Train :** ajuste les paramètres du modèle et les transformateurs appris (imputation, normalisation, sélection de variables, etc.).
- **Validation :** guide les choix de modèle, d'hyperparamètres, de seuil ou de checkpoint. Comme elle influence les décisions, son score ne constitue pas une estimation finale indépendante.
- **Test :** reste à l'écart de ces décisions et n'est consulté qu'après gel du protocole. Si son résultat conduit à modifier le modèle, le seuil ou la méthode, il a joué un rôle de validation ; une nouvelle évaluation indépendante est alors nécessaire.

La validation croisée peut remplacer un split unique pour la sélection, mais elle ne garantit pas à elle seule l'absence de fuite ni une estimation non biaisée après sélection. Si l'on veut estimer la procédure complète de sélection, une validation croisée imbriquée peut être appropriée : boucle interne pour choisir, boucle externe pour évaluer. Les contraintes de groupes et de temps doivent être respectées dans les deux boucles.

## 5. Démonstration pédagogique

**Dispositif principal :** représenter un jeu de données longitudinal où chaque patient fournit plusieurs lignes. Comparer visuellement deux partitions :

- split par ligne : certaines identités traversent la frontière train/test ;
- split par patient : chaque patient appartient à une seule partition.

Ne pas fabriquer de gain de score. La démonstration doit d'abord établir ce que chaque protocole mesure et pourquoi les deux scores, s'ils sont calculés, ne répondent pas à la même question. Si une expérience chiffrée est ajoutée, publier le générateur des données, la graine, les tailles d'échantillon, la métrique et les incertitudes ; présenter les résultats comme illustratifs, pas comme une loi générale.

**Point de contrôle :** si l'objectif de déploiement est de prédire de nouvelles mesures chez des patients déjà connus, un split par patient peut être trop strict et ne pas estimer la bonne cible. Faire verbaliser cette nuance pour éviter le slogan « toujours grouper ».

## 6. Distinguer J15 de J16

- **J15 — validité du protocole :** le jeu d'évaluation représente-t-il le futur visé ? L'unité de séparation, l'ordre temporel et le rôle des partitions sont-ils cohérents ?
- **J16 — fuites de données :** une information indisponible au moment de la prédiction traverse-t-elle le pipeline, par prétraitement, variable postérieure, doublon ou autre mécanisme ?

Les deux sujets se recoupent, mais ne sont pas interchangeables. Un split mal choisi peut créer une fuite entre groupes ; inversement, un split adapté ne protège pas contre un prétraitement ajusté sur toutes les données.

## 7. Transfert : prédire les dépassements sur des stations de mesure

Plusieurs années de mesures sont disponibles pour plusieurs stations. Le modèle doit-il prévoir demain sur les stations déjà suivies, ou transférer à des stations jamais observées ?

Faire comparer trois cibles : nouvelles dates sur stations connues ; nouvelles stations ; nouvelles stations à des dates futures. Montrer que le protocole doit changer avec la question, et qu'un split par ligne ne répond pas automatiquement à ces trois scénarios. Vérifier également que les variables explicatives sont disponibles au moment où la prévision est émise.

## 8. Limites et précautions

- Un test représentatif aujourd'hui peut devenir moins pertinent si la population ou le processus de collecte change.
- Un hold-out de site ou de groupe peut avoir une forte incertitude si le nombre de groupes est faible.
- Une validation croisée ne corrige pas une mauvaise définition de la cible ni un pipeline qui fuit.
- Le score dépend de la métrique choisie ; le protocole valide ne rend pas cette métrique pertinente par magie.
- Le test final n'est pas une ressource à consulter jusqu'à obtenir un résultat satisfaisant.

## 9. Vérification des acquis — atelier séparé

Créer une page d'atelier associée, hors article du calendrier, avec trois scénarios à diagnostiquer : nouveaux patients, nouvelles périodes sur patients connus, nouveaux hôpitaux. Demander pour chacun la cible de généralisation, l'unité de séparation, le protocole et une limite. La correction doit justifier les choix et expliquer pourquoi « split aléatoire » ou « split groupé » ne sont pas des réponses universelles.

## 10. Connexions et références

**Connexions :** J12 (généralisation et variabilité), J16 (fuites de données), J19 (incertitude dans la comparaison), J23 (chronologie et séries temporelles).

**Référence canonique :** Cawley, G. C. & Talbot, N. L. C. (2010), *On Over-fitting in Model Selection and Subsequent Selection Bias in Performance Evaluation*, Journal of Machine Learning Research, 11, 2079–2107, https://www.jmlr.org/papers/v11/cawley10a.html. À mobiliser précisément pour expliquer pourquoi sélectionner la meilleure configuration sur des scores bruités rend l'évaluation optimiste.

Avant rédaction, compléter les localisateurs de la documentation scikit-learn effectivement utilisée (version, section et affirmation soutenue). Ne pas laisser une mention générique de documentation en guise de référence.

## 11. Critères de passage à l'article

- [x] La cible de généralisation et l'unité indépendante sont définies avant le choix du split.
- [x] Le lecteur comprend quand un split aléatoire est raisonnable et quand il ne l'est pas.
- [x] Train, validation et test sont distingués par leur rôle dans la décision.
- [x] La démonstration ne confond pas différence de protocole et différence de performance.
- [x] La distinction avec J16 est nette, sans répéter son article.
- [x] Les affirmations méthodologiques ont des références localisées : Cawley & Talbot (2010), documentation scikit-learn 1.8 sur groupes, séries temporelles et validation croisée.
- [ ] Les exercices sont dans une page d'atelier séparée.
- [ ] Le texte final est autonome, accessible et tient en 10–15 minutes environ.
