# Workflow de publication

## Maturité éditoriale et statut de génération

Le suivi du travail éditorial distingue les étapes de maturité suivantes :
- **Proposed** : sujet proposé, pas encore qualifié.
- **Researching** : dossier documentaire en constitution.
- **Drafting** : rédaction en cours.
- **In review** : relecture éditoriale et scientifique.
- **Approved** : validation humaine explicite enregistrée.
- **Published** : article publié dans les parcours publics.
- **Needs update** : une source, donnée ou explication doit être réexaminée.

Ces étapes décrivent la maturité du travail ; elles ne constituent pas le schéma de génération du site. Elles forment un vocabulaire de processus : elles ne sont pas un champ de statut supplémentaire à maintenir dans les fichiers Markdown, les blueprints ou les brouillons. Le suivi des tâches et des validations en attente reste porté par les issues GitHub ; le Project n'en est qu'une vue. Le frontmatter ne porte que le statut de génération défini par le modèle de l'Atelier. La définition canonique des statuts `draft`, `review` et `published`, de leurs routes et de leur comportement appartient au [modèle éditorial de l'Atelier](atelier-editorial-model.md). Ici, le point de contrôle est le suivant : le passage à `published` exige une validation humaine explicite et traçable. **Approved** est une décision, non un statut de génération ; **Needs update** est un signal de maintenance, non un état de publication.

## Utiliser l'atelier de relecture

1. Rédiger l'article avec `status: draft`.
2. Vérifier sources, droits, confidentialité et autonomie éditoriale.
3. Passer à `status: review` pour demander une relecture via l'URL `https://jm-brun.github.io/knowledge-stories/atelier/{slug}/`.
4. Recueillir les retours hors de la page (issue ou revue dédiée) et réviser le contenu.
5. Après validation humaine explicite, passer à `status: published`.

L'index `/atelier/` est volontairement absent de la navigation principale, de l'accueil et des archives. Il sert de table de travail, pas de catalogue public. Les pages de l'atelier portent une directive robots `noindex, nofollow, noarchive`. Cela réduit leur découverte accidentelle mais ne protège pas leur accès : une URL partagée suffit à les consulter sur GitHub Pages. Ne jamais y déposer de contenu confidentiel ou non autorisé.

## Traçabilité de la validation

La validation est une décision éditoriale, pas une propriété actuellement portée par le frontmatter. Pour qu'elle soit vérifiable :
- sur une contribution traitée par pull request, enregistrer l'approbation dans la revue GitHub de la PR et rattacher cette revue au commit qui contient la version validée ;
- hors PR, consigner la décision dans une issue ou une revue dédiée en indiquant explicitement le slug de l'article et le commit validé ;
- si le contenu change substantiellement après cette approbation, demander une nouvelle validation avant de le publier.

Ne pas ajouter un champ `approved` ou un statut supplémentaire au schéma uniquement pour matérialiser cette décision : la trace GitHub constitue le registre tant qu'un besoin de workflow plus structuré ne le justifie pas.

## Dossier de préparation

Pour chaque sujet, constituer un dossier interne avec : question éditoriale et public ; inventaire des connaissances réutilisables ; sources primaires et secondaires ; registre des affirmations et preuves ; désaccords, incertitudes et limites ; droits et conditions de réutilisation ; plan pédagogique et proposition de médias.

Ne pas committer de matériau privé ou sensible dans le dépôt public. Les notes internes contenant des liens vers des dépôts privés restent hors de ce dépôt.

## Gates de revue

### Exactitude
- Les affirmations centrales sont-elles sourcées ?
- Les sources soutiennent-elles vraiment les formulations ?
- Les chiffres, calculs, unités et dates sont-ils corrects ?
- Les résultats sont-ils présentés dans leur périmètre ?

### Pédagogie
- La question et la promesse sont-elles claires ?
- Les prérequis sont-ils explicités ?
- Chaque section fait-elle progresser la compréhension ?
- Les exemples et visualisations aident-ils réellement ?

### Intégrité
- Faits, résultats, interprétations et hypothèses sont-ils distingués ?
- Les controverses et limites importantes sont-elles conservées ?
- Le texte évite-t-il les raccourcis trompeurs ?

### Publication
- L'article est-il autonome et publiable ?
- Les licences et droits sont-ils vérifiés ?
- Aucun contenu privé ou sensible n'est-il exposé ?
- Les liens, métadonnées, alternatives textuelles et affichages mobiles sont-ils contrôlés ?
- La validation humaine explicite est-elle enregistrée et traçable selon la section précédente ?

## Vérifications techniques

Deux contrôles sont exécutés sur les pull requests non brouillonnes :

- **`ci.yml` — qualité du code** : Node.js 22, `npm install`, `npm test`, `npm run check` et `npm run build`.
- **`pages.yml` — publication combinée** : vérifications Astro, build du site, installation de Quarto 1.11.9, rendu du calendrier, rendu isolé d'un aperçu éditorial du jour 5, puis contrôles de présence et de contenu des sorties combinées (site, calendrier et Atelier). L'aperçu du jour 5 est fourni comme artefact de PR ; il n'est pas publié.

Une PR prête à être validée doit satisfaire les deux contrôles. Le workflow `pages.yml` ne se limite donc pas à un déploiement : il porte aussi des validations de rendu Quarto et de cohérence de la publication combinée. Le déploiement Pages n'a lieu que sur `main`.

Une validation locale ne remplace pas le contrôle de la CI sur le commit proposé. La réussite des contrôles techniques ne remplace pas la revue éditoriale et scientifique.

## Après publication

Conserver date de publication et de révision. Réexaminer les articles lorsque les sources évoluent, lorsqu'une erreur est signalée ou lorsqu'un changement de contexte rend une formulation trompeuse. Documenter les corrections substantielles.
