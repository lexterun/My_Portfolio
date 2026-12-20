// Reproducible integrity checks for the static production output.
// Run after build; browser interaction and visual checks remain separate.
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve, relative } from "node:path";

const root = resolve("dist");
const html = await readFile(resolve(root, "index.html"), "utf8");
const css = await readFile(resolve(root, "styles.css"), "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate HTML ID");
const local = async (path) => {
  const clean = path.split(/[?#]/, 1)[0].replace(/^\/+/, "");
  const file = resolve(root, clean);
  assert(!relative(root, file).startsWith(".."), `Asset escapes dist: ${path}`);
  await access(file);
};

for (const [, path] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  if (path.startsWith("#")) {
    assert(ids.includes(path.slice(1)), `Broken anchor: ${path}`);
  } else if (!/^[a-z][a-z\d+.-]*:/i.test(path)) {
    await local(path);
  }
}
for (const [, path] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  if (!/^[a-z][a-z\d+.-]*:/i.test(path)) await local(path);
}
for (const [, id] of html.matchAll(/\bfor="([^"]+)"/g)) {
  assert(ids.includes(id), `Unmatched form label: ${id}`);
}
assert.equal(
  [...html.matchAll(/<h1\b/g)].length,
  1,
  "Expected one primary heading",
);
assert(
  css.includes("prefers-reduced-motion"),
  "Reduced-motion fallback missing",
);
assert(
  html.includes("assets/skills/nodejs.svg"),
  "Confirmed Node.js mark missing",
);
assert(html.includes('rel="canonical"'), "Canonical URL missing");
// Fixed palette roles are intentionally paired and verified, not generated
// at runtime. WCAG contrast is computed from sRGB relative luminance.
const palette = new Map(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map(
    ([, role, color]) => [role, color],
  ),
);
const luminance = (role) => {
  const hex = palette.get(role);
  assert(hex, `Missing six-digit colour token: ${role}`);
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = rgb.map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrastPairs = [
  ["text", "bg"],
  ["muted", "bg"],
  ["accent", "bg"],
  ["mint", "bg"],
  ["accent-hover", "contact-surface"],
  ["accent-ink", "accent"],
  ["accent-ink", "accent-hover"],
  ["text", "surface"],
  ["muted", "surface"],
  ["accent", "surface"],
  ["text", "contact-surface"],
  ["muted", "contact-surface"],
  ["accent", "contact-surface"],
  ["text", "control-surface"],
  ["control-placeholder", "control-surface"],
  ["control-border", "control-surface", 3],
  ["control-border", "contact-surface", 3],
  ["control-border", "bg", 3],
  ["accent", "stage-light", 3],
  ["badge-button-border", "stage-light", 3],
  ["badge-button-border", "badge-button-surface", 3],
  ["text", "badge-button-surface"],
  ["text", "badge-button-hover"],
  ["badge-ink", "badge-paper"],
  ["badge-muted", "badge-paper"],
  ["badge-detail", "badge-paper"],
  ["badge-monogram", "badge-paper"],
  ...[
    ["frontend", "accent"],
    ["design", "violet"],
    ["backend", "mint"],
    ["network", "amber"],
  ].flatMap(([group, accent]) => [
    [accent, `${group}-surface`],
    ["muted", `${group}-surface`],
    ["text", `${group}-surface`],
  ]),
];
for (const [foreground, background, minimum = 4.5] of contrastPairs) {
  const [a, b] = [luminance(foreground), luminance(background)];
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  assert(
    ratio >= minimum,
    `Insufficient contrast for ${foreground} / ${background}: ${ratio.toFixed(2)}:1`,
  );
}
assert(
  html.includes(`name="theme-color" content="${palette.get("bg")}"`),
  "Browser theme colour must match the canvas",
);
console.log(
  `Palette checks passed: ${contrastPairs.length} foreground/background pairs.`,
);
console.log(
  `Integrity checks passed: ${ids.length} unique IDs; local links, assets, labels and font resolved.`,
);
