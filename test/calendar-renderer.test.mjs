import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { renderCalendarFragments } from "../calendar/scripts/calendar-renderer.mjs";

const manifest = JSON.parse(
  await readFile(new URL("../calendar/data/calendar-2026.json", import.meta.url), "utf8"),
);

test("committed Quarto fragments are generated from the canonical calendar manifest", async () => {
  const fragments = renderCalendarFragments(manifest);
  for (const [filename, expected] of Object.entries(fragments)) {
    const actual = await readFile(new URL(`../calendar/_generated/${filename}`, import.meta.url), "utf8");
    assert.equal(actual, expected, `${filename} must be regenerated from the manifest`);
  }
});


test("status fragments keep nested HTML out of Markdown indented code blocks", () => {
  for (const filename of ["fr-status.qmd", "en-status.qmd"]) {
    const status = renderCalendarFragments(manifest)[filename];
    assert.match(status, /<div class="calendar-status-copy">[\r\n]+<div><strong>/);
    assert.match(status, /<\/strong><\/div>[\r\n]+<div><span>/);\n    assert.doesNotMatch(status, /^ {4,}</m, `${filename} must not indent raw HTML into a code block`);
  }
});
