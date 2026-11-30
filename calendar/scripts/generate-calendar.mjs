import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderCalendarFragments } from "./calendar-renderer.mjs";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const calendarDirectory = join(scriptDirectory, "..");
const manifestPath = join(calendarDirectory, "data", "calendar-2026.json");
const outputDirectory = join(calendarDirectory, "_generated");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

await mkdir(outputDirectory, { recursive: true });
for (const [filename, content] of Object.entries(renderCalendarFragments(manifest))) {
  await writeFile(join(outputDirectory, filename), content, "utf8");
}
