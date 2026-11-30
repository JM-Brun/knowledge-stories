import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(
  await readFile(new URL("../calendar/data/calendar-2026.json", import.meta.url), "utf8"),
);
const archiveSource = await readFile(new URL("../src/data/archive.ts", import.meta.url), "utf8");

test("the 2026 calendar manifest defines 24 unique, dated days", () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.edition, 2026);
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
    assert.ok(["published", "outline"].includes(entry.status));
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

  for (const day of manifest.days) {
    assert.ok(day.themes.length > 0, `${day.id} must belong to at least one theme`);
    for (const themeId of day.themes) assert.ok(themeIds.has(themeId), `${day.id} references unknown theme ${themeId}`);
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

test("the Astro archive is a projection of the canonical manifest", () => {
  assert.match(archiveSource, /calendarManifest\.days\s*\n\s*\.filter\(\(day\) => day\.status === "published"\)/);
  assert.match(archiveSource, /title:\s*day\.title\.fr/);
  assert.match(archiveSource, /href:\s*`calendar\/\$\{day\.destination\}`/);
  assert.match(archiveSource, /themes:\s*day\.themes\.map/);
});
