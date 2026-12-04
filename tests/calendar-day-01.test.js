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
  assert.equal(entry.summary.fr, "Comment les dispositifs de collecte, les règles de sélection et les transformations déterminent ce qu'un jeu de données rend observable.");
  assert.match(day, /^title: "Ce que les chiffres ne savent pas voir"$/m);
  assert.match(day, /^description: "Comment les dispositifs de collecte, les règles de sélection et les transformations déterminent ce qu'un jeu de données rend observable\."$/m);
  assert.match(calendarDoors, /Ce que les chiffres ne savent pas voir/);
  assert.match(englishCalendarDoors, /What the Numbers Cannot See/);
});

test("the story foregrounds data collection, coverage, cleaning and selection", () => {
  assert.match(day, /Comment un parcours devient-il une donnée/);
  assert.match(day, /dispositif/);
  assert.match(day, /unité effectivement suivie/);
  assert.match(day, /80 693 appareils uniques/);
  assert.match(day, /8,2 % des visiteurs/);
  assert.match(day, /nettoyé les enregistrements/);
  assert.match(day, /écarté deux zones/);
  assert.match(day, /provenance/);
  assert.match(day, /objectivité mécanique/);
  assert.match(day, /catégorisation/);
  assert.match(day, /synthèse pédagogique proposée dans cet article/);
  assert.match(day, /17 min de lecture/);
  assert.doesNotMatch(day, /value capture|sycophant|cible du modèle|probabilité de correspondance manquée/);
});

test("the article distinguishes direct observations, estimates and projections", () => {
  assert.match(day, /prévisions de trafic/);
  assert.match(day, /études de clientèle/);
  assert.match(day, /combinait en outre des observations, des prévisions de trafic/);
  assert.match(day, /hypothèses économiques/);
  assert.match(day, /comptage observé n'est pas une prévision/);
  assert.match(day, /Cour administrative d'appel de Nantes/);
  assert.match(day, /taux de condamnation des trafiquants/);
  assert.match(day, /réduire cette pauvreté contribue généralement à réduire la traite/);
});

test("the article preserves source attribution and links to the aligned workshop", () => {
  assert.ok(day.includes("https://issues.org/limits-of-data-nguyen/"));
  assert.match(day, /Filiation intellectuelle — C\. Thi Nguyen/);
  assert.ok(day.includes("https://doi.org/10.1109/MPRV.2017.33"));
  assert.ok(day.includes("https://doi.org/10.1016/j.econedurev.2024.102523"));
  assert.ok(day.includes("https://www.legifrance.gouv.fr/ceta/id/CETATEXT000028622719"));
  assert.match(day, /atelier 01 — Auditer la fabrication d'un jeu de données/);
  assert.match(day, /jour-02\.html/);
});

test("the new article no longer loads or refers to the retired sensor experiment", () => {
  assert.doesNotMatch(day, /jour-01-interactive\.js|jour-01-scene\.svg|capteur S1|bâtiment A/);
});

test("the replacement workshop audits provenance and dataset construction", () => {
  for (const phrase of ["provenance", "population", "unité", "collecte", "nettoyage", "transformation", "exclusion", "représentativité"]) {
    assert.ok(exercise.toLowerCase().includes(phrase.toLowerCase()), "workshop is missing: " + phrase);
  }
  assert.match(exercise, /Afficher la correction raisonnée/);
  assert.doesNotMatch(exercise, /capteur S1|bâtiment A|plan croisé|value capture/);
});

test("the former sensor article and workshop remain preserved in the editorial archive", () => {
  assert.match(archivedArticle, /bâtiment A/);
  assert.match(archivedArticle, /plan croisé/);
  assert.match(archivedWorkshop, /capteur S1/);
  assert.match(archivedScript, /calculateObservedContrast/);
});
