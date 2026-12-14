import type { SeriesRevisionData } from "../types/atelier-series";

export const karatsubaSeries: SeriesRevisionData = {
  title: "Multiplier plus vite : de Karatsuba aux algorithmes rapides",
  question: "Comment réduire le nombre d'opérations d'une multiplication, analyser le gain, puis comprendre les méthodes qui repoussent les limites ?",
  promise: "Cinq étapes, du mécanisme de Karatsuba à la frontière théorique de la multiplication entière. Le dernier volet est une destination avancée, facultative et datée.",
  progressionTitle: "Réduire les produits, puis changer de méthode",
  overview: "On part d'une identité qui remplace quatre produits récursifs par trois. On en analyse le coût, avant de passer à l'évaluation-interpolation, à la convolution par FFT et aux résultats asymptotiques récents.",
  status: "Parcours audité le 25 novembre 2026 ; quelques précisions éditoriales restent ouvertes. L'état de l'art et les statuts de preuve de la dernière étape doivent être revalidés à chaque mise à jour",
  audience: "Lecteurs à l'aise avec l'arithmétique, l'algèbre élémentaire, les polynômes et les raisonnements de complexité. Le parcours va d'une explication accessible à un approfondissement spécialisé.",
  prerequisites: "Multiplication en base positionnelle, division euclidienne, notation asymptotique et récurrences simples. Interpolation, convolution et transformée de Fourier sont introduites au moment où elles deviennent nécessaires.",
  dependencies: [
    { from: ["01"], to: "02", relation: "Permet l'analyse", description: "La décomposition en trois produits fournit la récurrence dont on étudie le coût." },
    { from: ["02"], to: "03", relation: "Ouvre une généralisation", description: "L'analyse du compromis entre nombre de produits et travail linéaire prépare les méthodes d'évaluation-interpolation." },
    { from: ["03"], to: "04", relation: "Change d'échelle", description: "Toom–Cook transforme les blocs en valeurs de polynômes ; la FFT accélère ensuite la convolution à grande taille." },
    { from: ["04"], to: "05", relation: "Conduit à la frontière", description: "La convolution rapide mène aux algorithmes quasi-linéaires et aux questions de modèles, de bornes et de preuves." }
  ],
  dependencyNote: "Le guide général sur les arbres de récursion reste un complément méthodologique hors série. L'étape 05 est facultative : elle suppose davantage de maturité mathématique et doit être relue avec des sources datées.",

  synthesisCheck: {
    question: "Vous devez choisir une méthode pour trois tâches : (a) multiplier deux entiers découpés en blocs en réduisant le nombre de produits récursifs ; (b) multiplier deux polynômes représentés par leurs coefficients ; (c) calculer la convolution linéaire de deux suites de coefficients. Pour chaque tâche, indiquez la représentation utile, le mécanisme de calcul et une condition de validité. Puis expliquez pourquoi la meilleure borne asymptotique ne suffit pas à désigner l'algorithme le plus rapide sur une machine donnée.",
    answer: "Pour (a), Karatsuba exploite la représentation positionnelle x = aB + b et y = cB + d. Le produit du terme croisé se déduit de (a+b)(c+d) − ac − bd : on remplace ainsi quatre multiplications récursives par trois, en ajoutant des additions et des recompositions. La récurrence T(n) = 3T(n/2) + O(n), et donc l'exposant log₂3, décrivent le modèle équilibré ; les tailles réelles et les cas de base d'une implémentation peuvent différer. Pour (b), Toom–Cook représente les blocs comme coefficients de polynômes. Si chaque polynôme a au plus k coefficients, leur produit est de degré au plus 2k−2 : 2k−1 évaluations en points distincts déterminent donc le produit, qui est reconstruit par interpolation. Dans les variantes entières, les divisions de l'interpolation doivent être justifiées par les identités et les hypothèses algébriques utilisées ; elles ne sont pas une licence de diviser arbitrairement dans tout anneau. Pour (c), la convolution linéaire des coefficients peut être calculée par transformée, produits terme à terme et transformée inverse. La longueur de transformée doit être au moins m+n−1 pour éviter le repliement circulaire ; choisir cette longueur ne résout pas à lui seul les erreurs d'arrondi d'une FFT complexe. Une NTT peut donner un calcul exact sous des conditions appropriées sur le module, les racines de l'unité et les bornes de reconstruction. Enfin, une borne asymptotique compare des familles de tailles dans un modèle donné. Le temps pratique dépend aussi des constantes, des coûts auxiliaires, de la mémoire, des tailles d'entrée, des seuils de bascule et de l'implémentation.",
    diagnostic: [
      "Compter les produits récursifs de Karatsuba comme si les additions et recompositions étaient gratuites.",
      "Confondre le nombre d'évaluations de Toom–Cook avec le nombre de coefficients du produit, ou oublier que le degré maximal vaut 2k−2.",
      "Supposer que les divisions de l'interpolation sont automatiquement valides dans toute structure algébrique.",
      "Confondre convolution linéaire et convolution circulaire, ou croire que le zéro-padding garantit l'exactitude numérique.",
      "Assimiler FFT complexe, NTT et calcul entier exact sans énoncer leurs hypothèses.",
      "Déduire une performance pratique d'un exposant asymptotique sans préciser tailles, modèle et constantes."
    ]
  },
  relatedResources: [
    { title: "Audit éditorial article par article — Karatsuba et paradoxe des jumeaux", role: "Audit du contenu, de la progression, des points de vigilance et des décisions éditoriales ; addendum de réconciliation du 2 décembre 2026.", url: "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/audits/article-by-article-karatsuba-twins-2026-11-25.md" }
  ],
  steps: [
    {
      number: "01", slug: "karatsuba-multiplication", articleSlug: "karatsuba-multiplication", title: "Karatsuba : trois produits au lieu de quatre",
      question: "Comment calculer le produit de deux grands entiers avec trois multiplications récursives au lieu de quatre ?",
      idea: "En séparant chaque entier en deux blocs et en réorganisant le produit, le terme croisé se déduit d'un troisième produit. Le gain récursif vient de cette réduction du nombre de sous-produits, au prix d'additions et de soustractions supplémentaires.",
      notions: [["Découpage en blocs", "Écrire x = aB + b et y = cB + d, avec B choisi selon la taille des opérandes."], ["Terme croisé", "Le terme ad + bc se reconstruit à partir de (a+b)(c+d) − ac − bd."], ["Récursion", "Appliquer la même idée aux sous-produits jusqu'au cas de base."]],
      relations: [["Identité de Karatsuba", "xy = ac B² + ((a+b)(c+d) − ac − bd) B + bd"], ["Récurrence équilibrée", "T(n) = 3T(n/2) + O(n), sous les hypothèses de taille équilibrée et de découpage régulier."]],
      example: "Pour 1234 × 5678, prendre B = 100 : a = 12, b = 34, c = 56, d = 78. Calculer ac, bd et (a+b)(c+d), puis reconstruire le terme croisé et contrôler par développement.",
      distinctions: ["Trois multiplications récursives ne signifient pas trois opérations au total : additions et recompositions ont un coût.", "Θ(n^log₂3) concerne le modèle récursif équilibré et des opérandes de tailles comparables.", "Les sommes a+b et c+d peuvent nécessiter un chiffre supplémentaire."],
      takeaways: ["Le gain vient d'une identité algébrique, pas d'une approximation.", "La portée de la borne dépend des hypothèses sur les tailles des opérandes.", "Le code pédagogique et le modèle asymptotique doivent rester distingués."],
      evidenceStatus: "L'audit ne relève pas d'erreur dans le mécanisme. Il demande de rattacher explicitement la borne au modèle équilibré et de préserver les réserves sur les tailles réelles.",
      position: "Entrée du parcours. Elle construit le mécanisme dont l'étape suivante formalise le coût."
    },
    {
      number: "02", slug: "complexite-multiplication-karatsuba", articleSlug: "complexite-multiplication-karatsuba", title: "Analyser la complexité de Karatsuba",
      question: "Pourquoi trois sous-problèmes de taille moitié conduisent-ils à une complexité sous-quadratique ?",
      idea: "La récurrence sépare le coût des trois appels récursifs du travail linéaire de découpage et de recomposition. Dans le modèle équilibré, le théorème maître donne l'exposant log₂3.",
      notions: [["Récurrence", "Équation décrivant le coût d'un problème en fonction de sous-problèmes plus petits."], ["Arbre de récursion", "Représentation du nombre et de la taille des appels à chaque niveau."], ["Théorème maître", "Outil de résolution de certaines récurrences aT(n/b) + f(n)."]],
      relations: [["Récurrence", "T(n) = 3T(n/2) + O(n)"], ["Exposant", "T(n) = Θ(n^{log₂ 3}) pour le modèle équilibré standard."], ["Comparaison", "log₂ 3 ≈ 1,585 < 2 : croissance inférieure à la multiplication scolaire quadratique."]],
      example: "Au niveau k, il y a 3^k sous-problèmes de taille n/2^k. Le nombre de feuilles est de l'ordre de 3^{log₂ n} = n^{log₂3}.",
      distinctions: ["La borne de l'algorithme équilibré n'est pas une description exacte de toute implémentation avec tailles inégales.", "L'audit confirme que l'article traite l'arrêt anticipé des opérandes courts et distingue borne supérieure de l'implémentation et borne inférieure du pire cas équilibré.", "Une meilleure complexité asymptotique ne garantit pas de meilleures performances à toute taille."],
      takeaways: ["Relier chaque terme de la récurrence à une opération réelle.", "Distinguer nombre de feuilles, coût par niveau et travail total.", "Annoncer tôt les hypothèses sur les tailles et les cas d'arrêt."],
      evidenceStatus: "L'audit confirme la démonstration et la prise en compte des tailles réelles. Il recommande de faire remonter plus tôt la distinction entre modèle équilibré et borne de l'implémentation pédagogique.",
      position: "Étape d'analyse. Elle explique le gain de Karatsuba et prépare la comparaison avec des méthodes qui réduisent autrement le nombre de produits."
    },
    {
      number: "03", slug: "multiplication-rapide-et-preuves-2026", articleSlug: "multiplication-rapide-et-preuves-2026", title: "Toom–Cook : évaluer et interpoler",
      question: "Comment remplacer une multiplication de grands blocs par des évaluations, des multiplications ponctuelles et une interpolation ?",
      idea: "On représente les blocs comme coefficients de polynômes. Le produit est reconstruit à partir d'un nombre suffisant d'évaluations. Karatsuba apparaît comme un cas simple de cette famille évaluation-interpolation.",
      notions: [["Évaluation", "Remplacer un polynôme par sa valeur en un point."], ["Interpolation", "Reconstruire un polynôme de degré borné à partir de valeurs en suffisamment de points distincts."], ["Toom–Cook", "Famille d'algorithmes qui découpe les opérandes puis applique évaluation, produits ponctuels et interpolation."]],
      relations: [["Produit polynomial", "R(x) = A(x)B(x) ; si deg(R) ≤ 4, cinq valeurs distinctes déterminent R."], ["Toom–3", "Les évaluations en 0, 1, −1, 2 et ∞ permettent de reconstruire le produit de degré au plus quatre."]],
      example: "Découper chaque opérande en trois blocs, les considérer comme coefficients d'un polynôme de degré au plus deux, multiplier les évaluations en cinq points, puis interpoler le produit.",
      distinctions: ["Toom–Cook généralise l'idée d'évaluation-interpolation ; ce n'est pas simplement une variante de code de Karatsuba.", "La variante par différences de GNU MP évoquée dans l'article précédent doit être distinguée de Toom–Cook.", "Les divisions de l'interpolation exigent une justification d'exactitude ; l'audit confirme que l'article la fournit pour 2 et 3."],
      takeaways: ["Le nombre de points dépend du degré maximal du produit.", "L'interpolation a elle aussi un coût.", "Les seuils pratiques dépendent de l'implémentation."],
      evidenceStatus: "L'audit ne relève pas de correction mathématique nécessaire sur l'interpolation. La justification des divisions exactes est présente et doit être conservée ; la transition depuis Karatsuba peut être clarifiée.",
      position: "Généralisation algébrique. Elle prépare le passage de la multiplication de blocs à la convolution rapide."
    },
    {
      number: "04", slug: "multiplication-fft-convolution-2026", articleSlug: "multiplication-fft-convolution-2026", title: "FFT : accélérer la convolution",
      question: "Pourquoi transformer une multiplication de polynômes en convolution, puis utiliser une transformée de Fourier rapide ?",
      idea: "Les coefficients du produit de deux polynômes sont une convolution. La transformée de Fourier convertit cette convolution en produits terme à terme ; une transformée inverse restitue les coefficients.",
      notions: [["Convolution linéaire", "Combinaison des coefficients qui produit les coefficients du produit polynomial."], ["Convolution circulaire", "Convolution périodique calculée par une DFT ; elle doit être distinguée de la convolution linéaire."], ["FFT / NTT", "Transformées rapides sur les complexes ou dans des structures algébriques adaptées aux calculs exacts."]],
      relations: [["Convolution", "c_k = Σ_{i+j=k} a_i b_j"], ["Théorème de convolution", "DFT(a * b) = DFT(a) · DFT(b), avec longueur et conventions adaptées."], ["Coût", "O(N log N) pour une transformée rapide de taille N sous les hypothèses usuelles."]],
      example: "Pour éviter le repliement d'une convolution linéaire, choisir une longueur de transformée suffisante, transformer les deux vecteurs, multiplier terme à terme puis appliquer la transformée inverse.",
      distinctions: ["Une DFT de longueur insuffisante calcule une convolution circulaire et peut replier les coefficients.", "FFT complexe, NTT et multiplication entière exacte ne sont pas interchangeables sans hypothèses supplémentaires.", "Les propriétés d'un corps ne se transfèrent pas automatiquement à un anneau."],
      takeaways: ["La convolution est le pont entre produit polynomial et transformée.", "Le choix de la structure algébrique conditionne l'exactitude.", "Les racines de l'unité et Schönhage–Strassen sont un approfondissement technique."],
      evidenceStatus: "L'audit juge le contenu technique solide et demande de mieux baliser le niveau avancé, notamment pour les racines de l'unité et l'anneau de Schönhage–Strassen.",
      position: "Étape avancée du parcours principal : elle montre comment la multiplication rapide rejoint les algorithmes de convolution quasi-linéaires."
    },
    {
      number: "05", slug: "frontiere-theorique-multiplication-entiere-2026", articleSlug: "frontiere-theorique-multiplication-entiere-2026", title: "La frontière théorique de la multiplication entière",
      question: "Jusqu'où peut-on réduire la complexité asymptotique de la multiplication entière, et que signifie exactement un résultat de borne ou de preuve ?",
      idea: "Les résultats récents doivent être lus avec leur modèle de calcul, leur énoncé exact et leur statut de preuve. Une borne asymptotique ne décrit ni directement les performances pratiques ni une implémentation disponible.",
      notions: [["Modèle de calcul", "Ensemble des opérations et ressources autorisées dans l'énoncé."], ["Borne asymptotique", "Limite supérieure ou inférieure portant sur une famille de problèmes et un modèle définis."], ["Statut de preuve", "Distinction entre résultat publié, prépublication, formalisation et implémentation."]],
      relations: [["Objectif", "Complexité quasi-linéaire : n · polylog(n), dans les modèles et constructions concernés."], ["Comparaison", "Comparer deux résultats seulement après alignement des modèles, hypothèses et énoncés."]],
      example: "Pour deux annonces de complexité, relever le modèle, la quantité mesurée, les hypothèses, le statut de publication et le type de preuve. Deux exposants ne sont pas comparables s'ils ne portent pas sur le même cadre.",
      distinctions: ["Borne théorique et vitesse sur une machine réelle.", "Preuve mathématique, prépublication, formalisation et code exécutable.", "Résultat asymptotique et seuil auquel un algorithme devient utile."],
      takeaways: ["Traiter cette étape comme une photographie datée de l'état de l'art.", "Ne pas comparer des constantes ou exposants sans aligner les modèles.", "Revalider sources et statuts de preuve à chaque actualisation."],
      evidenceStatus: "L'audit valide la séparation entre borne, modèle, preuve et implémentation, mais souligne que l'état de l'art évolue. Les travaux et versions cités dans l'article doivent être recontrôlés avant toute nouvelle publication.",
      position: "Destination théorique facultative. Le saut de difficulté est important ; cette étape ne conditionne pas la compréhension des quatre précédentes."
    }
  ]
};
