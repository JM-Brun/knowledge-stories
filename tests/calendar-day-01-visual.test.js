import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const article = readFileSync(new URL("../calendar/days/jour-01.qmd", import.meta.url), "utf8");
const styles = readFileSync(new URL("../calendar/styles.css", import.meta.url), "utf8");
const diagramNames = [
  "production-donnees.svg",
  "boucle-sycophonie.svg",
  "construit-proxy-cible.svg",
];
const diagrams = diagramNames.map((name) => ({
  name,
  source: readFileSync(new URL(`../calendar/assets/jour-01/${name}`, import.meta.url), "utf8"),
}));
const imageReferences = [
  ...article.matchAll(/<img src="\.\.\/assets\/jour-01\/([^"]+\.svg)" alt="([^"]+)">/g),
];
const scrollRegions = [
  ...article.matchAll(/<div class="diagram-scroll" role="region" tabindex="0"/g),
];

test("the three article diagrams are external SVG assets with preserved viewBox and accessible descriptions", () => {
  assert.equal(imageReferences.length, 3);
  assert.deepEqual(
    imageReferences.map(([, name]) => name),
    diagramNames,
  );
  assert.equal(diagrams.length, 3);

  const ids = [];
  for (const { source } of diagrams) {
    assert.match(source, /viewBox="0 0 /);
    assert.match(source, /role="img"/);
    const titleId = source.match(/<title id="([^"]+)"/)?.[1];
    const descId = source.match(/<desc id="([^"]+)"/)?.[1];
    assert.ok(titleId);
    assert.ok(descId);
    assert.match(source, /aria-labelledby="[^"]+"/);
    assert.ok(source.includes(titleId));
    assert.ok(source.includes(descId));
    ids.push(titleId, descId);
  }
  assert.equal(new Set(ids).size, ids.length, "SVG title and description IDs must be unique");
  for (const [, , alt] of imageReferences) {
    assert.ok(alt.trim().length > 40, "each diagram image needs a meaningful alternative text");
  }
  assert.doesNotMatch(article, /<svg\b[\s\S]*?<\/svg>/);
});

test("each diagram is keyboard-focusable and horizontally scrollable on narrow screens", () => {
  assert.equal(scrollRegions.length, 3);
  assert.match(styles, /#quarto-content \.diagram-scroll \{[^}]*overflow-x: auto/s);
  assert.match(styles, /#quarto-content \.diagram-scroll:focus-visible/);
  assert.match(
    styles,
    /figure\.knowledge-diagram \.diagram-scroll img \{[^}]*min-width: 1200px;[^}]*max-width: none;/s,
  );
});

test("the published article no longer depends on archived sensor assets or script", () => {
  assert.doesNotMatch(article, /jour-01-(?:scene|plan-initial|plan-croise|comparaison-reference)\.svg|jour-01-interactive\.js/);
  assert.equal([...article.matchAll(/<figure class="knowledge-diagram column-page">/g)].length, 3,
    "all three diagrams must use Quarto's full-width page column");
});


test("the Day 1 title and finality, means and downstream effects use the editorial hierarchy", () => {
  assert.ok(styles.includes("#quarto-content:has(.story-meta) .quarto-title-block .title"));
  assert.match(styles, /font-family: "Newsreader", Georgia, serif/);
  assert.ok(styles.includes("#quarto-content:has(.story-meta) .insight-pair > div:nth-child(4)"));
  assert.ok(styles.includes("@media (max-width: 620px)") && styles.includes("grid-template-columns: minmax(0, 1fr);"));
  assert.match(article, /<div class="story-insight">/);
  assert.match(article, /Pourquoi \? · Les finalités/);
  assert.match(article, /Comment \? · Les moyens/);
  assert.match(article, /Avec quels effets \?/);
  assert.match(article, /Et ensuite \?/);
});
