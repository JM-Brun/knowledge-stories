const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const pad = (day) => String(day.day).padStart(2, "0");
const hrefFor = (day, language) => {
  if (day.status === "outline") return day.destination;
  return language === "en" ? `../${day.destination}` : day.destination;
};

function renderStatus(manifest, language) {
  const published = manifest.days.filter((day) => day.status === "published").length;
  const remaining = manifest.days.length - published;
  const next = manifest.days.find((day) => day.status !== "published");
  const strong = language === "fr"
    ? `${published} articles publiés sur ${manifest.days.length}`
    : `${published} articles published out of ${manifest.days.length}`;
  const detail = language === "fr"
    ? (next
      ? `${remaining} dossiers de préparation consultables · prochaines publications à partir du ${next.day} décembre`
      : "Toutes les journées sont publiées.")
    : (next
      ? `${remaining} editorial outlines available · further articles are scheduled from December ${next.day}`
      : "All calendar days are published.");
  const aria = language === "fr"
    ? `${published} articles publiés sur ${manifest.days.length}`
    : `${published} articles published out of ${manifest.days.length}`;
  const progress = language === "fr" ? `${published} sur ${manifest.days.length}` : `${published} of ${manifest.days.length}`;
  const label = language === "fr" ? "État de publication de l'édition 2026" : "Publication status of the 2026 edition";
  return `<div class="calendar-status" aria-label="${escapeHtml(label)}">
<div class="calendar-status-copy">
<div><strong>${escapeHtml(strong)}</strong></div>
<div><span>${escapeHtml(detail)}</span></div>
</div>
<progress value="${published}" max="${manifest.days.length}" aria-label="${escapeHtml(aria)}">${escapeHtml(progress)}</progress>
</div>
`;
}

function renderThemes(manifest, language) {
  const label = language === "fr" ? "Réseau des thèmes et journées associées" : "Network of themes and related days";
  const items = manifest.themes.map((theme) => {
    const links = theme.days.map((dayNumber) => {
      const day = manifest.days.find((entry) => entry.day === dayNumber);
      const anchor = language === "fr" ? `jour-${pad(day)}` : `day-${pad(day)}`;
      return `<a href="#${anchor}">${pad(day)}</a>`;
    }).join("");
    return `  <div><strong>${escapeHtml(theme.title[language])}</strong><span>${escapeHtml(theme.description[language])}</span><span class="theme-days">${links}</span></div>`;
  }).join("\n");
  return `<nav class="theme-index" aria-label="${escapeHtml(label)}">
${items}
</nav>
`;
}

function renderDoors(manifest, language) {
  const label = language === "fr"
    ? `Calendrier de l'Avent ${manifest.edition}, ${manifest.days.length} cases`
    : `${manifest.edition} Advent calendar, ${manifest.days.length} days`;
  const doors = manifest.days.map((day) => {
    const number = pad(day);
    const published = day.status === "published";
    const classes = published ? "advent-door" : "advent-door skeleton";
    const href = hrefFor(day, language);
    const title = day.title[language];
    const date = language === "fr" ? `${day.day} décembre` : `December ${day.day}`;
    const status = language === "fr"
      ? (published ? "Article publié" : "En préparation · squelette")
      : (published ? "Published · French" : "In preparation · French outline");
    const action = language === "fr"
      ? (published ? "Ouvrir la case ↗" : "Voir le dossier de préparation ↗")
      : (published ? "Read the article ↗" : "View working outline ↗");
    const aria = language === "fr"
      ? (published ? `Jour ${day.day}, ouvrir : ${title}` : `Jour ${day.day}, consulter le squelette éditorial : ${title}`)
      : (published ? `Day ${day.day}, published article in French: ${title}` : `Day ${day.day}, French editorial outline: ${title}`);
    const statusClass = published ? "published" : "skeleton";
    return `<a class="${classes}" id="${language === "fr" ? "jour" : "day"}-${number}" href="${escapeHtml(href)}" aria-label="${escapeHtml(aria)}"><span class="door-date">${escapeHtml(date)}</span><span class="door-status ${statusClass}">${escapeHtml(status)}</span><span class="door-number">${number}</span><span class="door-title">${escapeHtml(title)}</span><span class="door-action">${escapeHtml(action)}</span></a>`;
  }).join("\n");
  return `<div class="advent-calendar" aria-label="${escapeHtml(label)}">

${doors}

</div>
`;
}

function renderDirectList(manifest) {
  const items = manifest.days.map((day) =>
    `<li><a href="${escapeHtml(day.destination)}">${escapeHtml(day.title.fr)}</a> — ${escapeHtml(day.summary.fr)}</li>`
  ).join("\n");
  return `<div class="direct-access">
<ol>
${items}
</ol>
</div>
`;
}

export function renderCalendarFragments(manifest) {
  return {
    "fr-status.qmd": renderStatus(manifest, "fr"),
    "fr-themes.qmd": renderThemes(manifest, "fr"),
    "fr-doors.qmd": renderDoors(manifest, "fr"),
    "fr-list.qmd": renderDirectList(manifest),
    "en-status.qmd": renderStatus(manifest, "en"),
    "en-themes.qmd": renderThemes(manifest, "en"),
    "en-doors.qmd": renderDoors(manifest, "en"),
  };
}
