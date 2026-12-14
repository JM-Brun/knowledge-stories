import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the twin revision series exposes a cross-article synthesis check", () => {
  const twins = read("src/data/twins-series.ts");
  const component = read("src/components/atelier/SeriesRevision.astro");
  const type = read("src/types/atelier-series.ts");

  assert.ok(type.includes("export interface SeriesSynthesisCheck"));
  assert.ok(type.includes("synthesisCheck?: SeriesSynthesisCheck"));
  assert.ok(twins.includes("synthesisCheck: {"));
  assert.ok(twins.includes("1,8 an"));
  assert.ok(twins.includes("8,2 ans"));
  assert.ok(twins.includes("6,4 ans"));
  assert.ok(twins.includes("temps propres intégrés"));
  assert.ok(component.includes("{series.synthesisCheck && ("));
  assert.ok(component.includes("<details class=\\"synthesis-answer\\">"));
  assert.ok(component.includes("Erreurs à repérer dans votre raisonnement"));
});

test("the shared revision component keeps synthesis checks optional", () => {
  const karatsuba = read("src/data/karatsuba-series.ts");
  const twins = read("src/data/twins-series.ts");
  const component = read("src/components/atelier/SeriesRevision.astro");

  assert.ok(karatsuba.includes("synthesisCheck: {"));
  assert.ok(twins.includes("synthesisCheck: {"));
  assert.ok(component.includes("{series.synthesisCheck && ("));
});

test("the Karatsuba synthesis check covers method choice and validity conditions", () => {
  const karatsuba = read("src/data/karatsuba-series.ts");

  assert.ok(karatsuba.includes("Karatsuba exploite la représentation positionnelle"));
  assert.ok(karatsuba.includes("2k−1 évaluations"));
  assert.ok(karatsuba.includes("m+n−1"));
  assert.ok(karatsuba.includes("erreurs d'arrondi"));
  assert.ok(karatsuba.includes("constantes, des coûts auxiliaires"));
  assert.ok(karatsuba.includes("divisions de l'interpolation"));
});
