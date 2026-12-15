// Validate the bootstrapped JSON files against the Zod schemas in lib/schema.ts.
// Run after bootstrap-data.mjs to catch shape mismatches early.

import { readFileSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transformSync } from "esbuild";
import { writeFileSync } from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const root = resolve(dirname(__filename), "..");

async function loadSchemaModule() {
  const src = readFileSync(resolve(root, "lib/schema.ts"), "utf8");
  const { code } = transformSync(src, {
    loader: "ts",
    format: "esm",
    target: "node20",
  });
  const tmpPath = resolve(root, "scripts/_schema.mjs");
  writeFileSync(tmpPath, code, "utf8");
  return import(pathToFileURL(tmpPath).href);
}

const {
  kasusDetailSchema,
  suratTemplateConfigSchema,
  samplePersonasFileSchema,
} = await loadSchemaModule();

let failures = 0;

function check(label, schema, data) {
  const result = schema.safeParse(data);
  if (result.success) {
    console.log("ok ", label);
  } else {
    failures += 1;
    console.error("fail", label);
    console.error(JSON.stringify(result.error.issues, null, 2));
  }
}

for (const file of readdirSync(resolve(root, "data/kasus"))) {
  const abs = resolve(root, "data/kasus", file);
  const parsed = JSON.parse(readFileSync(abs, "utf8"));
  check(`data/kasus/${file}`, kasusDetailSchema, parsed);
}

for (const file of readdirSync(resolve(root, "data/surat"))) {
  const abs = resolve(root, "data/surat", file);
  const parsed = JSON.parse(readFileSync(abs, "utf8"));
  check(`data/surat/${file}`, suratTemplateConfigSchema, parsed);
}

const personas = JSON.parse(
  readFileSync(resolve(root, "data/sample-personas.json"), "utf8")
);
check("data/sample-personas.json", samplePersonasFileSchema, personas);

if (failures > 0) {
  console.error(`\n${failures} file(s) failed validation`);
  process.exit(1);
}
console.log("\nall data files valid");
