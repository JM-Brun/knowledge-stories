import type { SeriesRevisionData } from "../types/atelier-series";

export const activeInferenceSeries: SeriesRevisionData = {
  title: "Percevoir, agir et apprendre : le principe de l’énergie libre",
  question: "Comment un agent peut-il interpréter ses sensations, apprendre ce qui les produit et choisir ce qu’il va explorer ?",
  promise: "Le dossier contient aujourd’hui une introduction rédigée. Cette vue distingue ce qu’elle établit de la progression qu’elle annonce, sans transformer les chapitres envisagés en contenus déjà disponibles.",
  progressionTitle: "Du socle variationnel aux hypothèses sur l’action",
  overview: "Le seul article actuellement présent construit la surprise, l’entropie, le modèle génératif, l’inférence bayésienne et la borne variationnelle. Il pose ensuite quatre directions de suite : dériver la borne, distinguer perception et apprentissage, introduire l’action, puis examiner la portée empirique et théorique du principe. Ces directions sont des intentions éditoriales, pas encore des fiches de révision validées.",
  status: "Dossier incomplet — un article en relecture est disponible ; les quatre prolongements annoncés ne sont pas présents comme articles. Cette vue est un état des lieux éditorial, pas une validation scientifique du principe d’énergie libre ni une autorisation de rédaction.",
  audience: "Lecteurs intéressés par les neurosciences computationnelles, les probabilités et l’inférence bayésienne. Le point d’entrée suppose de savoir lire des distributions discrètes, des logarithmes et des espérances.",
  prerequisites: "Probabilités élémentaires, distributions conditionnelles, logarithmes, espérance et divergence de Kullback–Leibler. Les notions sont rappelées dans l’article d’introduction.",
  dependencies: [],
  dependencyNote: "Aucune dépendance entre articles n’est déclarée : un seul article de la série est actuellement disponible. Les liens proposés ci-dessous décrivent des directions de travail extraites de son dernier tiers, pas un graphe pédagogique validé.",
  relatedResources: [
    { title: "Article disponible — Le cerveau prédit-il ce qu’il va percevoir ?", role: "Seul article de la série actuellement présent dans le corpus Atelier ; statut review.", url: "https://jm-brun.github.io/knowledge-stories/atelier/cerveau-predit-perception-energie-libre/" },
    { title: "Friston (2010) — The free-energy principle: a unified brain theory?", role: "Référence primaire déclarée dans les métadonnées de l’article ; la portée théorique doit être examinée au-delà de la seule identité variationnelle.", url: "https://doi.org/10.1038/nrn2787" },
    { title: "Smith, Friston & Whyte (2022) — A step-by-step tutorial on active inference", role: "Tutoriel méthodologique sur les modèles POMDP, l’inférence, l’action et l’ajustement aux données ; auteurs vérifiés.", url: "https://doi.org/10.1016/j.jmp.2021.102632" },
    { title: "Hodson, Mehta & Smith (2024) — The empirical status of predictive coding and active inference", role: "Revue critique de l’état des preuves et de la nécessité de comparer les modèles concurrents.", url: "https://doi.org/10.1016/j.neubiorev.2023.105473" },
    { title: "Lageman, Fahrenfort & Slagter (2026) — Prediction in action", role: "Revue récente qui formule des prédictions testables en décision et contrôle moteur, tout en soulignant les limites des preuves disponibles.", url: "https://doi.org/10.1016/j.neubiorev.2026.106817" }
  ],
  steps: [
    {
      number: "01",
      slug: "socle-probabiliste-et-borne-variationnelle",
      articleSlug: "cerveau-predit-perception-energie-libre",
      title: "Surprise, modèle génératif et borne variationnelle",
      question: "Comment passer d’une observation surprenante à une inférence sur ses causes cachées, puis à une borne calculable sur sa surprise ?",
      idea: "La surprise d’une observation est −log p(o). En introduisant une distribution approximative q(s) sur les états latents, l’énergie libre variationnelle s’écrit comme la surprise plus une divergence KL non négative ; elle constitue donc une borne supérieure de la surprise sous les définitions retenues.",
      notions: [
        ["Surprise", "Quantité −log p(o), définie relativement à la probabilité attribuée à une observation par un modèle."],
        ["Entropie", "Espérance de la surprise sous une distribution ; elle ne se confond pas avec la surprise d’une observation particulière."],
        ["Modèle génératif", "Distribution conjointe p(o,s) qui relie une observation o à des états latents s."],
        ["Inférence variationnelle", "Approximation du posterior p(s|o) par une distribution q(s) appartenant à une famille maniable."],
        ["Divergence KL", "Divergence D_KL(q(s) || p(s|o)), toujours positive ou nulle lorsque les distributions sont bien définies."]
      ],
      relations: [
        ["Surprise", "S(o) = −log p(o)"],
        ["Entropie discrète", "H(O) = E_p[−log p(o)]"],
        ["Énergie libre variationnelle", "F[q;o] = E_q[−log p(o,s)] − H[q]"],
        ["Décomposition", "F[q;o] = −log p(o) + D_KL(q(s) || p(s|o))"],
        ["Borne", "F[q;o] ≥ −log p(o)"]
      ],
      example: "Pour une observation o fixée, la différence entre F[q;o] et −log p(o) est exactement la divergence KL entre q(s) et le posterior exact. Si q(s) = p(s|o), la divergence est nulle et la borne est atteinte.",
      distinctions: [
        "La surprise est attachée à une observation ; l’entropie est une moyenne sous une distribution.",
        "L’énergie libre variationnelle n’est pas une énergie mécanique, thermique ou l’énergie libre de Helmholtz.",
        "L’identité variationnelle ne démontre pas à elle seule que le cerveau calcule explicitement cette quantité.",
        "Une borne mathématique et la portée empirique d’un programme théorique sont deux questions distinctes."
      ],
      takeaways: [
        "Identifier la distribution qui définit la surprise et le posterior visé.",
        "Savoir retrouver la borne à partir de la décomposition en divergence KL.",
        "Ne pas déduire une théorie générale de la cognition d’une identité variationnelle."
      ],
      evidenceStatus: "L’article expose les définitions et la décomposition algébrique. La non-négativité de la KL justifie la borne sous les hypothèses usuelles. Les affirmations sur les mécanismes cérébraux et l’universalité du principe ne sont pas établies par cette démonstration ; elles exigent des modèles et des preuves empiriques distincts.",
      position: "Seul contenu rédigé de la série à ce jour. Il fournit le socle probabiliste et formule explicitement les questions que les étapes suivantes devront traiter."
    }
  ]
};
