import type { SeriesRevisionData } from "../types/atelier-series";

export const entropySeries = {
  title: "Entropie : des configurations aux distributions, de la physique aux LLMs",
  question:
    "Que mesure l’entropie dans une théorie de l’information, en physique statistique et dans un modèle de langage — et à quelles conditions ces usages peuvent-ils être rapprochés ?",
  promise:
    "Un parcours de révision en cinq fiches pour comprendre les objets, les distributions, les formules et les limites des analogies, sans réduire l’entropie à une notion vague de désordre.",
  progressionTitle: "De la multiplicité à la température",
  overview: "On part du nombre de configurations compatibles avec un état macroscopique, puis on apprend à mesurer une distribution. La mécanique statistique relie cette distribution à l’énergie et à la température ; le changement d’échelle de description prépare enfin une comparaison rigoureuse avec les distributions de tokens des LLMs.",
  dependencyNote: "Les deux premières entrées sont indépendantes. Les titres et les ancres identifient les idées ; l’ordre de lecture est conservé séparément dans les métadonnées.",
  dependencies: [
    { from: ["configurations-entropie-boltzmann"], to: "probabilites-temperature-entropie-gibbs", relation: "Prépare", description: "Le comptage des micro-états fournit un point d’appui pour décrire une distribution sur les états physiques." },
    { from: ["incertitude-entropie-shannon"], to: "changement-echelle-agregation-information", relation: "Prépare", description: "Les notions de surprise et d’entropie rendent lisibles le conditionnement et l’information mutuelle." },
    { from: ["probabilites-temperature-entropie-gibbs"], to: "changement-echelle-agregation-information", relation: "Contexte", description: "La description statistique physique donne un contexte au passage entre descriptions fines et agrégées." },
    { from: ["incertitude-entropie-shannon", "probabilites-temperature-entropie-gibbs", "changement-echelle-agregation-information"], to: "entropie-physique-llm-temperature", relation: "Convergent", description: "La comparaison finale exige de distinguer objets probabilisés, conventions et interprétations." }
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
      order: 1,
      slug: "configurations-entropie-boltzmann",
      title: "Des configurations à l’entropie de Boltzmann",
      question: "Pourquoi le nombre de configurations microscopiques compatibles avec un même état macroscopique permet-il de définir une entropie ?",
      idea: "Un macro-état regroupe une multiplicité Ω de micro-états. Lorsque ces micro-états sont équiprobables dans le cadre considéré, l’entropie de Boltzmann vaut S = k_B ln Ω : le comptage devient ainsi une mesure logarithmique de la multiplicité, et non l’entropie elle-même.",
      notions: [
        ["Micro-état", "Description microscopique complète retenue pour le modèle."],
        ["Macro-état", "Description macroscopique qui regroupe plusieurs micro-états."],
        ["Multiplicité", "Nombre Ω de micro-états compatibles avec un macro-état donné ; c’est la quantité comptée avant de construire l’entropie de Boltzmann."]
      ],
      relations: [
        ["Multiplicité", "Ω(M) = nombre de micro-états compatibles avec M."],
        ["Entropie de Boltzmann", "S = k_B ln Ω, lorsque les Ω micro-états accessibles sont équiprobables dans le cadre considéré."],
        ["Composition de systèmes indépendants", "Si Ω_AB = Ω_A Ω_B, alors S_AB = k_B ln Ω_AB = S_A + S_B : le logarithme transforme la multiplication des multiplicités en addition des entropies."]
      ],
      example: "Trois objets distinguables répartis entre deux boîtes donnent 2³ = 8 micro-états. Si le macro-état est défini par le nombre n d’objets dans la première boîte, les multiplicités sont Ω(n) = C(3,n) : 1, 3, 3 et 1. Pour n = 1, par exemple, trois micro-états distincts réalisent le même macro-état ; l’entropie de Boltzmann associée vaut alors k_B ln 3 si ces états sont équiprobables.",
      distinctions: [
        "Un macro-état n’est pas un micro-état.",
        "Une multiplicité élevée ne signifie pas simplement un désordre visuel plus grand.",
        "Le comptage dépend des objets distinguables, des contraintes et de la définition des états accessibles."
      ],
      takeaways: [
        "Définir les états accessibles avant de les compter.",
        "Distinguer configuration détaillée et description agrégée.",
        "Le logarithme de la multiplicité conduit à l’entropie de Boltzmann sous hypothèse d’équiprobabilité ; il rend l’entropie additive lorsque les multiplicités de systèmes indépendants se multiplient."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "Cette étape donne un premier sens précis à l’entropie : elle croît avec le nombre de micro-états compatibles, de façon logarithmique. Dès que les états ne sont plus équiprobables, il faut passer à une description probabiliste plus générale."
    },
    {
      order: 2,
      slug: "incertitude-entropie-shannon",
      title: "Quantifier l’incertitude : l’entropie de Shannon",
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
      order: 3,
      slug: "probabilites-temperature-entropie-gibbs",
      title: "De la probabilité à la température : l’entropie de Gibbs",
      question: "Comment l’entropie de Gibbs relie-t-elle la distribution des états, leur énergie et la température ?",
      idea: "Gibbs généralise le comptage à des micro-états de probabilités différentes. Dans l’ensemble canonique à l’équilibre, la température fixe la pondération relative des états d’énergie différente : elle contrôle la concentration de la distribution, sans être une simple mesure du désordre.",
      notions: [
        ["Ensemble statistique", "Description probabiliste d’un ensemble de systèmes ou de réalisations compatibles avec des contraintes macroscopiques."],
        ["Ensemble canonique", "Modèle d’un système en équilibre thermique avec un réservoir, à température T fixée, ainsi que V et N dans le cadre usuel ; les états sont pondérés selon leur énergie."],
        ["Température thermodynamique", "Paramètre qui fixe la distribution canonique via β = 1/(k_B T) ; elle relie l’énergie et l’entropie à l’équilibre."],
        ["Facteur de Boltzmann", "Poids relatif exp(−Eᵢ/(k_B T)) attribué à un état d’énergie Eᵢ, après normalisation par la fonction de partition."],
        ["Grandeur intensive / extensive", "La température est intensive ; l’énergie, le volume, la quantité de matière et l’entropie sont extensifs pour un système homogène dans la limite thermodynamique, lorsque les effets de bord et les interactions non additives sont négligeables."],
        ["Constante de Boltzmann", "Constante k_B qui relie l’échelle énergétique à la température et donne à l’entropie physique son unité J/K."]
      ],
      relations: [
        ["Entropie de Gibbs", "S = −k_B Σᵢ pᵢ ln pᵢ"],
        ["Distribution canonique", "pᵢ = exp(−Eᵢ/(k_B T)) / Z, avec Z = Σᵢ exp(−Eᵢ/(k_B T))"],
        ["Température et entropie", "1/T = (∂S/∂U)ᵥ,ₙ, à l’équilibre"],
        ["Changement d’échelle thermodynamique", "S(λU, λV, λN) ≈ λS(U,V,N) dans la limite thermodynamique ; T reste intensive. Cette extensivité suppose notamment l’additivité et des effets de bord négligeables."],
        ["Exemple canonique à trois niveaux", "Pour E = (0, ε, 2ε), k_B T = ε donne p ≈ (0,665 ; 0,245 ; 0,090) ; k_B T = 2ε donne p ≈ (0,507 ; 0,307 ; 0,186), plus diffuse."],
        ["Cas équiprobable", "Si pᵢ = 1/Ω sur Ω états accessibles, alors S = k_B ln Ω"]
      ],
      example: "Deux systèmes identiques, indépendants et à l’équilibre à la même température peuvent être réunis sans interaction significative entre eux. L’énergie et l’entropie totales doublent, tout comme le volume et la quantité de matière, mais la température reste inchangée : c’est une grandeur intensive. À l’échelle microscopique, la distribution canonique reste pondérée par exp(−Eᵢ/(k_B T)) ; T règle la population relative des états d’énergie différente.",
      distinctions: [
        "Ne pas confondre ensembles microcanonique et canonique : dans ce dernier, le système échange de l’énergie avec un réservoir à température fixée.",
        "La température n’est pas une probabilité : elle paramètre la distribution canonique par l’intermédiaire de β = 1/(k_B T).",
        "La formule de Boltzmann ne s’applique pas comme un simple comptage sans définir les états accessibles et les hypothèses."
      ],
      takeaways: [
        "L’entropie physique statistique porte sur une distribution d’états physiques.",
        "La température intervient dans les poids de Boltzmann ; elle est intensive et vérifie 1/T = (∂S/∂U)ᵥ,ₙ à l’équilibre.",
        "Boltzmann est le cas équiprobable de cette formulation statistique ; le passage à l’échelle thermodynamique distingue grandeurs extensives et intensives."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "C’est ici que l’entropie devient un pont entre microphysique et grandeurs macroscopiques : la température caractérise la sensibilité de l’entropie à l’énergie, tandis que la distribution canonique décrit comment cette température pondère les états. Cela prépare le passage des descriptions microscopiques aux comportements macroscopiques."
    },
    {
      order: 4,
      slug: "changement-echelle-agregation-information",
      title: "Changer d’échelle : agréger les états et l’information",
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
      order: 5,
      slug: "entropie-physique-llm-temperature",
      title: "De la physique aux LLMs : comparer sans confondre",
      question: "Qu’est-ce qui est réellement commun entre Shannon, Boltzmann, Gibbs et l’entropie prédictive d’un LLM ?",
      idea: "En physique, la température paramètre une distribution d’états via les facteurs de Boltzmann. Dans un LLM, la température de sampling divise les logits avant softmax et règle la dispersion de la distribution du prochain token. La parenté est mathématique — contrôler la concentration d’une distribution — mais les objets, les unités et les mécanismes physiques sont différents.",
      notions: [
        ["Entropie informationnelle", "Mesure définie sur une variable aléatoire et sa distribution."],
        ["Entropie thermodynamique/statistique", "Grandeur physique reliée à la description statistique d’un système et exprimée en J/K."],
        ["Température de sampling", "Paramètre de décodage positif τ qui transforme les logits zᵢ en softmax(zᵢ/τ) ; elle règle la dispersion des probabilités, sans être une température thermodynamique."],
        ["Entropie prédictive", "Entropie d’une distribution conditionnelle sur les tokens possibles, pour un contexte et une tokenisation donnés."]
      ],
      relations: [
        ["Shannon", "H(X) = −Σᵢ pᵢ log pᵢ"],
        ["Gibbs physique", "S = −k_B Σᵢ pᵢ ln pᵢ"],
        ["Boltzmann", "S = k_B ln Ω, dans le cas équiprobable pertinent"],
        ["LLM — distribution", "pᵢ(τ) = softmax(zᵢ/τ) ; l’entropie H(X_next|c;τ) dépend du contexte, des logits et de la température de sampling τ."],
        ["Température physique", "pᵢ ∝ exp(−Eᵢ/(k_B T)) dans l’ensemble canonique : la température pondère les états selon leur énergie."],
        ["Exemple LLM à trois logits", "Pour z = (4, 2, 0), τ = 0,5 donne p ≈ (0,9817 ; 0,0180 ; 0,0003), tandis que τ = 2 donne p ≈ (0,6652 ; 0,2447 ; 0,0900), plus diffuse."]
      ],
      example: "Pour trois états physiques d’énergies (0, ε, 2ε), la loi canonique donne p ≈ (0,665 ; 0,245 ; 0,090) lorsque k_B T = ε, puis p ≈ (0,507 ; 0,307 ; 0,186) lorsque k_B T = 2ε : la distribution s’aplatit quand T augmente. Pour trois tokens de logits (4, 2, 0), τ = 0,5 donne p ≈ (0,9817 ; 0,0180 ; 0,0003), contre p ≈ (0,6652 ; 0,2447 ; 0,0900) pour τ = 2. Le parallèle porte sur la concentration d’une distribution ; les logits ne sont pas des énergies physiques et τ n’est pas une température mesurée en kelvins.",
      distinctions: [
        "La température de sampling τ des LLMs est un paramètre algorithmique positif, sans unité thermodynamique ; elle ne se mesure pas en kelvins.",
        "Une entropie prédictive faible ne garantit pas une sortie vraie ; une entropie élevée ne prouve pas que le modèle ignore la réponse.",
        "Perplexité, cross-entropy, entropie d’un token et entropie d’une séquence doivent être définies selon le protocole de mesure."
      ],
      takeaways: [
        "Comparer les objets probabilisés avant de comparer les formules.",
        "La température physique pondère des états selon leur énergie dans un modèle thermodynamique ; la température LLM transforme des logits pour régler le hasard du décodage.",
        "Le passage à l’échelle micro/macro en physique relève notamment de la statistique des grands nombres d’états ; le scaling des modèles LLM relève d’autres lois. La température aide à comparer les distributions, mais n’explique pas à elle seule ces lois de mise à l’échelle."
      ],
      evidenceStatus: "Références primaires, versions et localisateurs précis à consolider avant validation scientifique.",
      position: "La température fournit un point de comparaison particulièrement parlant entre physique statistique et génération de texte : dans les deux cas, elle modifie la concentration d’une distribution. La comparaison s’arrête là où diffèrent les objets et les mécanismes. Les lois de passage à l’échelle des systèmes physiques et des modèles d’IA doivent être étudiées séparément."
    }
  ]
} as const satisfies SeriesRevisionData;
