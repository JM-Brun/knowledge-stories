import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const day = readFileSync(new URL("../calendar/days/jour-01.qmd", import.meta.url), "utf8");
const exercise = readFileSync(new URL("../calendar/exercices/jour-01.qmd", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../calendar/data/calendar-2026.json", import.meta.url), "utf8"));
const calendarDoors = readFileSync(new URL("../calendar/_generated/fr-doors.qmd", import.meta.url), "utf8");
const englishCalendarDoors = readFileSync(new URL("../calendar/_generated/en-doors.qmd", import.meta.url), "utf8");
const archivedArticle = readFileSync(new URL("../editorial/archive/calendar-2026/jour-01/article.qmd", import.meta.url), "utf8");
const archivedWorkshop = readFileSync(new URL("../editorial/archive/calendar-2026/jour-01/atelier-capteurs.qmd", import.meta.url), "utf8");
const archivedScript = readFileSync(new URL("../editorial/archive/calendar-2026/jour-01/scripts/jour-01-interactive.js", import.meta.url), "utf8");

test("published day 1 title and description match the canonical manifest", () => {
  const entry = manifest.days.find(({ day }) => day === 1);
  assert.equal(entry.status, "published");
  assert.equal(entry.title.fr, "Ce que les chiffres ne savent pas voir");
  assert.match(day, /^title: "Ce que les chiffres ne savent pas voir"$/m);
  assert.match(day, /^description: "De la donnée portable à l'indicateur qui devient une cible, comprendre ce que la standardisation rend visible — et ce qu'elle laisse de côté\."$/m);
  assert.match(calendarDoors, /Ce que les chiffres ne savent pas voir/);
  assert.match(englishCalendarDoors, /What the Numbers Cannot See/);
});

test("the story distinguishes Nguyen's representation filters from downstream metric use", () => {
  assert.match(day, /Décontextualiser les observations/);
  // Keep the representation operation distinct from the downstream institutional use of a metric.
  assert.match(day, /Une catégorie organise les observations ; une métrique sélectionne ensuite une propriété à mesurer/);
  assert.match(day, /métrique devient la définition opérationnelle du succès/);
  assert.match(day, /pas une taxonomie formelle proposée telle quelle par l'auteur/);
  assert.match(day, /objectivité mécanique/);
  assert.match(day, /classification/);
  assert.match(day, /value capture/);
  assert.match(day, /17 min de lecture/);
});

test("the model example distinguishes construct, observed variable, proxy and target", () => {
  assert.match(day, /construit ou la valeur visée/);
  assert.match(day, /variable observable/);
  assert.match(day, /proxy partiel/);
  assert.match(day, /cible du modèle/);
  assert.match(day, /probabilité estimée/);
  assert.match(day, /taux de correspondances manquées, qui reste un indicateur partiel du réseau/);
});

test("the article preserves source attribution and links to the companion workshop", () => {
  assert.ok(day.includes("https://issues.org/limits-of-data-nguyen/"));
  assert.match(day, /Filiation intellectuelle — C\. Thi Nguyen/);
  assert.match(day, /Cette histoire reprend et réorganise plusieurs arguments centraux/);
  assert.match(day, /sans démontrer à eux seuls une capture de valeur au sens strict de Nguyen/);
  assert.match(day, /cette étude ne montre pas que les utilisateurs adoptent une métrique comme leur propre définition du bien/);
  assert.ok(day.includes("https://doi.org/10.1126/science.aec8352"));
  assert.ok(day.includes("https://doi.org/10.1016/j.econedurev.2024.102523"));
  assert.ok(day.includes("https://doi.org/10.1111/phc3.12760"));
  assert.match(day, /atelier 01 — Auditer un indicateur/);
  assert.match(day, /jour-02\.html/);
});

test("the new article no longer loads or refers to the retired sensor experiment", () => {
  assert.doesNotMatch(day, /jour-01-interactive\.js|jour-01-scene\.svg|capteur S1|bâtiment A/);
});

test("the replacement workshop practices the new article's central distinctions", () => {
  for (const phrase of ["construit", "proxy", "cible", "classification", "intervention", "value capture"]) {
    assert.ok(exercise.toLowerCase().includes(phrase.toLowerCase()), "workshop is missing: " + phrase);
  }
  assert.match(exercise, /Afficher la correction raisonnée/);
  assert.doesNotMatch(exercise, /capteur S1|bâtiment A|plan croisé/);
});

test("the former sensor article and workshop remain preserved in the editorial archive", () => {
  assert.match(archivedArticle, /bâtiment A/);
  assert.match(archivedArticle, /plan croisé/);
  assert.match(archivedWorkshop, /capteur S1/);
  assert.match(archivedScript, /calculateObservedContrast/);
});
