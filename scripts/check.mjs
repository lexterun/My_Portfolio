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
console.log(
  `Integrity checks passed: ${ids.length} unique IDs; local links, assets, labels and font resolved.`,
);
