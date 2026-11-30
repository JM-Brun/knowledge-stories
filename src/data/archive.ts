export type ArchiveStory = {
  title: string;
  description: string;
  href: string;
  year: number;
  calendar: string;
  day: number;
  status: "published";
  themes: string[];
  tags: string[];
};

/**
 * Editorial index for Quarto calendar stories.
 * Keep this catalogue in sync when a day becomes public; it is the bridge
 * between Quarto's independent build and Astro's cross-edition archive.
 */
export const calendarStories: ArchiveStory[] = [
  {
    title: "Le modèle voit-il le bâtiment ou le capteur ?",
    description: "Deux bâtiments semblent différer. Mais si chacun utilise un capteur différent, les données permettent-elles vraiment d'attribuer l'écart au bâtiment ?",
    href: "calendar/days/jour-01.html",
    year: 2026,
    calendar: "Data Science & Machine Learning",
    day: 1,
    status: "published",
    themes: ["Mesure et qualité des données", "Statistiques et incertitude"],
    tags: ["mesure", "biais", "répétabilité", "justesse"],
  },
  {
    title: "50 000 réponses valent-elles mieux que 1 000 ?",
    description: "Une enquête fictive montre pourquoi un échantillon massif peut décrire précisément la mauvaise population, et comment diagnostiquer les mécanismes de sélection.",
    href: "calendar/days/jour-02.html",
    year: 2026,
    calendar: "Data Science & Machine Learning",
    day: 2,
    status: "published",
    themes: ["Échantillonnage et représentativité", "Mesure et qualité des données"],
    tags: ["échantillonnage", "représentativité", "biais de sélection"],
  },
  {
    title: "Quatre jeux, une même droite",
    description: "Le quartette d’Anscombe révèle comment des données très différentes peuvent produire les mêmes statistiques et la même droite de régression.",
    href: "calendar/days/jour-03.html",
    year: 2026,
    calendar: "Data Science & Machine Learning",
    day: 3,
    status: "published",
    themes: ["Statistiques et incertitude"],
    tags: ["distribution", "moyenne", "dispersion"],
  },
  {
    title: "Quand la covariance change-t-elle la variance d'une somme ?",
    description: "Comprendre comment la dépendance modifie l'incertitude d'un agrégat, d'une moyenne ou d'un portefeuille de mesures.",
    href: "calendar/days/jour-04.html",
    year: 2026,
    calendar: "Data Science & Machine Learning",
    day: 4,
    status: "published",
    themes: ["Statistiques et incertitude", "Dépendance et relations"],
    tags: ["variance", "covariance", "corrélation"],
  },
  {
    title: "Une prédiction incertaine signifie-t-elle que le modèle ne sait pas ?",
    description: "Pourquoi une distribution prédictive diffuse ne suffit pas à diagnostiquer ce qu'un modèle ignore : entropie, entropie conditionnelle et information mutuelle.",
    href: "calendar/days/jour-05.html",
    year: 2026,
    calendar: "Data Science & Machine Learning",
    day: 5,
    status: "published",
    themes: ["Statistiques et incertitude", "Information et entropie"],
    tags: ["incertitude", "entropie", "distribution"],
  },
];
