import type { SeriesRevisionData } from "../types/atelier-series";

export const entropySeries = {
  title: "Entropie : compter, mesurer, changer de description",
  question:
    "Que mesure l’entropie dans une théorie de l’information, en physique statistique et dans un modèle de langage — et à quelles conditions ces usages peuvent-ils être rapprochés ?",
  promise:
    "Un parcours de révision en cinq étapes pour comprendre les objets, les distributions, les formules et les limites des analogies, sans réduire l’entropie à une notion vague de désordre.",
  progressionTitle: "Du comptage à la comparaison",
  overview: "Le parcours commence par les configurations accessibles, introduit ensuite une mesure probabiliste, l’applique aux ensembles physiques, puis examine l’effet d’un changement de description avant de comparer les usages.",
  dependencyNote: "Les étapes 01 et 02 restent des entrées indépendantes. Les ressources externes sont des réemplois ou approfondissements, pas des prérequis.",
  dependencies: [
    { from: ["01"], to: "03", relation: "Prépare", description: "Le comptage des micro-états fournit un point d’appui pour décrire une distribution sur les états physiques." },
    { from: ["02"], to: "04", relation: "Prépare", description: "Les notions de surprise et d’entropie rendent lisibles le conditionnement et l’information mutuelle." },
    { from: ["03"], to: "04", relation: "Contexte", description: "La description statistique physique donne un contexte au passage entre descriptions fines et agrégées." },
    { from: ["02", "03", "04"], to: "05", relation: "Convergent", description: "La comparaison finale exige de distinguer objets probabilisés, conventions et interprétations." }
  ],
  relatedResources: [
    { title: "J05 — Une prédiction incertaine signifie-t-elle que le modèle ne sait pas ?", role: "Application connexe ; ne pas redévelopper l’entropie prédictive de classes.", url: "https://jm-brun.github.io/knowledge-stories/calendar/days/jour-05.html" },
    { title: "J13 — Squelette sur l’impureté des arbres", role: "Référence de conception ; l’application aux arbres reste dans J13.", url: "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/calendar-2026/skeletons/jour-13.md" },
    { title: "LLM Lab — Entropie", role: "Approfondissement des distributions de tokens ; logits, surprisal et décodage restent dans LLM Lab.", url: "https://jm-brun.github.io/llm-lab/fr/entropy.html" }
  ],
  status: "Modélisation provisoire — revue scientifique et éditoriale requise",
  audience:
    "Lecteurs intéressés par les mathématiques, la data science, la physique et l’intelligence artificielle. Probabilités discrètes et logarithmes souhaitables.",
  prerequisites:
    "Savoir manipuler des probabilités discrètes, des sommes et des logarithmes. Les rappels nécessaires sont intégrés aux fiches.",
  steps: [
    {
      number: "01",
      slug: "denombrer-les-configurations",
      title: "Dénombrer les configurations",
      question: "Combien de configurations microscopiques correspondent à une même description macroscopique ?",
      idea: "Un macro-état peut regrouper plusieurs micro-états. Leur nombre — la multiplicité — dépend du système, des contraintes et de la définition du macro-état.",
      notions: [
        ["Micro-état", "Description microscopique complète retenue pour le modèle."],
        ["Macro-état", "Description macroscopique qui regroupe plusieurs micro-états."],
        ["Multiplicité", "Nombre Ω de micro-états compatibles avec un macro-état donné."]
      ],
      relations: [
        ["Multiplicité", "Ω(M) = nombre de micro-états compatibles avec M."],
        ["Cas équiprobable", "Si les Ω micro-états sont équiprobables, chaque micro-état a une probabilité 1/Ω."]
      ],
      example: "Deux objets distinguables, chacun placé dans l’une de deux boîtes, donnent quatre micro-états. Pour le macro-état « un objet dans chaque boîte », deux configurations sont possibles ; pour « les deux dans la même boîte », une configuration par boîte.",
      distinctions: [
        "Un macro-état n’est pas un micro-état.",
        "Une multiplicité élevée ne signifie pas simplement un désordre visuel plus grand.",
        "Le comptage dépend des objets distinguables, des contraintes et de la définition des états accessibles."
      ],
      takeaways: [
        "Définir les états accessibles avant de les compter.",
        "Distinguer configuration détaillée et description agrégée.",
        "La multiplicité prépare l’interprétation statistique de Boltzmann ; elle ne suffit pas à elle seule à décrire toute entropie."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "Point de départ. Le comptage devient insuffisant dès que les possibilités ne sont pas équiprobables : il faut alors une description probabiliste."
    },
    {
      number: "02",
      slug: "mesurer-incertitude",
      title: "Mesurer l’incertitude",
      question: "Comment quantifier l’incertitude associée à une variable aléatoire discrète ?",
      idea: "La surprise d’une issue dépend de sa probabilité ; l’entropie de Shannon est l’espérance de cette surprise sous la distribution considérée.",
      notions: [
        ["Surprise", "Quantité d’information associée à une issue de probabilité p : elle augmente lorsque p diminue."],
        ["Entropie de Shannon", "Moyenne de la surprise pour une variable aléatoire discrète."],
        ["Bit et nat", "Unités dépendant de la base du logarithme : base 2 pour les bits, base e pour les nats."]
      ],
      relations: [
        ["Surprise", "I(x) = −log₂ p(x)  (en bits)"],
        ["Entropie", "H(X) = −Σₓ p(x) log₂ p(x)"],
        ["Variable déterministe", "Si une issue a probabilité 1, alors H(X) = 0."]
      ],
      example: "Pour une pièce équilibrée, H(X) = 1 bit. Pour une pièce donnant pile avec probabilité 0,75 et face avec probabilité 0,25, H(X) ≈ 0,811 bit. La distribution équilibrée est plus incertaine avant l’observation.",
      distinctions: [
        "La surprise d’une issue n’est pas l’entropie moyenne de la variable.",
        "L’entropie dépend de la distribution et de la variable décrite, pas de l’utilité pratique de l’information.",
        "L’impureté d’un nœud d’arbre de décision est une application de cette mesure, pas une nouvelle entropie."
      ],
      takeaways: [
        "L’entropie est une espérance, pas une propriété d’une issue isolée.",
        "Préciser la base du logarithme et l’unité.",
        "Une entropie élevée indique une distribution plus diffuse, pas automatiquement une meilleure information."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "La mesure probabiliste fournit le langage nécessaire pour passer du simple comptage à une distribution sur les états d’un système."
    },
    {
      number: "03",
      slug: "ensembles-statistiques",
      title: "Décrire un ensemble statistique",
      question: "Comment attribuer une entropie à une distribution de probabilité sur les états d’un système physique ?",
      idea: "L’entropie statistique de Gibbs dépend de la distribution sur les micro-états. La formule de Boltzmann est retrouvée lorsque les états accessibles considérés sont équiprobables.",
      notions: [
        ["Ensemble statistique", "Description probabiliste d’un ensemble de systèmes ou de réalisations compatibles avec des contraintes macroscopiques."],
        ["Distribution de Gibbs", "Distribution de probabilité sur les états retenus, définie dans le cadre du modèle et de ses contraintes."],
        ["Constante de Boltzmann", "Facteur k_B qui donne à l’entropie physique son unité J/K."]
      ],
      relations: [
        ["Entropie de Gibbs", "S = −k_B Σᵢ pᵢ ln pᵢ"],
        ["Cas équiprobable", "Si pᵢ = 1/Ω sur Ω états accessibles, alors S = k_B ln Ω"],
      ],
      example: "Pour Ω états équiprobables, remplacer chaque pᵢ par 1/Ω dans la formule de Gibbs donne S = −k_B Ω(1/Ω)ln(1/Ω) = k_B ln Ω.",
      distinctions: [
        "Ne pas confondre l’ensemble microcanonique, canonique et les autres ensembles.",
        "La forme mathématique ne dispense pas de préciser les contraintes et la distribution.",
        "La formule de Boltzmann ne s’applique pas comme un simple comptage sans définir les états accessibles et les hypothèses."
      ],
      takeaways: [
        "L’entropie physique statistique porte sur une distribution d’états physiques.",
        "Le facteur k_B fixe l’échelle et l’unité physique.",
        "Boltzmann est le cas équiprobable de cette formulation statistique."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "Cette étape établit le pont formel entre multiplicité et entropie statistique. Elle ne prétend pas, à elle seule, démontrer le deuxième principe de la thermodynamique."
    },
    {
      number: "04",
      slug: "changer-de-description",
      title: "Changer de description",
      question: "Que devient l’information lorsqu’on conditionne, marginalise ou regroupe des états ?",
      idea: "Une description moins détaillée peut rendre certaines distinctions invisibles. L’entropie conditionnelle et l’information mutuelle quantifient des aspects complémentaires de cette dépendance.",
      notions: [
        ["Entropie conditionnelle", "Incertitude moyenne sur Y lorsque X est connu."],
        ["Information mutuelle", "Quantité d’information partagée par deux variables aléatoires."],
        ["Marginalisation", "Opération qui élimine une variable en sommant la loi jointe sur ses valeurs possibles."],
        ["Coarse-graining", "Regroupement de micro-états en catégories plus grossières."]
      ],
      relations: [
        ["Règle de chaîne", "H(X,Y) = H(X) + H(Y|X)"],
        ["Information mutuelle", "I(X;Y) = H(Y) − H(Y|X)"],
        ["Agrégation déterministe", "Si Y = f(X), alors H(Y) ≤ H(X)."]
      ],
      example: "Si X décrit précisément la face d’un dé à six faces et Y indique seulement pair ou impair, la variable Y conserve une partie de la distinction portée par X, mais ne permet plus de retrouver la face exacte.",
      distinctions: [
        "Perte d’information descriptive et dissipation physique ne sont pas synonymes.",
        "La marginalisation et le coarse-graining sont des opérations mathématiques dont l’interprétation dépend du modèle.",
        "L’information mutuelle est symétrique : I(X;Y) = I(Y;X)."
      ],
      takeaways: [
        "Toujours préciser quelles variables sont observées et lesquelles sont masquées.",
        "Une agrégation déterministe ne peut pas augmenter l’entropie de la variable agrégée au sens de Shannon.",
        "Une perte de résolution descriptive ne prouve pas une transformation physique."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "Cette étape explicite le rôle du niveau de description. Elle prépare la comparaison entre distributions physiques et distributions prédictives de tokens."
    },
    {
      number: "05",
      slug: "comparer-les-entropies",
      title: "Comparer sans confondre",
      question: "Qu’est-ce qui est réellement commun entre Shannon, Boltzmann, Gibbs et l’entropie prédictive d’un LLM ?",
      idea: "Des expressions mathématiques proches peuvent s’appliquer à des objets différents. Une comparaison rigoureuse précise la variable, la distribution, les contraintes, les unités et l’interprétation.",
      notions: [
        ["Entropie informationnelle", "Mesure définie sur une variable aléatoire et sa distribution."],
        ["Entropie thermodynamique/statistique", "Grandeur physique reliée à la description statistique d’un système et exprimée en J/K."],
        ["Entropie prédictive", "Entropie d’une distribution conditionnelle sur les tokens possibles, pour un contexte et une tokenisation donnés."]
      ],
      relations: [
        ["Shannon", "H(X) = −Σᵢ pᵢ log pᵢ"],
        ["Gibbs physique", "S = −k_B Σᵢ pᵢ ln pᵢ"],
        ["Boltzmann", "S = k_B ln Ω, dans le cas équiprobable pertinent"],
        ["LLM", "H(T|c) = −Σₜ p(t|c) log p(t|c), pour le prochain token T et le contexte c."]
      ],
      example: "Une distribution uniforme sur quatre tokens a une entropie de 2 bits. Cette valeur décrit l’incertitude de la distribution du prochain token ; elle ne mesure ni une température physique, ni la vérité, ni la qualité de la réponse.",
      distinctions: [
        "Bits/nats et joules par kelvin ne sont pas des unités interchangeables.",
        "Une entropie prédictive faible ne garantit pas une sortie vraie ; une entropie élevée ne prouve pas que le modèle ignore la réponse.",
        "Perplexité, cross-entropy, entropie d’un token et entropie d’une séquence doivent être définies selon le protocole de mesure."
      ],
      takeaways: [
        "Comparer les objets probabilisés avant de comparer les formules.",
        "Une identité algébrique ne démontre pas une équivalence physique.",
        "L’entropie est un outil précis, pas une explication universelle du désordre, de la complexité ou de l’intelligence."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "Conclusion du parcours essentiel. Les approfondissements — entropie quantique, hors équilibre, systèmes vivants et complexité — demandent des cadres et des sources spécifiques."
    }
  ]
} as const satisfies SeriesRevisionData;
