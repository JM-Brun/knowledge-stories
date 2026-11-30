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
  1: "Deux bâtiments semblent différer. Mais si chacun utilise un capteur différent, les données permettent-elles vraiment d'attribuer l'écart au bâtiment ?",
  2: "Une enquête fictive montre pourquoi un échantillon massif peut décrire précisément la mauvaise population, et comment diagnostiquer les mécanismes de sélection.",
  3: "Le quartette d’Anscombe révèle comment des données très différentes peuvent produire les mêmes statistiques et la même droite de régression.",
  4: "Comprendre comment la dépendance modifie l'incertitude d'un agrégat, d'une moyenne ou d'un portefeuille de mesures.",
  5: "Pourquoi une distribution prédictive diffuse ne suffit pas à diagnostiquer ce qu'un modèle ignore : entropie, entropie conditionnelle et information mutuelle.",
};

const tags: Record<number, string[]> = {
  1: ["mesure", "biais", "répétabilité", "justesse"],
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
    themes: day.themes.map((themeId) =>
      calendarManifest.themes.find((theme) => theme.id === themeId)?.title.fr ?? themeId
    ),
    tags: tags[day.day] ?? [],
  }));
