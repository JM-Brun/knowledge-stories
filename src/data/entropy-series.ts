import type { SeriesRevisionData } from "../types/atelier-series";

export const entropySeries = {
  title: "Entropie : des configurations aux distributions, de la physique aux LLMs",
  question:
    "Que mesure l’entropie dans une théorie de l’information, en physique statistique et dans un modèle de langage — et à quelles conditions ces usages peuvent-ils être rapprochés ?",
  promise:
    "Un parcours de révision en cinq fiches pour comprendre les objets, les distributions, les formules et les limites des analogies, sans réduire l’entropie à une notion vague de désordre.",
  progressionTitle: "Deux entrées, trois mises en relation",
  overview:
    "Boltzmann et Shannon constituent deux entrées complémentaires, non une chaîne historique ou logique. Gibbs relie ensuite une distribution aux contraintes physiques et à la température ; l’agrégation rend mesurables les distinctions perdues lors d’un changement de description ; la dernière fiche compare les formes mathématiques sans assimiler les objets ni les mécanismes.",
  dependencyNote:
    "Les fiches Boltzmann et Shannon sont deux portes d’entrée indépendantes. Les liens indiquent des dépendances pédagogiques ; ils ne représentent pas des relations scientifiques canoniques.",
  dependencies: [
    {
      from: ["configurations-entropie-boltzmann"],
      to: "probabilites-temperature-entropie-gibbs",
      relation: "Prépare",
      description:
        "Le cas équiprobable relie multiplicité et entropie d’une distribution ; l’ensemble canonique introduit ensuite des probabilités non uniformes."
    },
    {
      from: ["incertitude-entropie-shannon"],
      to: "changement-echelle-agregation-information",
      relation: "Prépare",
      description:
        "La surprise et l’entropie rendent lisibles le conditionnement, la marginalisation et l’information mutuelle."
    },
    {
      from: ["probabilites-temperature-entropie-gibbs"],
      to: "changement-echelle-agregation-information",
      relation: "Contexte",
      description:
        "La description statistique physique donne un contexte au passage entre descriptions fines et agrégées, sans assimiler ce passage à une dissipation."
    },
    {
      from: [
        "configurations-entropie-boltzmann",
        "incertitude-entropie-shannon",
        "probabilites-temperature-entropie-gibbs",
        "changement-echelle-agregation-information"
      ],
      to: "entropie-physique-llm-temperature",
      relation: "Convergent",
      description:
        "La comparaison finale confronte objets probabilisés, distributions, conventions, unités et interprétations."
    }
  ],
  relatedResources: [
    {
      title: "David Tong — Statistical Physics",
      role: "Référence de contrôle pour Boltzmann, température, ensemble canonique et entropie de Gibbs (§§1.2.1–1.2.2, 1.3.1–1.3.3).",
      url: "https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html"
    },
    {
      title: "Jonathan Bain — Notes on Entropy",
      role: "Exposé secondaire sur Boltzmann, Gibbs, Shannon et le coarse-graining (§§2.1–3).",
      url: "https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf"
    },
    {
      title: "MIT OpenCourseWare — Information and Entropy",
      role: "Probabilités, communications, inférence et maximum d’entropie (chap. 1, 5, 6, 8 et 9).",
      url: "https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/"
    },
    {
      title: "Sigrist — Statistical Physics (ETH Zürich)",
      role: "Contrôle complémentaire des ensembles canoniques et des fluctuations (§§2.3, 2.5).",
      url: "https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf"
    },
    {
      title: "J05 — Une prédiction incertaine signifie-t-elle que le modèle ne sait pas ?",
      role: "Application connexe ; ne pas redévelopper l’entropie prédictive de classes et l’information mutuelle entre modèle et prédiction.",
      url: "https://jm-brun.github.io/knowledge-stories/calendar/days/jour-05.html"
    },
    {
      title: "J13 — Squelette sur l’impureté des arbres",
      role: "Référence de conception ; l’application aux arbres reste dans J13.",
      url: "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/calendar-2026/skeletons/jour-13.md"
    },
    {
      title: "LLM Lab — Probabilités de sortie",
      role: "Définition de la distribution conditionnelle issue des logits et distinction entre probabilité, calibration et vérité.",
      url: "https://jm-brun.github.io/llm-lab/fr/probabilites.html"
    },
    {
      title: "LLM Lab — Entropie prédictive",
      role: "Entropie de la distribution de tokens conditionnelle au contexte.",
      url: "https://jm-brun.github.io/llm-lab/fr/entropy.html"
    },
    {
      title: "LLM Lab — Température de décodage",
      role: "Exemple à quatre tokens réutilisé dans la fiche finale ; les détails de sampling restent dans LLM Lab.",
      url: "https://jm-brun.github.io/llm-lab/fr/decoding-strategies.html#temperature"
    }
  ],
  status:
    "Revue scientifique ciblée achevée ; validation pédagogique et éditoriale globale encore requise",
  audience:
    "Lecteurs intéressés par les mathématiques, la data science, la physique et l’intelligence artificielle.",
  prerequisites:
    "Probabilités discrètes, sommes et logarithmes. Les rappels nécessaires sont intégrés aux fiches ; Boltzmann et Shannon restent deux entrées indépendantes.",
  steps: [
    {
      order: 1,
      slug: "configurations-entropie-boltzmann",
      title: "Des configurations à l’entropie de Boltzmann",
      question:
        "Pourquoi un même macro-état peut-il correspondre à plusieurs configurations microscopiques ?",
      idea:
        "Un macro-état regroupe une multiplicité Ω de micro-états. Cette multiplicité est un cardinal, pas encore une probabilité. Si les micro-états accessibles sont équiprobables, la probabilité du macro-état est proportionnelle à Ω et l’entropie de Boltzmann vaut S = k_B ln Ω.",
      notions: [
        ["Micro-état", "Description microscopique complète retenue pour le modèle."],
        ["Macro-état", "Description macroscopique qui regroupe plusieurs micro-états."],
        ["Multiplicité", "Nombre Ω(M) de micro-états compatibles avec un macro-état M ; ce nombre est compté avant de construire l’entropie."]
      ],
      relations: [
        ["Multiplicité", "Pour quatre objets distinguables répartis entre deux compartiments, Ω(k) = C(4,k) = (1, 4, 6, 4, 1)."],
        ["Du comptage à la probabilité", "La probabilité d’un événement A s’obtient en sommant les probabilités des micro-états compatibles : P(A) = Σ_{mᵢ∈A} pᵢ ; sous équiprobabilité de N micro-états, elle se réduit à P(A) = Ω(A)/N."],
        ["Probabilité du macro-état", "Si les 16 micro-états sont équiprobables, P(k) = Ω(k)/16 = (1/16, 1/4, 3/8, 1/4, 1/16)."],
        ["Entropie de Boltzmann", "S = k_B ln Ω, sous l’hypothèse d’équiprobabilité des micro-états accessibles."],
        ["Composition", "La factorisation exacte Ω_AB = Ω_A Ω_B vaut pour deux systèmes non-interagissants dont les énergies individuelles sont fixées ; si le couplage est négligeable dans le modèle retenu, elle peut être approchée. Sous les hypothèses équiprobables correspondantes, le logarithme transforme ce produit en somme. Avec échange d’énergie, le comptage porte sur les partages d’énergie et relève d’un autre calcul."],
        ["Pourquoi le logarithme", "Exiger que la mesure s’additionne pour des compositions indépendantes (f(xy) = f(x) + f(y)) conduit, sous une hypothèse de régularité, à la famille logarithmique ; sans cette hypothèse, l’unicité n’est pas garantie."]
      ],
      example:
        "Quatre objets distinguables peuvent chacun se trouver dans l’un de deux compartiments : il existe 2⁴ = 16 micro-états. Le macro-état « k objets dans A » a pour multiplicité Ω(k) = C(4,k), soit 1, 4, 6, 4 et 1. Sous équiprobabilité des 16 micro-états, les probabilités des cinq macro-états sont 1/16, 1/4, 3/8, 1/4 et 1/16.",
      distinctions: [
        "Un macro-état n’est pas un micro-état.",
        "La multiplicité n’est pas une probabilité ; l’équiprobabilité est l’hypothèse qui relie les deux.",
        "Le comptage dépend des objets distinguables, des contraintes et de la définition des états accessibles.",
        "La multiplicité dépend du partitionnement retenu pour définir le macro-état : regrouper autrement les micro-états change Ω ; ce choix de description prépare la fiche sur l’agrégation.",
        "Une multiplicité élevée ne signifie pas simplement un désordre visuel plus grand."
      ],
      takeaways: [
        "Définir les états accessibles avant de les compter.",
        "Distinguer configuration détaillée et description agrégée.",
        "Le logarithme de la multiplicité conduit à l’entropie de Boltzmann sous hypothèse d’équiprobabilité."
      ],
      evidenceStatus:
        "Revue ciblée terminée avec les sources secondaires Tong, §1.2.1, et Bain, §2.1. Le comptage et l’hypothèse d’équiprobabilité sont vérifiés ; la figure reste à produire et la validation globale reste requise.",
      position:
        "Cette étape donne un premier sens précis à l’entropie par le comptage. Shannon constitue une entrée complémentaire : au lieu de compter des configurations, on part directement d’une distribution de probabilités."
    },
    {
      order: 2,
      slug: "incertitude-entropie-shannon",
      title: "Quantifier l’incertitude : l’entropie de Shannon",
      question:
        "Comment résumer l’incertitude associée à une distribution de probabilités ?",
      idea:
        "La surprise d’une issue dépend de sa probabilité ; l’entropie de Shannon est l’espérance de cette surprise sous la distribution considérée.",
      notions: [
        ["Surprise", "Quantité d’information associée à une issue de probabilité p : I(x) = −log₂ p(x) augmente lorsque p diminue, car log p croît avec p."],
        ["Entropie de Shannon", "Espérance de la surprise pour une variable aléatoire discrète."],
        ["Bit et nat", "Unités dépendant de la base du logarithme : base 2 pour les bits, base e pour les nats."]
      ],
      relations: [
        ["Surprise", "I(x) = −log₂ p(x), en bits."],
        ["Entropie", "H(X) = −Σₓ p(x) log₂ p(x), en bits."],
        ["Pourquoi le logarithme", "Pour des événements indépendants, p(x,y) = p(x)·p(y) et I(x,y) = I(x) + I(y) ; cette additivité ne se généralise pas aux événements dépendants."],
        ["Maximum uniforme (conséquence)", "Sur un support fini de taille n, H(X) ≤ log₂ n, avec égalité pour la loi uniforme."],
        ["Conséquence — divergence KL", "D_KL(p || u) = log₂ n − H(X) ≥ 0 ; outil de preuve introduit après la définition, pas un préalable."],
        ["Variable déterministe", "Si une issue a probabilité 1, alors H(X) = 0."],
        ["Probabilités nulles", "Dans la somme d’entropie, la convention 0·log 0 = 0 correspond à la limite p·log p → 0 quand p → 0⁺ ; à distinguer de la surprise −log 0 = +∞ : une issue de probabilité nulle ne se réalise pas sous le modèle."],
        ["Codage (capsule facultative)", "L’entropie borne la longueur moyenne de codes optimaux dans des cadres précis (Cover & Thomas, 2ᵉ éd., §§5.2–5.5, pp. 107–117) ; les preuves détaillées restent hors périmètre de la fiche."]
      ],
      example:
        "Pour une pièce équilibrée, p = (0,5 ; 0,5) et H = 1 bit. Pour une pièce biaisée, p = (0,8 ; 0,2) donne H ≈ 0,722 bit, somme des contributions : 0,8 × 0,322 ≈ 0,258 bit pour l’issue probable, 0,2 × 2,322 ≈ 0,464 bit pour l’issue rare, dont la surprise vaut ≈ 2,322 bits. Dans le cas déterministe p = (1 ; 0), H = 0.",
      distinctions: [
        "La surprise d’une issue n’est pas l’entropie moyenne de la variable.",
        "L’entropie dépend de la distribution et de la variable décrite, pas de l’utilité pratique de l’information.",
        "Une entropie élevée indique une distribution plus diffuse ; elle ne garantit ni vérité, ni utilité, ni qualité."
      ],
      takeaways: [
        "L’entropie est une espérance, pas une propriété d’une issue isolée.",
        "Préciser la base du logarithme et l’unité.",
        "Pour un support fini fixé, la loi uniforme maximise l’entropie."
      ],
      evidenceStatus:
        "Définitions, calculs, maximum uniforme par divergence KL et conversion bits/nats contrôlés. Références secondaires : MIT OCW, chap. 1, 5 et 6 ; Bain, §3 ; Cover & Thomas, 2ᵉ éd., §§5.2–5.5 pour la capsule de codage. La figure et la durée réelle restent à valider.",
      position:
        "Shannon fournit le langage probabiliste nécessaire pour étudier les distributions. Gibbs applique une forme statistique apparentée à des états physiques soumis à des contraintes thermodynamiques."
    },
    {
      order: 3,
      slug: "probabilites-temperature-entropie-gibbs",
      title: "De la probabilité à la température : l’entropie de Gibbs",
      question:
        "Comment l’entropie de Gibbs relie-t-elle la distribution des états, leur énergie et la température ?",
      idea:
        "Gibbs décrit une distribution sur des états physiques qui ne sont pas nécessairement équiprobables. Dans l’ensemble canonique à l’équilibre, la température fixe la pondération relative des états d’énergie différente. Le maximum d’entropie sous contrainte d’énergie moyenne fournit une justification inférentielle distincte de la dérivation par réservoir.",
      notions: [
        ["Ensemble statistique", "Description probabiliste d’un système à partir des états compatibles avec les contraintes retenues."],
        ["Ensemble microcanonique", "Énergie E, volume V et nombre de particules N fixés ; les micro-états compatibles sont équiprobables."],
        ["Ensemble canonique", "Température T, volume V et nombre de particules N fixés ; l’énergie fluctue par échange avec un grand réservoir thermique."],
        ["Entropie de Gibbs", "Entropie statistique d’une distribution discrète normalisée sur des états physiques."],
        ["Température thermodynamique", "À l’équilibre, 1/T = (∂S/∂U) à volume et nombre de particules fixés ; dans l’ensemble canonique, β = 1/(k_B T)."],
        ["Maximum d’entropie", "Principe d’inférence qui maximise l’entropie sous contraintes, notamment une énergie moyenne fixée."]
      ],
      relations: [
        ["Entropie de Gibbs", "S_G[p] = −k_B Σᵢ pᵢ ln pᵢ, avec le logarithme naturel. C’est l’entropie statistique de la distribution ; dans le cadre canonique à l’équilibre considéré ici, elle correspond à l’entropie thermodynamique S_th, en J/K. Ne pas étendre cette identification à une distribution arbitraire."],
        ["Pont avec Shannon", "Pour la même distribution discrète normalisée, S_G[p] = k_B·H_nat(P) ; la parenté est formelle, l’interprétation dépend du cadre."],
        ["Distribution canonique", "pᵢ = exp(−Eᵢ/(k_B T))/Z, avec Z = Σᵢ exp(−Eᵢ/(k_B T))."],
        ["Température et entropie", "1/T = (∂S/∂U)_{V,N}, à l’équilibre."],
        ["Cas équiprobable", "Si pᵢ = 1/Ω sur Ω états, alors S_G[p] = k_B ln Ω = S_B : on retrouve Boltzmann."],
        ["Additivité probabiliste", "Pour deux variables indépendantes, H(X,Y) = H(X) + H(Y) ; sans indépendance, la correction est l’information mutuelle (fiche Agrégation). À ne pas confondre avec l’extensivité thermodynamique (Tong, §1.4.3)."],
        ["Maximum d’entropie", "Sous normalisation et contrainte d’énergie moyenne, maximiser −Σᵢ pᵢ ln pᵢ conduit à pᵢ ∝ exp(−λEᵢ). L’identification λ = 1/(k_B T) demande une interprétation thermodynamique de la contrainte."]
      ],
      example:
        "Considérons deux niveaux non dégénérés E₀ = 0 et E₁ = ε. La probabilité du niveau excité est p₁(T) = 1/(1 + exp(ε/(k_B T))). Pour T₀ = ε/k_B, p₁ ≈ 0,269 ; à 2T₀, p₁ ≈ 0,378. Le niveau excité devient plus probable quand T augmente, dans ce modèle canonique à deux niveaux.",
      distinctions: [
        "Ne pas confondre ensemble microcanonique et ensemble canonique : dans ce dernier, le système échange de l’énergie avec un réservoir.",
        "La dérivation par réservoir est une justification physique d’équilibre ; MaxEnt est un principe d’inférence sous contraintes.",
        "Les deux routes peuvent conduire à la même famille exponentielle sans avoir les mêmes prémisses.",
        "La formule ne démontre ni dynamique, ni irréversibilité, ni deuxième principe."
      ],
      takeaways: [
        "L’entropie de Gibbs porte sur une distribution d’états physiques.",
        "La température intervient dans les poids de Boltzmann de l’ensemble canonique.",
        "Boltzmann est le cas équiprobable de cette formulation statistique."
      ],
      evidenceStatus:
        "Formules, hypothèses du réservoir, distinction réservoir/MaxEnt et exemple à deux niveaux contrôlés avec Tong, §§1.2.2 et 1.3.1–1.3.3, Bain §2.2 et MIT OCW, chap. 8–9. La figure et la validation globale restent à faire.",
      position:
        "Après avoir défini une distribution sur des états physiques, on peut demander ce qui est conservé ou perdu lorsqu’on change le niveau de description. La fiche suivante traite ce problème avec une loi jointe explicite."
    },
    {
      order: 4,
      slug: "changement-echelle-agregation-information",
      title: "Changer d’échelle : agréger les états et l’information",
      question:
        "Que perd-on ou conserve-t-on lorsqu’on passe d’une description détaillée à une description agrégée ?",
      idea:
        "Marginalisation, conditionnement et information mutuelle décrivent des aspects différents d’une loi jointe. Une projection déterministe peut supprimer des distinctions descriptives ; cela ne signifie pas qu’une dissipation physique a eu lieu.",
      notions: [
        ["Entropie conditionnelle", "Incertitude moyenne sur X lorsque Y est connu."],
        ["Information mutuelle", "Quantité d’information partagée par deux variables aléatoires ; elle mesure une dépendance statistique, pas une causalité."],
        ["Marginalisation", "Opération qui élimine une variable en sommant la loi jointe sur ses valeurs possibles."],
        ["Coarse-graining", "Regroupement d’états fins en catégories plus grossières."],
        ["Projection déterministe", "Construction d’une variable à partir d’une autre, en fusionnant éventuellement des distinctions ; opération de description, pas un processus physique."]
      ],
      relations: [
        ["Règle de chaîne", "H(X,Y) = H(Y) + H(X|Y)."],
        ["Information mutuelle", "I(X;Y) = H(X) − H(X|Y) = D_KL(P_XY || P_X P_Y) ≥ 0, en bits si log₂ est utilisé."],
        ["Projection déterministe", "Si W = (X,Y) et que seule Y est conservée, H(W) = H(Y) + H(W|Y) ; H(W|Y) est l’incertitude conditionnelle moyenne résiduelle sur l’état fin W sachant Y."]
      ],
      example:
        "Prenons P(0,0)=P(1,1)=0,4 et P(0,1)=P(1,0)=0,1. Les marginales de X et Y sont uniformes : H(X)=H(Y)=1 bit. On obtient H(X|Y)≈0,722 bit, I(X;Y)≈0,278 bit et H(X,Y)≈1,722 bits. Si l’état fin W=(X,Y) est projeté sur Y, les distinctions portées par X ne sont plus récupérables à partir de la seule variable Y.",
      distinctions: [
        "L’information mutuelle mesure une dépendance statistique, pas une relation causale.",
        "Conditionnement et intervention ne sont pas synonymes.",
        "Marginalisation, conditionnement, projection déterministe et coarse-graining sont des opérations distinctes, pas des variantes d’une même transformation.",
        "La perte descriptive et la dissipation physique ne sont pas synonymes.",
        "Le coarse-graining physique et la projection probabiliste sont rapprochés avec précaution, pas identifiés."
      ],
      takeaways: [
        "Toujours préciser quelles variables sont observées et lesquelles sont masquées.",
        "La règle de chaîne décompose l’entropie jointe : H(X,Y) = H(Y) + H(X|Y).",
        "Une perte de résolution descriptive ne prouve pas une transformation physique."
      ],
      evidenceStatus:
        "Table jointe, marginales, entropies conditionnelles, information mutuelle et projection vérifiées par calcul. MIT OCW, chap. 5–6 ; rapprochement physique limité à Bain §2.2. Figure et validation globale restantes.",
      position:
        "Cette étape montre comment les mesures dépendent du niveau de description. La comparaison finale peut maintenant confronter une distribution physique à une distribution prédictive de tokens, sans confondre leurs objets."
    },
    {
      order: 5,
      slug: "entropie-physique-llm-temperature",
      title: "De la physique aux LLMs : comparer sans confondre",
      question:
        "Qu’est-ce qui est réellement commun entre Shannon, Boltzmann, Gibbs et l’entropie prédictive d’un LLM ?",
      idea:
        "Les distributions canoniques et les distributions de tokens peuvent partager une forme softmax après mise à l’échelle de scores. Les objets, les scores, les unités et les mécanismes restent différents : une ressemblance mathématique ne crée pas une identité physique.",
      notions: [
        ["Entropie informationnelle", "Mesure définie sur une variable aléatoire et sa distribution."],
        ["Entropie thermodynamique (S_th)", "Grandeur physique reliée à la description statistique d’un système, exprimée en J/K ; distincte de l’entropie informationnelle par son objet et ses unités."],
        ["Température de sampling", "Paramètre algorithmique positif τ qui divise les logits avant softmax ; il règle la concentration de la distribution sans unité thermodynamique."],
        ["Entropie prédictive", "Entropie d’une distribution conditionnelle sur les tokens possibles, pour un contexte et une tokenisation donnés."]
      ],
      relations: [
        ["Shannon", "H(X) = −Σᵢ pᵢ log pᵢ."],
        ["Gibbs physique", "S_G[p] = −k_B Σᵢ pᵢ ln pᵢ ; dans le cadre canonique à l’équilibre considéré ici, elle correspond à S_th. Cette correspondance ne vaut pas pour une distribution arbitraire."],
        ["Boltzmann", "S_B = k_B ln Ω dans le cas équiprobable pertinent."],
        ["Physique", "pᵢ = softmax(−E/(k_B T))ᵢ dans l’ensemble canonique."],
        ["LLM", "pᵢ = softmax(z/τ)ᵢ ; l’entropie prédictive dépend du contexte, des logits, du tokenizer et de τ."],
        ["Entropie prédictive", "H(X_next|c) = −Σₜ p(t|c) log p(t|c), pour un préfixe c et une tokenisation donnés."]
      ],
      example:
        "Côté physique, le système canonique non dégénéré à deux niveaux donne p₁≈0,269 à T₀=ε/k_B et p₁≈0,378 à 2T₀. Côté LLM, LLM Lab réutilise quatre logits z=(ln 6, ln 2, 0, 0), qui donnent p=(0,6 ; 0,2 ; 0,1 ; 0,1) à τ=1 ; le même exemple donne environ (0,857 ; 0,095 ; 0,024 ; 0,024) à τ=0,5 et (0,418 ; 0,241 ; 0,171 ; 0,171) à τ=2. Il s’agit du même exemple de décodage que dans LLM Lab, pas d’un nouveau modèle physique.",
      distinctions: [
        "Les logits ne sont pas des énergies physiques.",
        "La température de sampling τ n’est pas k_B T et ne se mesure pas en kelvins.",
        "Une entropie prédictive faible ne garantit pas une sortie vraie ; une entropie élevée ne prouve pas que le modèle ignore la réponse.",
        "La forme softmax commune ne prouve pas une équivalence ontologique ou opérationnelle."
      ],
      takeaways: [
        "Comparer les objets probabilisés avant de comparer les formules.",
        "La température physique pondère des états selon leur énergie ; τ redimensionne les logits pour le décodage.",
        "Les détails techniques des logits, de la softmax, de la NLL, de la perplexité et du décodage restent dans LLM Lab."
      ],
      evidenceStatus:
        "Pages LLM Lab FR/EN sur les probabilités de sortie, l’entropie prédictive et la température de décodage vérifiées dans le dépôt et sur le site publié. Tong §1.3.1 pour la distribution canonique. Figure et validation globale restantes.",
      position:
        "La température est un fil conducteur utile parce qu’elle modifie la concentration d’une distribution dans les deux cadres. La comparaison s’arrête là où diffèrent les objets, les unités et les mécanismes."
    }
  ]
} as const satisfies SeriesRevisionData;
