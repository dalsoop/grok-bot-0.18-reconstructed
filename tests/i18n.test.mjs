import assert from "node:assert/strict";
import test from "node:test";
import { transform } from "esbuild";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function loadCatalog() {
  const source = await readFile(path.join(repoRoot, "frontend/src/i18n/catalog.ts"), "utf8");
  const { code } = await transform(source, { format: "esm", loader: "ts", target: "es2022" });
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
}

test("korean catalog covers every english chrome key", async () => {
  const catalog = await loadCatalog();
  const englishKeys = catalog.collectKeys(catalog.EN);
  const koreanKeys = new Set(catalog.collectKeys(catalog.KO));
  assert.equal(catalog.DEFAULT_LOCALE, "ko");
  assert.ok(englishKeys.length > 40);
  for (const key of englishKeys) {
    assert.ok(koreanKeys.has(key), `missing Korean key ${key}`);
  }
});

test("korean catalog contains hangul chrome copy", async () => {
  const source = await readFile(path.join(repoRoot, "frontend/src/i18n/catalog.ts"), "utf8");
  assert.match(source, /일반/);
  assert.match(source, /라우터/);
  assert.match(source, /새 채팅/);
  assert.match(source, /표시 언어/);
});
