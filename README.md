# Knowledge Stories

**Des idées complexes, expliquées avec clarté, rigueur et imagination.**

Knowledge Stories est un projet éditorial public : il transforme des sujets déjà étudiés dans les projets de recherche et d'expérimentation de son écosystème en articles autonomes, pédagogiques, documentés et visuellement soignés.

Le blog ne remplace pas les projets qui produisent les connaissances. Il en propose une mise en récit destinée aux lecteurs : comprendre une question précise, construire une intuition, examiner les mécanismes et les preuves, puis savoir ce qui reste incertain.

## Principes

- **Autonomie éditoriale.** Un article public se comprend sans accès aux dépôts privés ni connaissance préalable de leur organisation.
- **Traçabilité.** Les affirmations importantes renvoient à des sources identifiables ; les résultats, interprétations, hypothèses et opinions sont distingués.
- **Fidélité.** La simplification ne doit ni effacer les nuances ni transformer une hypothèse en fait établi.
- **Pédagogie progressive.** Partir d'une question et d'une intuition, puis construire les explications, exemples, démonstrations et limites.
- **Visualisation utile.** Schémas, graphiques, animations et interactions sont choisis pour améliorer la compréhension, pas pour décorer.
- **Validation humaine.** Un LLM peut assister la recherche, la rédaction et la vérification ; il ne valide pas seul un article et ne déclenche pas sa publication.
- **Publication explicite.** Aucun contenu provenant d'un dépôt privé n'est publié automatiquement. Les droits, données sensibles et informations confidentielles sont vérifiés avant toute réutilisation.

## Écosystème documentaire

Knowledge Stories peut s'appuyer, selon le sujet, sur :

| Projet | Contribution possible |
|---|---|
| [Society Lab](https://github.com/JM-Brun/society-lab) | Recherche documentaire, politiques publiques, économie, société, preuves et controverses |
| [LLM Lab](https://github.com/JM-Brun/llm-lab) | Mathématiques, informatique, IA, implémentations et expériences |
| [J-DriftX](https://github.com/JM-Brun/J-DriftX) | Recherche scientifique sur la modélisation de la dispersion atmosphérique |
| Wiki Knowledge | Concepts, sources, relations et synthèses transversales (dépôt privé) |
| Career Knowledge (dépôt privé) | Uniquement des connaissances techniques génériques explicitement sélectionnées et validées ; aucune donnée de profil, candidature, recherche d'emploi, évaluation personnelle ou correspondance privée n'est publiable. |

Ces projets restent les propriétaires de leurs contenus canoniques. Knowledge Stories conserve ses propres textes publiables, références et décisions éditoriales. Les dépôts privés (Wiki Knowledge et Career Knowledge) ne sont jamais des sources publiques directement accessibles : seule une connaissance générique explicitement sélectionnée, vérifiée et autorisée peut être reformulée ici. Aucune donnée personnelle, de carrière ou de candidature n'est réutilisée. Les liens vers des dépôts privés ne doivent jamais apparaître dans les articles ni devenir des dépendances de lecture pour le public.

## Démarrer

Prérequis : Node.js 20.19+ ou 22.12+ et npm.

```bash
npm install
npm run dev
```

Commandes disponibles :

```bash
npm run dev       # serveur local
npm run build     # build de production
npm run preview   # prévisualisation du build
npm run test      # tests automatisés Node.js
npm run check     # vérification Astro et TypeScript
```

## Organisation

- `src/content/articles/` : articles Markdown/MDX et leurs métadonnées.
- `src/content.config.ts` : schéma des collections.
- `src/components/` : composants éditoriaux réutilisables.
- `src/layouts/` : gabarits de pages.
- `src/pages/` : routes du site.
- `src/styles/` : système visuel éditorial.
- `editorial/` : référentiels, modèles, dossiers de production et preuves de revue ; voir [l'index éditorial](editorial/README.md) pour identifier le document propriétaire adapté à chaque tâche.
- `docs/` : architecture, intégration inter-projets et déploiement.

## Atelier de relecture (discret)

Les articles en cours de relecture peuvent être générés sous `/atelier/{slug}/` avec `status: review`. L'index `/atelier/` n'est pas relié à la navigation, à l'accueil ou aux archives. Les contenus `status: draft` ne sont pas générés ; seuls les contenus `status: published` apparaissent dans les parcours publics. L'atelier est non indexé, mais pas privé : une URL partagée permet d'y accéder. Voir [le workflow éditorial](editorial/publication-workflow.md) et [le modèle éditorial de l'Atelier](editorial/atelier-editorial-model.md).

## Calendrier Data Science & Machine Learning 2026

Les calendriers annuels sont regroupés dans une archive commune. Chaque édition est une page autonome qui réunit la présentation, les 24 cases, le fil conducteur facultatif et les accès directs aux journées :

- [Archives des calendriers](https://jm-brun.github.io/knowledge-stories/calendriers/)
- [Édition 2026 — Data Science & Machine Learning (français)](https://jm-brun.github.io/knowledge-stories/calendar/)
- [2026 edition — Data Science & Machine Learning (English overview)](https://jm-brun.github.io/knowledge-stories/calendar/en/)

Le site Astro et le projet Quarto sont construits ensemble par `.github/workflows/pages.yml`. Quarto génère le calendrier dans `dist/calendar/`, puis le même artefact est déployé sur GitHub Pages. Les cinq premières journées sont publiées ; les suivantes restent annoncées comme à paraître jusqu'à leur validation.

La conception du programme, les identifiants de concepts et les métadonnées éditoriales restent maintenus dans Wiki Knowledge. Le site public ne dépend pas du dépôt privé et ne synchronise pas automatiquement ses données.

## État du projet

Le projet dispose de fondations éditoriales et techniques, de contenus publiés et de dossiers de production en cours. Les documents de référence, les propositions non adoptées et les preuves de revue sont distingués dans [l'index éditorial](editorial/README.md). Les tâches à réaliser sont suivies dans leurs issues propriétaires, pas dans des listes parallèles du README.

## Déploiement

Le workflow GitHub Actions construit et déploie le site sur GitHub Pages à chaque mise à jour de `main`. Pour l'activation initiale, sélectionner **Settings → Pages → Build and deployment → Source → GitHub Actions**. Voir [le guide de déploiement](docs/deployment.md).

## Contribuer

Pour toute contribution éditoriale, commencer par [l'index éditorial](editorial/README.md), qui oriente vers le référentiel, le template, le dossier de production ou l'audit pertinent selon la tâche. Lire ensuite uniquement les documents propriétaires nécessaires. Les tâches planifiées et leur état sont suivis dans les [issues GitHub](https://github.com/JM-Brun/knowledge-stories/issues) ; les audits et réservoirs d'idées ne constituent pas des backlogs.
