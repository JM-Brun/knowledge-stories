import type { SeriesRevisionData } from "../types/atelier-series";

export const twinsSeries: SeriesRevisionData = {
  title: "Le paradoxe des jumeaux : comparer deux temps vécus",
  question: "Comment deux personnes qui se retrouvent au même endroit peuvent-elles avoir accumulé des durées différentes — et où se loge l'asymétrie du raisonnement ?",
  promise: "Un parcours qui distingue la grandeur mesurée par une montre, la datation des événements distants, l'asymétrie des trajectoires et ce que les observateurs reçoivent réellement.",
  progressionTitle: "Définir, dater, réconcilier",
  overview: "L'entrée pose le scénario et ses résultats. Le parcours essentiel définit le temps propre, examine ensuite la simultanéité au demi-tour, puis explique pourquoi les deux histoires ne sont pas symétriques. Une préparation et deux prolongements sont séparés de cette démonstration.",
  status: "Parcours audité le 25 novembre 2026, avec réconciliation des métadonnées au 2 décembre. Des prérequis théoriques restent à construire ; les tests de rendu et d'accessibilité ne sont pas encore réalisés",
  audience: "Lecteurs intéressés par la relativité restreinte, disposant de bases en cinématique et prêts à suivre des transformations de Lorentz et des calculs de temps propre.",
  prerequisites: "Vitesse, référentiel inertiel, événement, vitesse de la lumière et lecture élémentaire d'un diagramme espace-temps. Les transformations de Lorentz sont utilisées ; leur fondement complet n'est pas construit depuis les postulats dans le parcours actuel.",
  dependencies: [
    { from: ["02"], to: "03", relation: "Prépare la datation", description: "Une fois la durée propre définie, la simultanéité explique comment chaque référentiel attribue une date à l'événement distant du demi-tour." },
    { from: ["03"], to: "04", relation: "Conduit à l'asymétrie", description: "Le changement de simultanéité au demi-tour permet de réconcilier les descriptions réciproques des deux segments inertiels." },
    { from: ["01"], to: "03", relation: "Préparation recommandée", description: "La composition relativiste des vitesses est utile si le lecteur ne maîtrise pas encore les transformations de Lorentz ; elle peut être sautée si elles sont déjà connues." },
    { from: ["02", "03", "04"], to: "05", relation: "Point de vue complémentaire", description: "Le Doppler traite les signaux effectivement reçus ; il complète le calcul des temps propres sans en être un prérequis." },
    { from: ["02", "03", "04"], to: "06", relation: "Extension", description: "Le cas à trois voyageurs généralise la comparaison de plusieurs lignes d'univers après la résolution du paradoxe standard." }
  ],
  dependencyNote: "Ordre de navigation et dépendance pédagogique sont distincts. La préparation est facultative pour qui connaît déjà Lorentz ; le Doppler est un point de vue observationnel ; les trois voyageurs constituent une extension. Le principe de Mach est un approfondissement connexe hors série obligatoire.",

  synthesisCheck: {
    question: "Dans le scénario idéal à 0,8c et 4 années-lumière par segment, expliquez en un raisonnement continu comment les deux descriptions inertielle et la différence finale de vieillissement peuvent être compatibles. Votre réponse doit distinguer : (1) les 3 ans de temps propre du voyageur sur chaque segment ; (2) les dates terrestres simultanées attribuées au demi-tour dans les référentiels aller et retour ; (3) le temps effectivement accumulé par l'horloge terrestre ; (4) ce que change — et ne change pas — l'accélération au demi-tour. Pourquoi l'argument « chacun voit l'autre ralentir » ne suffit-il pas à conclure à une contradiction ?",
    answer: "Dans le référentiel terrestre, chaque segment de 4 années-lumière parcouru à 0,8c dure 5 ans : l'horloge terrestre accumule donc 10 ans. Le facteur de Lorentz vaut γ = 5/3 ; le voyageur accumule 5/γ = 3 ans sur chaque segment, soit 6 ans au total. Au demi-tour, l'événement (t = 5 ans, x = 4 années-lumière) est décrit depuis deux référentiels inertiels différents. Avec t' = γ(t − ux/c²), la simultanéité du référentiel aller associe au demi-tour l'événement terrestre t = 5 − 0,8×4 = 1,8 an ; celle du référentiel retour associe t = 5 + 0,8×4 = 8,2 ans. L'écart de 6,4 ans entre ces deux événements terrestres attribués comme simultanés n'est pas un saut physique de l'horloge terrestre : ce sont deux événements distants différents, sélectionnés par deux conventions de simultanéité. Sur chaque phase inertielle, la description réciproque du ralentissement concerne les tranches de simultanéité de ce référentiel. Elle ne peut pas être prolongée avec un référentiel inertiel unique tout au long du voyageur, puisque celui-ci passe d'une description inertielle à l'autre au demi-tour. L'accélération propre caractérise la manœuvre et distingue les histoires physiques, mais elle n'ajoute pas une pénalité au temps propre. La différence de vieillissement résulte des temps propres intégrés le long des deux lignes d'univers entre les mêmes événements de rencontre.",
    diagnostic: [
      "Confondre les événements terrestres attribués comme simultanés avec les événements dont la lumière est effectivement reçue.",
      "Interpréter le passage de 1,8 à 8,2 ans comme un saut physique de l'horloge terrestre.",
      "Appliquer un seul référentiel inertiel au voyageur pendant les deux segments.",
      "Présenter l'accélération comme une force qui ralentirait directement l'horloge ou comme une pénalité additive.",
      "Oublier que la comparaison finale porte sur les temps propres entre les mêmes événements de départ et de retrouvailles."
    ]
  },
  relatedResources: [
    { title: "Audit éditorial article par article — Karatsuba et paradoxe des jumeaux", role: "Audit des rôles, prérequis, calculs, durées et décisions ; addendum de réconciliation du 2 décembre 2026.", url: "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/audits/article-by-article-karatsuba-twins-2026-11-25.md" },
    { title: "Audit pédagogique détaillé — paradoxe des jumeaux", role: "Diagnostic des prérequis, de la progression, des résultats numériques et des tests restant à réaliser.", url: "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/audits/twin-paradox-learning-audit-2026-11-25.md" }
  ],
  steps: [
    {
      number: "00", slug: "paradoxe-des-jumeaux", articleSlug: "paradoxe-des-jumeaux", title: "Le paradoxe des jumeaux, chacun à sa montre",
      question: "Si deux jumeaux se séparent, l'un voyage à vitesse relativiste puis revient, lequel aura le plus vieilli ?",
      idea: "Dans le scénario idéal étudié, ils se retrouvent au même événement mais leurs montres indiquent des durées propres différentes. Le calcul numérique pose le résultat ; il ne résout pas à lui seul l'apparente réciprocité.",
      notions: [["Événement", "Occurrence localisée dans l'espace-temps, décrite par des coordonnées dans un référentiel."], ["Facteur de Lorentz", "γ = 1/√(1−v²/c²), facteur intervenant dans les transformations de Lorentz."], ["Temps propre", "Durée mesurée par une horloge qui suit une trajectoire entre deux événements."]],
      relations: [["Scénario idéal", "v = 0,8c ; distance aller = 4 années-lumière dans le référentiel terrestre."], ["Durées annoncées", "Simon : 10 ans ; Kara : 6 ans, sous les hypothèses du modèle idéal."]],
      example: "Dans le référentiel terrestre, chaque trajet de 4 années-lumière à 0,8c dure 5 ans, soit 10 ans au total. γ = 5/3 ; Kara accumule 3 ans par segment, soit 6 ans.",
      distinctions: ["Le calcul des durées ne suffit pas à expliquer pourquoi les descriptions ne sont pas symétriques.", "Les valeurs reposent sur un espace-temps de Minkowski et un demi-tour instantané idéalisé.", "Les transformations de Lorentz sont utilisées avant que le dossier n'en construise complètement les postulats."],
      takeaways: ["Identifier les deux événements de rencontre.", "Séparer le résultat numérique de l'explication.", "Lire les articles suivants selon leur rôle, pas comme une liste de prérequis obligatoires."],
      evidenceStatus: "L'audit vérifie la cohérence du scénario 0,8c et des valeurs 10 ans / 6 ans. Il demande d'expliciter les prérequis et de réserver les démonstrations aux articles dédiés.",
      position: "Porte d'entrée et carte du dossier ; ce n'est pas une étape de démonstration supplémentaire."
    },
    {
      number: "01", slug: "composition-vitesses-relativite", articleSlug: "composition-vitesses-relativite", title: "De l'addition classique des vitesses à la relativité",
      question: "Pourquoi les vitesses ne s'additionnent-elles plus simplement lorsque les objets se déplacent à une fraction importante de c ?",
      idea: "À partir des transformations de Lorentz, la loi de composition colinéaire ajoute un terme au dénominateur qui empêche le résultat de dépasser c.",
      notions: [["Composition galiléenne", "En mécanique classique, les vitesses colinéaires s'additionnent."], ["Transformation de Lorentz", "Relation entre coordonnées d'événements dans deux référentiels inertiels en mouvement relatif."], ["Convention de signe", "Le signe de la vitesse dépend de l'orientation choisie pour l'axe et du sens du mouvement relatif."]],
      relations: [["Composition colinéaire", "w = (u + v)/(1 + uv/c²), avec vitesses signées."], ["Limite classique", "Si |u|, |v| ≪ c, alors w ≈ u + v."]],
      example: "Pour u = v = 0,8c dans la même direction, w = 1,6c/1,64 ≈ 0,976c, inférieur à c.",
      distinctions: ["La dérivation utilise les transformations de Lorentz ; elle ne les dérive pas depuis les postulats d'Einstein.", "Le résultat est présenté pour des mouvements colinéaires.", "Cette préparation est facultative pour un lecteur qui maîtrise déjà Lorentz."],
      takeaways: ["Conserver les conventions de signe jusqu'au résultat.", "Vérifier la limite classique lorsque les vitesses sont petites devant c.", "Ne pas confondre application des transformations et fondement de celles-ci."],
      evidenceStatus: "L'audit juge la dérivation correcte, avec exemple train/quai, conventions de signe et restriction colinéaire. Un socle plus explicite sur les postulats et transformations reste à construire dans le dossier.",
      position: "Préparation recommandée, non obligatoire. À sauter si les transformations de Lorentz sont déjà maîtrisées."
    },
    {
      number: "02", slug: "temps-propre-paradoxe-jumeaux", articleSlug: "temps-propre-paradoxe-jumeaux", title: "Le temps propre : ce que mesure une montre",
      question: "Quelle durée une horloge accumule-t-elle le long de sa propre trajectoire entre deux événements ?",
      idea: "Le temps propre est une grandeur locale associée à une ligne d'univers. En espace-temps plat, sa différentielle s'obtient à partir de l'intervalle de Minkowski ; l'intégrale dépend de la trajectoire suivie.",
      notions: [["Ligne d'univers", "Trajectoire d'un objet dans l'espace-temps."], ["Intervalle de Minkowski", "Quantité invariante entre événements, avec une convention de signature explicitée."], ["Temps propre", "Durée invariante mesurée le long d'une trajectoire temporelle."]],
      relations: [["Temps propre différentiel", "dτ = dt √(1−v²/c²), dans un référentiel inertiel de Minkowski."], ["Durée accumulée", "τ = ∫ √(1−v(t)²/c²) dt."], ["Intervalle", "ds² = c²dt² − dx² − dy² − dz² = c²dτ², pour une trajectoire temporelle et cette signature."]],
      example: "À vitesse constante v = 0,8c pendant 5 ans de temps coordonnée, une horloge embarquée accumule 5√(1−0,8²) = 3 ans.",
      distinctions: ["Le temps propre n'est pas une heure coordonnée attribuée à distance.", "La formule donnée suppose le cadre plat de Minkowski ; en espace-temps courbe, la métrique générale intervient.", "L'audit demande de relier la formule à l'intervalle invariant et de démontrer, sous hypothèses, la maximisation de la durée inertielle."],
      takeaways: ["La montre mesure la durée le long de sa ligne d'univers.", "Les événements de départ et d'arrivée doivent être identifiés.", "Une comparaison rigoureuse exige les trajectoires et le cadre géométrique."],
      evidenceStatus: "L'audit vérifie la formule différentielle, l'intégrale et le résultat 10 ans / 6 ans. Il demande de mieux construire la ligne d'univers, l'intervalle invariant et la démonstration de maximisation en espace-temps de Minkowski.",
      position: "Première étape du parcours essentiel selon l'ordre éditorial réconcilié le 2 décembre 2026."
    },
    {
      number: "03", slug: "simultaneite-relativite-restreinte", articleSlug: "simultaneite-relativite-restreinte", title: "La simultanéité en relativité restreinte",
      question: "Comment deux référentiels inertiels attribuent-ils des dates différentes à un même événement distant ?",
      idea: "La simultanéité est définie par une procédure de synchronisation dans un référentiel. Deux référentiels en mouvement relatif ne découpent pas l'espace-temps en mêmes tranches de temps coordonnée.",
      notions: [["Synchronisation d'Einstein", "Procédure opérationnelle de synchronisation d'horloges à l'aide de signaux lumineux."], ["Temps coordonnée", "Coordonnée temporelle attribuée à un événement dans un référentiel."], ["Relativité de la simultanéité", "Deux événements simultanés dans un référentiel ne le sont généralement pas dans un autre en mouvement relatif."]],
      relations: [["Transformation temporelle", "t′ = γ(t − vx/c²), pour la convention de Lorentz utilisée."], ["Événement du demi-tour", "t = 5 ans, x = 4 années-lumière et c = 1 année-lumière/an."], ["Dates attribuées", "5 − 0,8×4 = 1,8 an à l'aller ; 5 + 0,8×4 = 8,2 ans au retour, avec vitesses signées ±0,8c."]],
      example: "La date terrestre simultanée au demi-tour vaut 1,8 an dans le référentiel d'aller et 8,2 ans dans celui de retour. La différence porte sur les événements terrestres attribués comme simultanés, pas sur un saut de l'horloge.",
      distinctions: ["Une date coordonnée attribuée à distance n'est pas une lecture locale de montre.", "La différence 1,8 → 8,2 ans n'est pas un saut physique de l'horloge terrestre.", "La simultanéité n'est pas l'instant auquel un signal lumineux est reçu."],
      takeaways: ["Annoncer les conventions d'axes et de signe.", "Distinguer événement local, simultanéité et réception d'un signal.", "Le changement de référentiel au demi-tour modifie la tranche de simultanéité pertinente."],
      evidenceStatus: "L'audit confirme la synchronisation opérationnelle et les valeurs 1,8 puis 8,2 ans dans le modèle idéal. Il demande de rendre les conventions de signe immédiatement visibles.",
      position: "Deuxième étape essentielle. Elle explique comment le référentiel du voyageur attribue des dates terrestres différentes avant et après le demi-tour."
    },
    {
      number: "04", slug: "asymetrie-paradoxe-jumeaux", articleSlug: "asymetrie-paradoxe-jumeaux", title: "Le paradoxe des jumeaux : où se trouve l'asymétrie ?",
      question: "Pourquoi les descriptions réciproques pendant les segments inertiels ne conduisent-elles pas à une contradiction au retour ?",
      idea: "Les deux trajectoires ne sont pas globalement équivalentes : le voyageur change de référentiel inertiel au demi-tour. La variation de simultanéité réconcilie les descriptions ; l'accélération n'est pas une pénalité additive qui ralentirait mécaniquement l'horloge.",
      notions: [["Accélération propre", "Accélération mesurée localement par un accéléromètre embarqué."], ["Changement de référentiel", "Passage d'une description inertielle à une autre lors du demi-tour idéalisé."], ["Trajectoire globale", "Histoire complète dans l'espace-temps, et non un seul segment inertiel isolé."]],
      relations: [["Asymétrie", "La trajectoire inertielle et la trajectoire aller-retour du voyageur ne sont pas globalement équivalentes."], ["Temps propre", "La différence finale se calcule en intégrant dτ le long de chaque ligne d'univers entre les mêmes événements."]],
      example: "Sur chaque segment inertiel, chacun peut décrire l'horloge distante comme ralentie selon sa simultanéité. Au demi-tour, le référentiel du voyageur change ; la date terrestre attribuée comme simultanée change elle aussi.",
      distinctions: ["L'accélération propre caractérise la manœuvre, mais n'est pas une pénalité qui s'ajoute au temps propre.", "Un changement de référentiel et une accélération physique ne sont pas identiques.", "La maximisation du temps propre exige Minkowski, les mêmes événements d'extrémité et des trajectoires temporelles admissibles."],
      takeaways: ["Distinguer trajectoire, simultanéité et durée propre.", "Ne pas expliquer le paradoxe par la seule phrase « l'accélération ralentit le temps ».", "S'appuyer sur les étapes précédentes plutôt que répéter leurs calculs."],
      evidenceStatus: "L'audit confirme la distinction entre accélération propre et accélération de coordonnées. Il demande de garder les hypothèses de maximisation attachées à l'énoncé et de renforcer éventuellement le schéma des lignes d'univers.",
      position: "Troisième étape essentielle et résolution qualitative du paradoxe, après la définition du temps propre et l'analyse de la simultanéité."
    },
    {
      number: "05", slug: "signaux-doppler-relativiste", articleSlug: "signaux-doppler-relativiste", title: "Ce que les jumeaux voient : lumière et effet Doppler relativiste",
      question: "Quelles cadences de signaux chaque observateur reçoit-il réellement pendant l'éloignement et le rapprochement ?",
      idea: "Les signaux reçus dépendent de la propagation lumineuse et de l'effet Doppler. Cette description observationnelle complète les temps propres sans s'y substituer.",
      notions: [["Émission", "Événement où un signal est produit."], ["Réception", "Événement où le signal est mesuré par l'observateur."], ["Effet Doppler relativiste", "Modification de la fréquence reçue en raison du mouvement relatif et de la propagation lumineuse."]],
      relations: [["Facteurs colinéaires", "√((1−β)/(1+β)) en éloignement ; √((1+β)/(1−β)) en rapprochement."], ["À β = 0,8", "Facteurs 1/3 et 3."]],
      example: "Pour β = 0,8, le facteur d'éloignement vaut 1/3 et celui de rapprochement vaut 3. Le comptage des tops suit séparément les événements d'émission et de réception.",
      distinctions: ["Ce que l'on reçoit n'est pas ce qui est simultané dans un référentiel.", "Une cadence de tops reçus n'est pas directement le temps propre de l'autre montre.", "Le signal du demi-tour peut être reçu après l'événement de demi-tour lui-même."],
      takeaways: ["Préciser qui émet, qui reçoit et dans quel régime de mouvement.", "Séparer fréquences reçues et durées accumulées.", "Conserver ce chapitre comme point de vue complémentaire."],
      evidenceStatus: "L'audit vérifie les facteurs 1/3 et 3, le comptage des tops et la distinction entre observation et simultanéité. Le chapitre est jugé cohérent et non nécessaire à la démonstration par temps propre.",
      position: "Complément observationnel facultatif ; il répond à « que reçoit-on ? », non à « quelle durée propre mesure chaque montre ? »."
    },
    {
      number: "06", slug: "trois-voyageurs-deux-planetes", articleSlug: "trois-voyageurs-deux-planetes", title: "Trois voyageurs, deux planètes",
      question: "Comment comparer plusieurs trajectoires et plusieurs rencontres sans appliquer une règle simpliste sur l'âge du voyageur ?",
      idea: "La comparaison se fait événement par événement, en calculant le temps propre le long de chaque ligne d'univers. Les rencontres locales et les comparaisons coordonnées à distance restent distinctes.",
      notions: [["Ligne d'univers par morceaux", "Trajectoire composée de segments avec des vitesses ou référentiels différents."], ["Rencontre", "Événement commun où des observateurs peuvent comparer localement leurs horloges."], ["Temps propre cumulé", "Somme ou intégrale des durées propres sur les segments d'une trajectoire."]],
      relations: [["Temps propre par segment", "Δτᵢ = Δtᵢ √(1−vᵢ²/c²) pour un segment inertiel."], ["Trajectoire complète", "τ = Σᵢ Δτᵢ pour les segments successifs entre événements considérés."]],
      example: "Construire un tableau par voyageur : événements de départ et de rencontre, durée coordonnée par segment, vitesse signée, facteur de Lorentz et temps propre accumulé. Comparer les horloges lorsqu'elles se retrouvent au même événement.",
      distinctions: ["Le voyageur n'est pas automatiquement plus jeune dans toute comparaison : trajectoires et événements fixés comptent.", "Une différence calculée entre événements distants n'est pas une comparaison locale de montres.", "Ce scénario généralise le paradoxe standard ; il n'est pas un prérequis."],
      takeaways: ["Définir les événements communs avant de comparer les durées.", "Intégrer le temps propre sur chaque segment.", "Utiliser l'extension comme laboratoire de transfert."],
      evidenceStatus: "L'audit juge le scénario et le tableau des temps propres cohérents ; il souligne l'intérêt de distinguer rencontres locales et calculs à distance.",
      position: "Extension facultative après le parcours essentiel ; généralisation à plusieurs lignes d'univers."
    }
  ]
};
