// One-off bootstrap: extract KASUS_DATA, SURAT_TEMPLATES, CONTOH_CEPAT_PERSONA
// from lib/frontend-data.ts into static JSON files under data/.
// Requires `esbuild` reachable in node_modules (install transiently with:
// `npm install --no-save esbuild` before running).

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transformSync } from "esbuild";

const __filename = fileURLToPath(import.meta.url);
const root = resolve(dirname(__filename), "..");

const KASUS_WITH_BOOTSTRAP_FLAG = new Set([
  "kos-gusur",
  "order-online",
  "hutang-teman",
]);

function writeJson(relPath, obj) {
  const abs = resolve(root, relPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, JSON.stringify(obj, null, 2) + "\n", "utf8");
  console.log("wrote", relPath);
}

async function loadFrontendData() {
  const src = readFileSync(resolve(root, "lib/frontend-data.ts"), "utf8");
  const { code } = transformSync(src, {
    loader: "ts",
    format: "esm",
    target: "node20",
  });
  // The TS file imports only `type` from @/lib/types, which esbuild has stripped.
  const tmpPath = resolve(root, "scripts/_frontend-data.mjs");
  writeFileSync(tmpPath, code, "utf8");
  return import(pathToFileURL(tmpPath).href);
}

const { KASUS_DATA, SURAT_TEMPLATES, CONTOH_CEPAT_PERSONA } =
  await loadFrontendData();

for (const [slug, kasus] of Object.entries(KASUS_DATA)) {
  const payload = { ...kasus };
  if (KASUS_WITH_BOOTSTRAP_FLAG.has(slug)) {
    payload._bootstrapByPIC2 = true;
  }
  writeJson(`data/kasus/${slug}.json`, payload);
}

for (const [slug, surat] of Object.entries(SURAT_TEMPLATES)) {
  writeJson(`data/surat/${slug}.json`, surat);
}

writeJson("data/sample-personas.json", CONTOH_CEPAT_PERSONA);

console.log("done");
