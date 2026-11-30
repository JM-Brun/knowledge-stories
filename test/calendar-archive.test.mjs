import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(
  await readFile(new URL("../calendar/data/calendar-2026.json", import.meta.url), "utf8"),
);
const archiveSource = await readFile(new URL("../src/data/archive.ts", import.meta.url), "utf8");

test("the Astro archive derives calendar identity and navigation from the manifest", () => {
  assert.match(archiveSource, /calendarManifest\.days\s*\n\s*\.filter\(\(day\) => day\.status === "published"\)/);
  assert.match(archiveSource, /title:\s*day\.title\.fr/);\n  assert.match(archiveSource, /themes:\s*archiveThemes\\[day\.day\\]/);
  assert.match(archiveSource, /href:\s*`calendar\/\$\{day\.destination\}`/);
  assert.match(archiveSource, /title:\s*day\.title\.fr/);
});

test("descriptions retained in the Astro archive match their published articles", async () => {
  const published = manifest.days.filter(({ status }) => status === "published");
  for (const entry of published) {
    const day = String(entry.day).padStart(2, "0");
    const article = await readFile(new URL(`../calendar/days/jour-${day}.qmd`, import.meta.url), "utf8");
    const description = article.match(/^description: "([^"]+)"$/m)?.[1];
    assert.ok(description, `day ${entry.day} must declare a description`);
    assert.ok(archiveSource.includes(JSON.stringify(description)), `archive description for day ${entry.day}`);
  }
});
