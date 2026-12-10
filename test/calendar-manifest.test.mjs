import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(
  await readFile(new URL("../calendar/data/calendar-2026.json", import.meta.url), "utf8"),
);

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function extractDoors(source) {
  const pattern = /<a class="advent-door([^"]*)" id="([^"]+)" href="([^"]+)" aria-label="[^"]*">([\s\S]*?)<\/a>/g;
  return [...source.matchAll(pattern)].map((match) => ({
    classes: match[1],
    id: match[2],
    href: match[3].replace(/^\.\.\//, ""),
    title: decodeHtml(match[4].match(/<span class="door-title">([\s\S]*?)<\/span>/)?.[1]?.trim() ?? ""),
  }));
}

function extractThemes(source, language) {
  const start = source.indexOf('<nav class="theme-index"');
  const end = source.indexOf("</nav>", start);
  const section = source.slice(start, end);
  const pattern = /<div><strong>(.*?)<\/strong><span>.*?<\/span><span class="theme-days">([\s\S]*?)<\/span><\/div>/g;
  return [...section.matchAll(pattern)].map((match) => ({
    title: decodeHtml(match[1]),
    days: [...match[2].matchAll(new RegExp(`href="#(?:jour|day)-(\\d+)"`, "g"))].map((item) => Number(item[1])),
  }));
}

test("the 2026 calendar manifest defines 24 unique, dated days", () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.edition, 2026);
  assert.deepEqual(manifest.languages, ["fr", "en"]);
  assert.equal(manifest.days.length, 24);

  const ids = manifest.days.map(({ id }) => id);
  const numbers = manifest.days.map(({ day }) => day);
  assert.equal(new Set(ids).size, 24);
  assert.deepEqual(numbers, Array.from({ length: 24 }, (_, index) => index + 1));

  for (const entry of manifest.days) {
    const day = String(entry.day).padStart(2, "0");
    assert.equal(entry.id, `day-${day}`);
    assert.equal(entry.date, `2026-12-${day}`);
    assert.ok(entry.title.fr.trim());
    assert.ok(entry.title.en.trim());
    assert.ok(entry.destination);
    assert.ok(entry.summary.fr.trim());
    assert.ok(["published", "outline"].includes(entry.status));
    assert.equal("themes" in entry, false, "theme membership is declared only on theme records");
  }
});

test("calendar themes reference existing days and every day has a theme", () => {
  assert.equal(manifest.themes.length, 6);
  const dayNumbers = new Set(manifest.days.map(({ day }) => day));
  const themeIds = new Set(manifest.themes.map(({ id }) => id));
  assert.equal(themeIds.size, manifest.themes.length);

  for (const theme of manifest.themes) {
    assert.ok(theme.title.fr.trim());
    assert.ok(theme.title.en.trim());
    assert.ok(theme.description.fr.trim());
    assert.ok(theme.description.en.trim());
    assert.ok(theme.days.length > 0);
    for (const day of theme.days) assert.ok(dayNumbers.has(day), `${theme.id} references missing day ${day}`);
  }

  const coveredDays = new Set(manifest.themes.flatMap(({ days }) => days));
  assert.deepEqual([...coveredDays].sort((a, b) => a - b), [...dayNumbers].sort((a, b) => a - b));
  for (const theme of manifest.themes) {
    assert.equal(new Set(theme.days).size, theme.days.length, `${theme.id} must not repeat a day`);
  }
});

test("published days and outlines have status-consistent destinations", () => {
  for (const entry of manifest.days) {
    const day = String(entry.day).padStart(2, "0");
    if (entry.status === "published") {
      assert.equal(entry.destination, `days/jour-${day}.html`);
    } else {
      assert.equal(
        entry.destination,
        `https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/calendar-2026/skeletons/jour-${day}.md`,
      );
    }
  }
});


test("every editorial outline destination resolves to an existing skeleton", async () => {
  const outlines = manifest.days.filter(({ status }) => status === "outline");
  for (const entry of outlines) {
    const day = String(entry.day).padStart(2, "0");
    await readFile(new URL(`../editorial/calendar-2026/skeletons/jour-${day}.md`, import.meta.url), "utf8");
  }
});

