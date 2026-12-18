import calendarManifest from "../../calendar/data/calendar-2026.json";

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

const descriptions: Record<number, string> = {
  1: "Comment les dispositifs de collecte, les règles de sélection et les transformations déterminent ce qu'un jeu de données rend observable.",
  2: "Deux enquêtes montrent pourquoi la taille d’un échantillon ne garantit pas sa représentativité, et dans quelles conditions une correction est défendable.",
  3: "Le quartette d’Anscombe révèle comment des données très différentes peuvent produire des statistiques résumées proches et des droites de régression presque confondues.",
  4: "Comprendre comment la dépendance modifie l'incertitude d'un agrégat, d'une moyenne ou d'un portefeuille de mesures.",
  5: "Pourquoi une distribution prédictive diffuse ne suffit pas à diagnostiquer ce qu'un modèle ignore : entropie, entropie conditionnelle et information mutuelle.",
};

const archiveThemes: Record<number, string[]> = {
  1: ["Mesure et qualité des données"],
  2: ["Échantillonnage et représentativité", "Mesure et qualité des données"],
  3: ["Statistiques et incertitude"],
  4: ["Statistiques et incertitude", "Dépendance et relations"],
  5: ["Statistiques et incertitude", "Information et entropie"],
};

const tags: Record<number, string[]> = {
  1: ["collecte", "provenance", "représentativité", "catégorisation", "qualité des données"],
  2: ["échantillonnage", "représentativité", "biais de sélection"],
  3: ["distribution", "moyenne", "dispersion"],
  4: ["variance", "covariance", "corrélation"],
  5: ["incertitude", "entropie", "distribution"],
};

/**
 * Cross-edition Astro archive projection.
 * Calendar identity, titles, destinations, status and themes come from the
 * public calendar manifest; article descriptions and tags remain editorial
 * archive metadata until they have their own canonical source.
 */
export const calendarStories: ArchiveStory[] = calendarManifest.days
  .filter((day) => day.status === "published")
  .map((day) => ({
    title: day.title.fr,
    description: descriptions[day.day] ?? "",
    href: `calendar/${day.destination}`,
    year: calendarManifest.edition,
    calendar: calendarManifest.calendar,
    day: day.day,
    status: "published" as const,
    // Archive taxonomy is distinct from the calendar's six navigational entry points.
    themes: archiveThemes[day.day] ?? [],
    tags: tags[day.day] ?? [],
  }));
