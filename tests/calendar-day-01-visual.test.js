import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const article = readFileSync(new URL("../calendar/days/jour-01.qmd", import.meta.url), "utf8");
const styles = readFileSync(new URL("../calendar/styles.css", import.meta.url), "utf8");
const diagramName = "production-donnees.svg";
const diagram = readFileSync(new URL(`../calendar/assets/jour-01/${diagramName}`, import.meta.url), "utf8");
const imageReferences = [
  ...article.matchAll(/<img src="\.\.\/assets\/jour-01\/([^"]+\.svg)" alt="([^"]+)">/g),
];
const scrollRegions = [
  ...article.matchAll(/<div class="diagram-scroll" role="region" tabindex="0"/g),
];

test("the article's data-production diagram is an external SVG with accessible descriptions", () => {
  assert.equal(imageReferences.length, 1);
  assert.equal(imageReferences[0][1], diagramName);
  assert.match(diagram, /viewBox="0 0 /);
  assert.match(diagram, /role="img"/);
  const titleId = diagram.match(/<title id="([^"]+)"/)?.[1];
  const descId = diagram.match(/<desc id="([^"]+)"/)?.[1];
  assert.ok(titleId);
  assert.ok(descId);
  assert.match(diagram, /aria-labelledby="[^"]+"/);
  assert.ok(diagram.includes(titleId));
  assert.ok(diagram.includes(descId));
  assert.ok(imageReferences[0][2].trim().length > 40, "the diagram needs meaningful alternative text");
  assert.doesNotMatch(article, /<svg\b[\s\S]*?<\/svg>/);
});

test("the diagram is keyboard-focusable and horizontally scrollable on narrow screens", () => {
  assert.equal(scrollRegions.length, 1);
  assert.match(styles, /#quarto-content \.diagram-scroll \{[^}]*overflow-x: auto/s);
  assert.match(styles, /#quarto-content \.diagram-scroll:focus-visible/);
  assert.match(
    styles,
    /figure\.knowledge-diagram \.diagram-scroll img \{[^}]*min-width: 1200px;[^}]*max-width: none;/s,
  );
});

test("the article no longer references retired downstream diagrams or the former sensor experiment", () => {
  assert.doesNotMatch(article, /boucle-sycophonie\.svg|construit-proxy-cible\.svg|jour-01-interactive\.js|capteur S1|bâtiment A/);
  assert.equal([...article.matchAll(/<figure class="knowledge-diagram column-page">/g)].length, 1,
    "the production pipeline is the single full-width knowledge diagram");
});

test("the Day 1 visual hierarchy remains responsive and accessible", () => {
  assert.ok(styles.includes("#quarto-content:has(.story-meta) .quarto-title-block .title"));
  assert.match(styles, /font-family: "Newsreader", Georgia, serif/);
  assert.ok(styles.includes("#quarto-content:has(.story-meta) .insight-pair > div:nth-child(4)"));
  assert.ok(styles.includes("@media (max-width: 620px)") && styles.includes("grid-template-columns: minmax(0, 1fr);"));
  assert.match(article, /<div class="story-insight">/);
  for (const label of ["Finalité", "Opérations", "Contrepartie", "Rétroaction"]) {
    assert.match(article, new RegExp(`<strong class="insight-(?:positive|bad)">${label}</strong>`));
  }
  assert.match(article, /Appareil ≠ visiteur/);
});
