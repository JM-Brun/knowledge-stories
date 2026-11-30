import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const archiveSource = await readFile(new URL("../src/data/archive.ts", import.meta.url), "utf8");
const entries = [...archiveSource.matchAll(
  /\{\s*title: "([^"]+)",\s*description: "([^"]+)",\s*href: "([^"]+)",[\s\S]*?day:\s*(\d+),[\s\S]*?\n  \},/g,
)].map(([, title, description, href, day]) => ({
  title,
  description,
  href,
  day: Number(day),
}));

test("the public archive mirrors published Quarto calendar metadata", async () => {
  assert.deepEqual(entries.map(({ day }) => day), [1, 2, 3, 4, 5]);

  for (const entry of entries) {
    const sourcePath = new URL(`../calendar/days/jour-${String(entry.day).padStart(2, "0")}.qmd`, import.meta.url);
    const article = await readFile(sourcePath, "utf8");
    const title = article.match(/^title: "([^"]+)"$/m)?.[1];
    const description = article.match(/^description: "([^"]+)"$/m)?.[1];

    assert.ok(title, `day ${entry.day} must declare a title`);
    assert.ok(description, `day ${entry.day} must declare a description`);
    assert.equal(entry.title, title, `archive title for day ${entry.day}`);
    assert.equal(entry.description, description, `archive description for day ${entry.day}`);
    assert.equal(entry.href, `calendar/days/jour-${String(entry.day).padStart(2, "0")}.html`);
  }
});
