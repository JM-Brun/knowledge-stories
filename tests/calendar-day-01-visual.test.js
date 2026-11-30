import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const article = readFileSync(new URL("../calendar/days/jour-01.qmd", import.meta.url), "utf8");
const styles = readFileSync(new URL("../calendar/styles.css", import.meta.url), "utf8");
const svgs = [...article.matchAll(/<svg\b[\s\S]*?<\/svg>/g)].map(([svg]) => svg);
const scrollRegions = [...article.matchAll(/<div class="diagram-scroll" role="region" tabindex="0"/g)];

test("the three article diagrams are inline SVG with accessible names and descriptions", () => {
  assert.equal(svgs.length, 3);
  const ids = [];
  for (const svg of svgs) {
    assert.match(svg, /viewBox="0 0 /);
    assert.match(svg, /role="img"/);
    const titleId = svg.match(/<title id="([^"]+)"/)?.[1];
    const descId = svg.match(/<desc id="([^"]+)"/)?.[1];
    assert.ok(titleId);
    assert.ok(descId);
    assert.match(svg, /aria-labelledby="[^"]+"/);
    assert.ok(svg.includes(titleId));
    assert.ok(svg.includes(descId));
    ids.push(titleId, descId);
  }
  assert.equal(new Set(ids).size, ids.length, "SVG title and description IDs must be unique");
});

test("each diagram is keyboard-focusable and horizontally scrollable", () => {
  assert.equal(scrollRegions.length, 3);
  assert.match(styles, /#quarto-content \.diagram-scroll \{[^}]*overflow-x: auto/s);
  assert.match(styles, /#quarto-content \.diagram-scroll:focus-visible/);
  assert.match(styles, /figure\.knowledge-diagram \.diagram-scroll svg \{ min-width: 1200px; \}/);
});

test("the published article no longer depends on archived sensor assets or script", () => {
  assert.doesNotMatch(article, /jour-01-(?:scene|plan-initial|plan-croise|comparaison-reference)\.svg|jour-01-interactive\.js/);
  assert.match(article, /<figure class="knowledge-diagram">/);
});