test("J07 keeps its editorial outline while its Quarto article remains buildable", async () => {
  const entry = manifest.days.find(({ day }) => day === 7);
  assert.ok(entry, "J07 must exist in the manifest");
  assert.equal(entry.status, "outline");
  assert.equal(
    entry.destination,
    "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/calendar-2026/skeletons/jour-07.md",
  );

  const article = await readFile(new URL("../calendar/days/jour-07.qmd", import.meta.url), "utf8");
  const title = article.match(/^title: "([^"]+)"$/m)?.[1];
  assert.equal(title, entry.title.fr, "J07 Quarto title must match the manifest");
  const displayMathDelimiters = article.match(/^[ \t]*\$\$[ \t]*$/gm) ?? [];
  assert.equal(displayMathDelimiters.length, 24, "J07 must retain 12 complete Pandoc-supported display-math blocks");
});

test("J24 remains an unpublished Quarto draft while its editorial review is open", async () => {
  const entry = manifest.days.find(({ day }) => day === 24);
  assert.ok(entry, "J24 must exist in the manifest");
  assert.equal(entry.status, "outline");
  assert.equal(
    entry.destination,
    "https://github.com/JM-Brun/knowledge-stories/blob/main/editorial/calendar-2026/skeletons/jour-24.md",
  );

  const article = await readFile(new URL("../calendar/days/jour-24.qmd", import.meta.url), "utf8");
  const title = article.match(/^title: "([^"]+)"$/m)?.[1];
  assert.equal(title, entry.title.fr, "J24 Quarto title must match the manifest");
  assert.match(article, /^draft: true$/m, "J24 must remain a Quarto draft until editorial validation");
});

test("published manifest titles match the Quarto article front matter", async () => {
  const published = manifest.days.filter(({ status }) => status === "published");
  assert.ok(published.length > 0);

  for (const entry of published) {
    const day = String(entry.day).padStart(2, "0");
    const article = await readFile(new URL(`../calendar/days/jour-${day}.qmd`, import.meta.url), "utf8");
    const title = article.match(/^title: "([^"]+)"$/m)?.[1];
    assert.equal(title, entry.title.fr, `manifest title for day ${entry.day}`);
  }
});

test("French and English calendar grids match the manifest", async () => {
  const [fr, en] = await Promise.all([
    readFile(new URL("../calendar/_generated/fr-doors.qmd", import.meta.url), "utf8"),
    readFile(new URL("../calendar/_generated/en-doors.qmd", import.meta.url), "utf8"),
  ]);
  const frDoors = extractDoors(fr);
  const enDoors = extractDoors(en);
  assert.equal(frDoors.length, manifest.days.length);
  assert.equal(enDoors.length, manifest.days.length);

  for (let index = 0; index < manifest.days.length; index += 1) {
    const day = manifest.days[index];
    const expectedId = `jour-${String(day.day).padStart(2, "0")}`;
    for (const [language, doors] of [["fr", frDoors], ["en", enDoors]]) {
      const door = doors[index];
      assert.equal(door.id, language === "fr" ? expectedId : expectedId.replace("jour-", "day-"));
      assert.equal(door.title, day.title[language]);
      assert.equal(door.href, day.destination);
      assert.equal(door.classes.includes("skeleton") ? "outline" : "published", day.status);
    }
  }
});

test("French and English thematic maps match the manifest", async () => {
  const [fr, en] = await Promise.all([
    readFile(new URL("../calendar/_generated/fr-themes.qmd", import.meta.url), "utf8"),
    readFile(new URL("../calendar/_generated/en-themes.qmd", import.meta.url), "utf8"),
  ]);
  const frThemes = extractThemes(fr, "fr");
  const enThemes = extractThemes(en, "en");
  assert.equal(frThemes.length, manifest.themes.length);
  assert.equal(enThemes.length, manifest.themes.length);

  manifest.themes.forEach((theme, index) => {
    assert.equal(frThemes[index].title, theme.title.fr);
    assert.equal(enThemes[index].title, theme.title.en);
    assert.deepEqual(frThemes[index].days, theme.days);
    assert.deepEqual(enThemes[index].days, theme.days);
  });
});
