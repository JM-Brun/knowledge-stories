# Instructions pour les agents — Knowledge Stories

## Mission
Transformer des sujets déjà étudiés en articles publics autonomes, rigoureux, pédagogiques et visuellement expressifs. L'agent est un assistant éditorial et technique, jamais une autorité qui valide seul les faits ou autorise une publication.

## Chargement du contexte et navigation

Charger le contexte progressivement. Ne pas lire tous les audits, blueprints, drafts, dossiers de série ou réservoirs d'idées pour une tâche ciblée.

1. Pour s'orienter dans le corpus éditorial, commencer par [l'index éditorial](editorial/README.md). Il classe les référentiels, dossiers de production, audits, archives et règles de suivi.
2. Pour rédiger ou réviser un article, lire la charte éditoriale, le template applicable et le seul dossier de production concerné. Consulter les sources primaires nécessaires à la vérification des affirmations.
3. Pour une série ou le calendrier, lire le modèle éditorial et la feuille de route propriétaire uniquement si la tâche touche leur périmètre ; ne pas charger tous les blueprints et squelettes.
4. Pour une revue scientifique, pédagogique, visuelle ou d'accessibilité, réutiliser l'audit existant et l'issue propriétaire. Ne pas relancer un audit déjà achevé sans régression ou question résiduelle précise.
5. Pour le statut et les prochaines actions, consulter les issues/PR actuelles. Les feuilles de route et audits datés sont des vues de coordination ou des preuves, pas un backlog parallèle.
6. Arrêter le chargement dès que le propriétaire du contenu, les sources, les critères éditoriaux et les validations requises sont identifiés.

Ne pas créer de nouvel index, registre de tâches, roadmap ou framework d'audit si l'index éditorial et les issues existantes suffisent. Ne déplacer ou supprimer aucun document avant vérification des références entrantes et de la valeur probatoire.

## Avant toute rédaction
1. Identifier précisément la question et le public visé.
2. Consulter les sources canoniques accessibles et leurs documents de méthode.
3. Retrouver les sources primaires derrière les synthèses lorsque c'est possible.
4. Constituer un registre des affirmations et des preuves ; noter contradictions et lacunes.
5. Vérifier les droits et la confidentialité de chaque élément réutilisé.
6. Ne jamais supposer qu'un dépôt privé est accessible au lecteur ou publiable.

## Règles de rédaction
- Suivre `editorial/editorial-charter.md` et `editorial/article-template.md`.
- Commencer par une question, une situation ou un problème concret.
- Expliquer les termes au moment où ils deviennent nécessaires.
- Développer une intuition avant la formalisation, sans retarder artificiellement les définitions indispensables.
- Employer des exemples calculables et vérifier les calculs.
- Distinguer explicitement fait, preuve, interprétation, hypothèse et opinion.
- Exposer les limites et les controverses pertinentes.
- Ne jamais fabriquer de références, chiffres, citations, résultats ou liens.
- Préserver les nuances des projets sources ; ne pas transformer un désaccord documenté en consensus.
- Éviter les identifiants opaques et séquentiels. Utiliser des slugs sémantiques stables.

## Médias et interactivité
Chaque schéma, graphique, animation ou composant interactif doit servir un objectif pédagogique explicite. Fournir une explication textuelle équivalente, une légende, les unités et la provenance des données. Respecter clavier, contrastes, mouvement réduit et petits écrans.

## Architecture et sécurité
- Le contenu public doit être autonome et ne pas dépendre de fichiers ou d'accès à des dépôts privés.
- Ne pas copier automatiquement des dossiers entiers d'un autre projet.
- Ne jamais publier de secrets, tokens, données personnelles ou données brutes non autorisées.
- Préférer des dépendances minimales et maintenues.
- Ne pas contourner ou désactiver des contrôles pour faire passer le build.

## Avant de terminer
Exécuter `npm run check` et `npm run build` si l'environnement le permet. Examiner les changements, vérifier les liens internes et signaler honnêtement ce qui n'a pas pu être testé. Une publication reste soumise à validation humaine explicite.
